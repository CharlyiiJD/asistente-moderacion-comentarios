"""Punto de entrada para Hugging Face Spaces (SDK Gradio, hardware ZeroGPU).

Gradio arranca el servidor (demo.launch, como espera Hugging Face) y luego se
le agregan las rutas de la API de main.py:
  - POST /predecir  → la misma respuesta que el backend local
  - GET  /estado    → {"estado": "ok"}
La interfaz de Gradio queda en la raíz "/" como demo rápida.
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

from main import ACCIONES, Entrada, predecir, raiz  # noqa: E402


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
    description="GloVe Twitter + BiLSTM · Odio / Ofensivo / Neutral. API: POST /predecir",
    examples=[
        ["I had a wonderful day at the beach with my family"],
        ["shut up you stupid idiot, nobody cares about you"],
        ["people like them should be kicked out of this country, they are animals"],
    ],
    flagging_mode="never",
)

if __name__ == "__main__":
    # Gradio levanta el servidor (en Hugging Face: 0.0.0.0:7860 por variables de entorno).
    demo.launch(prevent_thread_lock=True, ssr_mode=False)

    # Rutas de la API sobre la misma app de Gradio, con prioridad sobre las de Gradio.
    servidor = demo.server_app
    servidor.add_api_route("/predecir", predecir, methods=["POST"])
    servidor.add_api_route("/estado", raiz, methods=["GET"])
    rutas = servidor.router.routes
    for _ in range(2):
        rutas.insert(0, rutas.pop())

    demo.block_thread()
