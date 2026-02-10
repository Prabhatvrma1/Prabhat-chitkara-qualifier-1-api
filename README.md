# Chitkara Qualifier 1 API

This project implements the REST API requirements for Chitkara Qualifier 1 (Feb 2026).

## Setup

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Configuration**:
    - Open `.env` file.
    - Set your `OFFICIAL_EMAIL` (e.g., `yourname@chitkara.edu.in`).
    - Set your `GEMINI_API_KEY` (Get it from [Google AI Studio](https://aistudio.google.com/)).

## Running the Server

Start the server locally:
```bash
node index.js
```
The server will start on `http://localhost:3000`.

## Testing

You can run the included test script to verify all endpoints:
```bash
node test_api.js
```

## API Endpoints

### 1. GET /health
Returns API status.

### 2. POST /bfhl
Accepts exactly one of the following keys in JSON body:
- `fibonacci`: Integer (Returns series)
- `prime`: Integer Array (Returns primes)
- `lcm`: Integer Array (Returns LCM)
- `hcf`: Integer Array (Returns HCF)
- `AI`: String (Returns AI answer from Gemini)

## Deployment

To deploy on Vercel/Render:
1.  Push this code to a public GitHub repository.
2.  Connect the repo to Vercel/Render.
3.  Add the environment variables (`OFFICIAL_EMAIL`, `GEMINI_API_KEY`) in the deployment settings.
