# Engineering Excellence Frontend

React frontend for the Engineering Excellence API.

## Local development

```bash
npm install
npm run dev
```

By default, the app calls:

- `http://localhost:8000`

You can override with:

- `VITE_API_BASE_URL`

## Docker

```bash
docker build -t engineering-excellence-frontend .
docker run --rm -p 8080:80 engineering-excellence-frontend
```
