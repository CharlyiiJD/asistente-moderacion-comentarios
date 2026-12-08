"""Punto de entrada para Hugging Face Spaces (SDK Gradio, hardware ZeroGPU).

Sirve la MISMA API de FastAPI de main.py (GET / y POST /predecir) en el
puerto 7860 y, además, monta una pequeña demo de Gradio en /demo.
El modelo se carga una sola vez dentro de main.py y corre en CPU.
"""

import os

# ZeroGPU no permite inicializar CUDA en el proceso principal: ocultamos la GPU
# para que TensorFlow use solo la CPU (el modelo no necesita GPU).
os.environ["CUDA_VISIBLE_DEVICES"] = "-1"
os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")

# En ZeroGPU, "spaces" debe importarse antes que cualquier librería de ML y
# Hugging Face espera al menos una función @spaces.GPU (esta no hace nada).
try:
    import spaces

    @spaces.GPU
    def _gpu_noop():
        return None
except ImportError:  # fuera de Hugging Face no existe el paquete "spaces"
    pass

import gradio as gr  # noqa: E402
import uvicorn  # noqa: E402

from main import ACCIONES, Entrada, app, predecir  # noqa: E402


def analizar(texto: str):
    texto = (texto or "").strip()
    if not texto:
        return {}, "Escribe un comentario en inglés."
    r = predecir(Entrada(texto=texto))
    return r["probabilidades"], ACCIONES[r["etiqueta"]]


demo = gr.Interface(
    fn=analizar,
    inputs=gr.Textbox(lines=4, label="Comentario (en inglés)", placeholder="Write a comment in English..."),
    outputs=[gr.Label(num_top_classes=3, label="Predicción"), gr.Textbox(label="Recomendación")],
    title="Asistente de Moderación de Comentarios",
    description="GloVe Twitter + BiLSTM · Odio / Ofensivo / Neutral",
    examples=[
        ["I had a wonderful day at the beach with my family"],
        ["shut up you stupid idiot, nobody cares about you"],
        ["people like them should be kicked out of this country, they are animals"],
    ],
    flagging_mode="never",
)

app = gr.mount_gradio_app(app, demo, path="/demo")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=7860)
