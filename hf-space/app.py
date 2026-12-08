"""Punto de entrada para Hugging Face Spaces (SDK Gradio).

Sirve la MISMA API de FastAPI de main.py (GET / y POST /predecir) en el
puerto 7860 y, además, monta una pequeña demo de Gradio en /demo.
El modelo se carga una sola vez dentro de main.py.
"""

import gradio as gr
import uvicorn

from main import ACCIONES, Entrada, app, predecir

# En hardware ZeroGPU, Hugging Face espera al menos una función marcada con
# @spaces.GPU. El modelo corre en CPU, así que esta función no hace nada.
try:
    import spaces

    @spaces.GPU
    def _gpu_noop():
        return None
except ImportError:  # fuera de Hugging Face no existe el paquete "spaces"
    pass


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
