# JSON to File Service

This project provides an Express.js server with endpoints to ingest JSON data and save it to disk with specific naming patterns.

## Endpoints

By default I added 2 enpoints as example, but feel free to add any as you want.

- `POST /api/ingestion`
- `POST /rest/import`

Each endpoint saves the received JSON payload to a file in the `requests` directory, with a unique filename and an incrementing counter.

## Installation

1. Clone the repository or copy the project files.
2. Install dependencies:

   ```bash
   npm i express
   npm install
   ```

## Running the Server

Start the server with:

```bash
node index.js
```

The server will listen on [http://localhost:3000](http://localhost:3000).

## Usage

Send a POST request with a JSON body to any of the endpoints. The server will respond with the path to the saved file.

Example using `curl`:

```bash
curl -X POST http://localhost:3000/api/ingestion \
  -H "Content-Type: application/json" \
  -d '{"country": "Exampleland"}'
```

## Notes

- All saved files are stored in the `requests` directory.
- Each endpoint maintains its own counter for file naming.
