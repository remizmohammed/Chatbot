# Chatbot (OpenAI Integration)

A minimal chatbot backend + frontend example that integrates with the OpenAI SDK. The backend is an Express server that forwards chat input to the OpenAI Responses API and returns the assistant output. The project is set up to run in Docker for both development and production.

**Contents**
- `backend/` — Express backend using the `openai` SDK
- `frontend/` — Simple frontend (served via Nginx in Docker)
- `docker-compose.yml` — Compose file to run frontend + backend

---

**Requirements**
- Docker & Docker Compose on your machine
- Node (for local edits and running scripts if not using Docker)
- An OpenAI API key (set in environment)


**Environment**
Create a `.env` file in `chatbot/backend` or set `OPENAI_API_KEY` in your environment. Example `.env` (do NOT commit this file):

```
OPENAI_API_KEY=sk-...your_api_key_here...
```


**Backend details**
- Entry: `backend/server.js`
- Uses `openai` SDK (v4+). The code calls `openai.responses.create(...)` and returns the text in a JSON response.
- Endpoint: `POST /api/chat` with body `{ "message": "...user text..." }`.
- Response: `{ "message": "assistant reply" }`

The example server currently uses the model declared in the code (see `backend/server.js`).


**Run (Docker - recommended)**
From the repository root (`chatbot/`), build and start the app:

PowerShell:

```powershell
Push-Location 'D:\localserver\AI Playground\chatbot'
docker-compose up -d --build
Pop-Location
```

- The frontend will be available on `http://localhost:3000` (or the port mapped in `docker-compose.yml`).
- The backend listens on `http://localhost:5000`.


**Development (hot-reload)**
A `docker-compose.yml` has been added to enable an easy development workflow that:
- Runs the backend with `nodemon` (`npm run dev`)
- Mounts your local `backend/` source into the container
- Preserves the container `node_modules` via an anonymous volume so dependencies installed in the image are not overwritten by the host mount

Start dev mode the same way (the override is automatically applied):

```powershell
Push-Location 'D:\localserver\AI Playground\chatbot'
docker-compose up -d --build
Pop-Location
```

Notes on nodemon on Windows/Docker:
- A `nodemon.json` config with `"legacyWatch": true` is included in `backend/` to enable reliable file change detection on Windows hosts when files are mounted into containers.
- When you edit and save `backend/*.js` files, nodemon will detect changes and restart the backend automatically.


**API Example (curl)**
Send a message to the chat endpoint with curl:

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello, how are you?"}'
```

Example response:

```json
{
  "message": "Hi — I'm a bot responding via OpenAI!"
}
```


**Troubleshooting**
- Error: "Cannot find module 'express'" — occurs when the host bind mount `./backend:/usr/src/app` overwrites the container `node_modules` directory. This repo protects `node_modules` by mounting an anonymous volume for `/usr/src/app/node_modules` in Compose so dependencies installed in the image remain present.

- If nodemon doesn't restart after edits on Windows, ensure `backend/nodemon.json` exists and contains `"legacyWatch": true`. This config uses polling which works more reliably with Docker + Windows bind mounts.

- If you change dependencies, rebuild the backend image to reinstall modules inside the image:

```powershell
Push-Location 'D:\localserver\AI Playground\chatbot'
docker-compose build backend
docker-compose up -d backend
Pop-Location
```


**Security / Notes**
- Never commit your OpenAI key. Use `.env` or platform secrets for deployment.
- Review the `backend/server.js` code for the exact model name used and adapt it for your usage (and billing considerations).

**How to Test API**
- Test written in both types one for PowerShell and another for bash/WSL/macOS
- Run the test (PowerShell)
    - .\test-api.ps1 -Message "Hello from PowerShell test"
- Run the test (Bash / WSL / macOS)
    - ./test-api.sh "Hello from bash test"
    
**Next steps / Optional enhancements**
- Add request validation and rate limiting to the backend.
- Add authentication or an API key layer before sending requests to OpenAI.
- Add a small test script to exercise the API automatically (e.g., a simple Mocha/Jest test).

