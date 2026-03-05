# Engineering Excellence API (Dockerized)

This project implements the engineering governance requirements as an API for:

- Engineering coordination and technical governance
- Agentic AI strategy and governance controls
- Digital assets engineering excellence
- Delivery risk management
- Engineering maturity and KPI tracking

## Run with Docker

Build and run:

```bash
docker compose up --build
```

The API will be available at:

- http://localhost:8000
- http://localhost:8000/docs (Swagger UI)

## Main Endpoints

- `GET /health`
- `POST/GET /governance/technical-leads`
- `POST/GET /governance/engineering-standards`
- `POST/GET /ai/agentic-standards`
- `POST/GET /ai/governance-events`
- `POST/GET /ai/authenticity-controls`
- `POST/GET /digital-assets/integrations`
- `POST/GET /digital-assets/architecture-decisions`
- `POST/GET /field-ops/autonomous-jobs`
- `POST/GET /field-ops/hardware-integrations`
- `POST/GET /field-ops/data-pipelines`
- `POST/GET /delivery/technical-risks`
- `PATCH /delivery/technical-risks/{risk_id}/status`
- `POST/GET /maturity/kpis`
- `POST/GET /maturity/improvement-initiatives`
- `GET /dashboard`

## Run tests (optional)

```bash
python -m pytest -q
```

## Sample Request

Create a technical lead:

```bash
curl -X POST http://localhost:8000/governance/technical-leads \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "role": "Architecture",
    "focus_area": "Cross-team architecture alignment"
  }'
```
