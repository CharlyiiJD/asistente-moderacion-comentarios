# Asistente de Moderación de Comentarios

Aplicación web para probar un modelo de detección de discurso de odio
(**GloVe Twitter + BiLSTM**, entrenado en Google Colab). Clasifica comentarios
**en inglés** en tres clases: **Odio**, **Ofensivo** o **Neutral**.

> IS056B — Ingeniería del Conocimiento · UNCP 2026-II

```
texto/
├── backend/    FastAPI + TensorFlow (carga el modelo .keras y expone /predecir)
└── frontend/   React + Vite + Tailwind CSS
```

## Requisitos

- **Python 3.12** (TensorFlow 2.19 no es compatible con Python 3.13 ni 3.14)
- **Node.js 20+** y npm

## Instalación (solo la primera vez)

En PowerShell, desde la carpeta `texto`:

```powershell
# Backend
cd backend
py -3.12 -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cd ..

# Frontend
cd frontend
npm install
copy .env.example .env
cd ..
```

> Si PowerShell bloquea `activate`, ejecuta una vez:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## Ejecutar (dos terminales)

**Terminal 1: backend**

```powershell
cd backend
.venv\Scripts\activate
uvicorn main:app --reload --port 8000
```

Espera a ver `Application startup complete.` (cargar TensorFlow tarda unos segundos).

**Terminal 2: frontend**

```powershell
cd frontend
npm run dev
```

Abre **http://localhost:5173** en el navegador.

## API

| Método | Ruta        | Descripción                                   |
| ------ | ----------- | --------------------------------------------- |
| GET    | `/`         | Estado: `{"estado": "ok"}`                    |
| POST   | `/predecir` | Body `{"texto": "..."}` → predicción completa |

Ejemplo:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:8000/predecir `
  -ContentType "application/json" -Body '{"texto": "shut up you stupid idiot"}'
```

Respuesta:

```json
{
  "etiqueta": "Odio",
  "confianza": 0.72,
  "probabilidades": { "Odio": 0.72, "Ofensivo": 0.273, "Neutral": 0.007 },
  "accion": "Eliminar y escalar: el comentario ataca a un grupo. Revisar la cuenta del autor.",
  "tokens": ["shut", "up", "you", "stupid", "idiot"],
  "tokens_sin_glove": []
}
```

Un texto vacío devuelve `400`. La documentación interactiva está en http://localhost:8000/docs.

## Configuración

- `frontend/.env` → `VITE_API_URL=http://localhost:8000` (cámbiala por la URL
  del backend desplegado cuando lo publiques).
- `tokens_sin_glove`: si `vocabulario.json` incluye la lista `en_glove`, se usan
  esas palabras; si no, se marcan los tokens que no están en el vocabulario
  (los que el modelo trata como `<OOV>`).

## Despliegue del backend en Hugging Face Spaces

1. Crea un Space de tipo **Docker**.
2. Sube el contenido de `backend/` (`main.py`, `requirements.txt`, `Dockerfile`,
   `modelo_hate_speech_glove.keras`, `vocabulario.json`). El modelo pesa unos 10 MB,
   así que usa Git LFS o súbelo desde la web.
3. El contenedor escucha en el puerto **7860**. Luego pon la URL del Space en
   `VITE_API_URL` y genera el frontend con `npm run build` (sale en `frontend/dist`).

## Nota

El modelo sirve para **priorizar la revisión humana, no para reemplazarla**.
