from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_create_and_list_technical_lead() -> None:
    payload = {
        "name": "Jane Smith",
        "role": "Architecture",
        "focus_area": "Cross-team architecture alignment",
    }
    create = client.post("/governance/technical-leads", json=payload)
    assert create.status_code == 201

    listing = client.get("/governance/technical-leads")
    assert listing.status_code == 200
    assert len(listing.json()) >= 1


def test_create_risk_and_update_status() -> None:
    payload = {
        "title": "Unvetted smart contract dependency",
        "impact": "Potential exploit in regulated deployment",
        "mitigation_plan": "Run security review and lock dependency versions",
        "owner_role": "Security",
        "priority": "critical",
        "due_date": "2026-03-30",
    }
    created = client.post("/delivery/technical-risks", json=payload)
    assert created.status_code == 201
    risk = created.json()

    updated = client.patch(
        f"/delivery/technical-risks/{risk['id']}/status",
        params={"status": "mitigated"},
    )
    assert updated.status_code == 200
    assert updated.json()["status"] == "mitigated"


def test_field_ops_and_authenticity_features() -> None:
    autonomous_job = {
        "jobsite_name": "Solar Plant - West",
        "platform_type": "drone",
        "mission_objective": "Perform autonomous inspection with thermal sweep",
        "status": "planned",
        "missions_per_week": 8,
        "safety_checks": ["geofence", "battery redundancy"],
    }
    job_created = client.post("/field-ops/autonomous-jobs", json=autonomous_job)
    assert job_created.status_code == 201

    hardware = {
        "hardware_name": "Matrice 350 RTK",
        "sensor_payloads": ["RGB camera", "thermal camera"],
        "firmware_version": "v4.2.1",
        "data_pipeline_name": "thermal-inspection-v1",
        "validated_in_field": True,
    }
    hardware_created = client.post("/field-ops/hardware-integrations", json=hardware)
    assert hardware_created.status_code == 201

    authenticity = {
        "policy_name": "Candidate authenticity baseline",
        "prohibited_behaviors": ["voice masking", "identity spoofing", "qualification falsification"],
        "attestation_required": True,
        "enforcement_note": "Any identity deception results in process disqualification.",
    }
    auth_created = client.post("/ai/authenticity-controls", json=authenticity)
    assert auth_created.status_code == 201

    dashboard = client.get("/dashboard")
    assert dashboard.status_code == 200
    data = dashboard.json()
    assert data["autonomous_jobs"] >= 1
    assert data["field_hardware_integrations"] >= 1
    assert data["authenticity_controls"] >= 1
