---
title: Moderacion Comentarios API
emoji: 🐶
colorFrom: blue
colorTo: yellow
sdk: docker
app_port: 7860
pinned: false
---

# API — Asistente de Moderación de Comentarios

Backend FastAPI que carga el modelo **GloVe Twitter + BiLSTM**
(`modelo_hate_speech_glove.keras`) y clasifica comentarios en inglés como
**Odio**, **Ofensivo** o **Neutral**.

- `GET /` → `{"estado": "ok"}`
- `POST /predecir` con `{"texto": "..."}` → etiqueta, confianza, probabilidades, acción y tokens.
- Documentación interactiva: `/docs`
