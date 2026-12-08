"""API de detección de discurso de odio (GloVe Twitter + BiLSTM).

Carga el modelo entrenado una sola vez al iniciar y expone /predecir.
El modelo NO se reentrena ni se modifica aquí.
"""

import html
import json
import re
from pathlib import Path

import keras
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

BASE_DIR = Path(__file__).parent
RUTA_MODELO = BASE_DIR / "modelo_hate_speech_glove.keras"
RUTA_VOCAB = BASE_DIR / "vocabulario.json"

# ---------------------------------------------------------------------------
# Carga única de modelo y vocabulario
# ---------------------------------------------------------------------------
modelo = keras.models.load_model(RUTA_MODELO)

with open(RUTA_VOCAB, encoding="utf-8") as f:
    _vocab = json.load(f)

palabra_a_idx: dict[str, int] = _vocab["palabra_a_idx"]
max_len: int = int(_vocab["max_len"])
etiquetas: dict[int, str] = {int(k): v for k, v in _vocab["etiquetas"].items()}
# "en_glove" es opcional: si no viene en el JSON, se consideran "sin GloVe"
# los tokens que no están en el vocabulario (se mapean a <OOV>).
en_glove: set[str] | None = set(_vocab["en_glove"]) if "en_glove" in _vocab else None

ACCIONES = {
    "Odio": "Eliminar y escalar: el comentario ataca a un grupo. Revisar la cuenta del autor.",
    "Ofensivo": "Revisión manual: lenguaje insultante. Ocultar hasta que un moderador lo revise.",
    "Neutral": "Publicar: no se detectó contenido ofensivo.",
}

# ---------------------------------------------------------------------------
# Preprocesamiento (idéntico al del entrenamiento; no modificar)
# ---------------------------------------------------------------------------
PATRON_TOKEN = re.compile(r"<user>|<url>|[a-z]+(?:'[a-z]+)?")


def limpiar_tweet(texto):
    texto = html.unescape(str(texto))
    texto = texto.lower()
    texto = re.sub(r'https?://\S+|www\.\S+', ' <url> ', texto)
    texto = re.sub(r'@\w+', ' <user> ', texto)
    texto = re.sub(r'\brt\b', ' ', texto)
    texto = texto.replace('#', ' ')
    return PATRON_TOKEN.findall(texto)


def texto_a_secuencia(tokens):
    return [palabra_a_idx.get(t, 1) for t in tokens]   # 1 = <OOV>


def tiene_glove(token: str) -> bool:
    if en_glove is not None:
        return token in en_glove
    return token in palabra_a_idx


# ---------------------------------------------------------------------------
# API
# ---------------------------------------------------------------------------
app = FastAPI(title="Asistente de Moderación de Comentarios")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class Entrada(BaseModel):
    texto: str


@app.get("/")
def raiz():
    return {"estado": "ok"}


@app.post("/predecir")
def predecir(entrada: Entrada):
    if not entrada.texto or not entrada.texto.strip():
        raise HTTPException(status_code=400, detail="El texto está vacío.")

    tokens = limpiar_tweet(entrada.texto)
    secuencia = texto_a_secuencia(tokens)
    seq = keras.utils.pad_sequences(
        [secuencia], maxlen=max_len, padding="post", truncating="post"
    )
    probs = modelo.predict(seq, verbose=0)[0]

    idx = int(probs.argmax())
    etiqueta = etiquetas[idx]
    return {
        "etiqueta": etiqueta,
        "confianza": float(probs[idx]),
        "probabilidades": {etiquetas[i]: float(p) for i, p in enumerate(probs)},
        "accion": ACCIONES[etiqueta],
        "tokens": tokens,
        "tokens_sin_glove": [t for t in tokens if not tiene_glove(t)],
    }
