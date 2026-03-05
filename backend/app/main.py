from datetime import date, datetime
from enum import Enum
from typing import Dict, List, Optional
from uuid import UUID, uuid4

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


app = FastAPI(
    title="Engineering Excellence API",
    description=(
        "A lightweight implementation of engineering governance, Agentic AI "
        "standardization, digital assets engineering controls, risk management, "
        "and maturity KPI tracking."
    ),
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:8080",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class LeadRole(str, Enum):
    architecture = "Architecture"
    backend = "Backend"
    frontend = "Frontend"
    devops = "DevOps"
    security = "Security"
    ai_data = "AI/Data"
    qa = "QA"


class Priority(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"
    critical = "critical"


class RiskStatus(str, Enum):
    open = "open"
    mitigated = "mitigated"
    accepted = "accepted"


class KpiDirection(str, Enum):
    up = "up"
    down = "down"


class PlatformType(str, Enum):
    drone = "drone"
    ground_robot = "ground_robot"
    hybrid = "hybrid"


class JobStatus(str, Enum):
    planned = "planned"
    active = "active"
    completed = "completed"


class TechnicalLeadIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    role: LeadRole
    focus_area: str = Field(min_length=2, max_length=120)


class TechnicalLead(TechnicalLeadIn):
    id: UUID
    created_at: datetime


class EngineeringStandardIn(BaseModel):
    title: str = Field(min_length=3, max_length=140)
    owner_role: LeadRole
    tooling: List[str] = Field(default_factory=list)
    details: str = Field(min_length=10, max_length=1200)


class EngineeringStandard(EngineeringStandardIn):
    id: UUID
    created_at: datetime


class AIPatternIn(BaseModel):
    framework: str = Field(min_length=2, max_length=80)
    orchestration_layer: str = Field(min_length=2, max_length=120)
    integration_pattern: str = Field(min_length=2, max_length=160)
    governance_requirements: List[str] = Field(default_factory=list)


class AIPattern(AIPatternIn):
    id: UUID
    created_at: datetime


class AIGovernanceEventIn(BaseModel):
    agent_name: str = Field(min_length=2, max_length=120)
    traceability_id: str = Field(min_length=2, max_length=100)
    explainability_note: str = Field(min_length=8, max_length=1000)
    compliance_scope: str = Field(min_length=2, max_length=120)
    monitoring_signal: str = Field(min_length=2, max_length=120)


class AIGovernanceEvent(AIGovernanceEventIn):
    id: UUID
    created_at: datetime


class BlockchainIntegrationIn(BaseModel):
    project_name: str = Field(min_length=2, max_length=120)
    network: str = Field(min_length=2, max_length=80)
    security_controls: List[str] = Field(default_factory=list)
    regulated_environment: bool = False


class BlockchainIntegration(BlockchainIntegrationIn):
    id: UUID
    created_at: datetime


class ArchitectureDecisionIn(BaseModel):
    system_name: str = Field(min_length=2, max_length=100)
    decision: str = Field(min_length=8, max_length=1200)
    validated_by: LeadRole
    smart_contract_related: bool = False


class ArchitectureDecision(ArchitectureDecisionIn):
    id: UUID
    created_at: datetime


class TechnicalRiskIn(BaseModel):
    title: str = Field(min_length=3, max_length=140)
    impact: str = Field(min_length=8, max_length=800)
    mitigation_plan: str = Field(min_length=8, max_length=1200)
    owner_role: LeadRole
    priority: Priority
    due_date: Optional[date] = None


class TechnicalRisk(TechnicalRiskIn):
    id: UUID
    status: RiskStatus
    created_at: datetime


class KpiIn(BaseModel):
    name: str = Field(min_length=3, max_length=140)
    value: float
    target: float
    direction: KpiDirection
    period: str = Field(min_length=2, max_length=40)


class Kpi(KpiIn):
    id: UUID
    created_at: datetime


class ImprovementInitiativeIn(BaseModel):
    title: str = Field(min_length=3, max_length=140)
    objective: str = Field(min_length=8, max_length=1000)
    owner_role: LeadRole
    automation_enabled: bool = False
    ai_assisted: bool = False


class ImprovementInitiative(ImprovementInitiativeIn):
    id: UUID
    created_at: datetime


class AutonomousJobIn(BaseModel):
    jobsite_name: str = Field(min_length=2, max_length=140)
    platform_type: PlatformType
    mission_objective: str = Field(min_length=6, max_length=500)
    status: JobStatus = JobStatus.planned
    missions_per_week: int = Field(ge=1, le=500)
    safety_checks: List[str] = Field(default_factory=list)


class AutonomousJob(AutonomousJobIn):
    id: UUID
    created_at: datetime


class FieldHardwareIntegrationIn(BaseModel):
    hardware_name: str = Field(min_length=2, max_length=120)
    sensor_payloads: List[str] = Field(default_factory=list)
    firmware_version: str = Field(min_length=1, max_length=40)
    data_pipeline_name: str = Field(min_length=2, max_length=120)
    validated_in_field: bool = False


class FieldHardwareIntegration(FieldHardwareIntegrationIn):
    id: UUID
    created_at: datetime


class FieldDataPipelineIn(BaseModel):
    pipeline_name: str = Field(min_length=2, max_length=120)
    input_sources: List[str] = Field(default_factory=list)
    processing_latency_ms: float = Field(gt=0, le=600000)
    ai_enabled: bool = False
    quality_gate: str = Field(min_length=3, max_length=200)


class FieldDataPipeline(FieldDataPipelineIn):
    id: UUID
    created_at: datetime


class AuthenticityControlIn(BaseModel):
    policy_name: str = Field(min_length=2, max_length=140)
    prohibited_behaviors: List[str] = Field(default_factory=list)
    attestation_required: bool = True
    enforcement_note: str = Field(min_length=8, max_length=1200)


class AuthenticityControl(AuthenticityControlIn):
    id: UUID
    created_at: datetime


technical_leads: Dict[UUID, TechnicalLead] = {}
engineering_standards: Dict[UUID, EngineeringStandard] = {}
ai_patterns: Dict[UUID, AIPattern] = {}
ai_governance_events: Dict[UUID, AIGovernanceEvent] = {}
blockchain_integrations: Dict[UUID, BlockchainIntegration] = {}
architecture_decisions: Dict[UUID, ArchitectureDecision] = {}
technical_risks: Dict[UUID, TechnicalRisk] = {}
kpis: Dict[UUID, Kpi] = {}
improvement_initiatives: Dict[UUID, ImprovementInitiative] = {}
autonomous_jobs: Dict[UUID, AutonomousJob] = {}
field_hardware_integrations: Dict[UUID, FieldHardwareIntegration] = {}
field_data_pipelines: Dict[UUID, FieldDataPipeline] = {}
authenticity_controls: Dict[UUID, AuthenticityControl] = {}


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "service": "engineering-excellence-api"}


@app.post("/governance/technical-leads", response_model=TechnicalLead, status_code=201)
def create_technical_lead(payload: TechnicalLeadIn) -> TechnicalLead:
    item = TechnicalLead(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    technical_leads[item.id] = item
    return item


@app.get("/governance/technical-leads", response_model=List[TechnicalLead])
def list_technical_leads() -> List[TechnicalLead]:
    return list(technical_leads.values())


@app.post("/governance/engineering-standards", response_model=EngineeringStandard, status_code=201)
def create_engineering_standard(payload: EngineeringStandardIn) -> EngineeringStandard:
    item = EngineeringStandard(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    engineering_standards[item.id] = item
    return item


@app.get("/governance/engineering-standards", response_model=List[EngineeringStandard])
def list_engineering_standards() -> List[EngineeringStandard]:
    return list(engineering_standards.values())


@app.post("/ai/agentic-standards", response_model=AIPattern, status_code=201)
def create_ai_pattern(payload: AIPatternIn) -> AIPattern:
    item = AIPattern(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    ai_patterns[item.id] = item
    return item


@app.get("/ai/agentic-standards", response_model=List[AIPattern])
def list_ai_patterns() -> List[AIPattern]:
    return list(ai_patterns.values())


@app.post("/ai/governance-events", response_model=AIGovernanceEvent, status_code=201)
def create_ai_governance_event(payload: AIGovernanceEventIn) -> AIGovernanceEvent:
    item = AIGovernanceEvent(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    ai_governance_events[item.id] = item
    return item


@app.get("/ai/governance-events", response_model=List[AIGovernanceEvent])
def list_ai_governance_events() -> List[AIGovernanceEvent]:
    return list(ai_governance_events.values())


@app.post("/digital-assets/integrations", response_model=BlockchainIntegration, status_code=201)
def create_blockchain_integration(payload: BlockchainIntegrationIn) -> BlockchainIntegration:
    item = BlockchainIntegration(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    blockchain_integrations[item.id] = item
    return item


@app.get("/digital-assets/integrations", response_model=List[BlockchainIntegration])
def list_blockchain_integrations() -> List[BlockchainIntegration]:
    return list(blockchain_integrations.values())


@app.post("/digital-assets/architecture-decisions", response_model=ArchitectureDecision, status_code=201)
def create_architecture_decision(payload: ArchitectureDecisionIn) -> ArchitectureDecision:
    item = ArchitectureDecision(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    architecture_decisions[item.id] = item
    return item


@app.get("/digital-assets/architecture-decisions", response_model=List[ArchitectureDecision])
def list_architecture_decisions() -> List[ArchitectureDecision]:
    return list(architecture_decisions.values())


@app.post("/delivery/technical-risks", response_model=TechnicalRisk, status_code=201)
def create_technical_risk(payload: TechnicalRiskIn) -> TechnicalRisk:
    item = TechnicalRisk(
        id=uuid4(),
        status=RiskStatus.open,
        created_at=datetime.utcnow(),
        **payload.model_dump(),
    )
    technical_risks[item.id] = item
    return item


@app.get("/delivery/technical-risks", response_model=List[TechnicalRisk])
def list_technical_risks(status: Optional[RiskStatus] = None) -> List[TechnicalRisk]:
    results = list(technical_risks.values())
    if status:
        return [risk for risk in results if risk.status == status]
    return results


@app.patch("/delivery/technical-risks/{risk_id}/status", response_model=TechnicalRisk)
def update_risk_status(risk_id: UUID, status: RiskStatus) -> TechnicalRisk:
    risk = technical_risks.get(risk_id)
    if not risk:
        raise HTTPException(status_code=404, detail="Risk not found")
    updated = risk.model_copy(update={"status": status})
    technical_risks[risk_id] = updated
    return updated


@app.post("/maturity/kpis", response_model=Kpi, status_code=201)
def create_kpi(payload: KpiIn) -> Kpi:
    item = Kpi(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    kpis[item.id] = item
    return item


@app.get("/maturity/kpis", response_model=List[Kpi])
def list_kpis() -> List[Kpi]:
    return list(kpis.values())


@app.post("/maturity/improvement-initiatives", response_model=ImprovementInitiative, status_code=201)
def create_initiative(payload: ImprovementInitiativeIn) -> ImprovementInitiative:
    item = ImprovementInitiative(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    improvement_initiatives[item.id] = item
    return item


@app.get("/maturity/improvement-initiatives", response_model=List[ImprovementInitiative])
def list_initiatives() -> List[ImprovementInitiative]:
    return list(improvement_initiatives.values())


@app.post("/field-ops/autonomous-jobs", response_model=AutonomousJob, status_code=201)
def create_autonomous_job(payload: AutonomousJobIn) -> AutonomousJob:
    item = AutonomousJob(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    autonomous_jobs[item.id] = item
    return item


@app.get("/field-ops/autonomous-jobs", response_model=List[AutonomousJob])
def list_autonomous_jobs() -> List[AutonomousJob]:
    return list(autonomous_jobs.values())


@app.post("/field-ops/hardware-integrations", response_model=FieldHardwareIntegration, status_code=201)
def create_field_hardware_integration(
    payload: FieldHardwareIntegrationIn,
) -> FieldHardwareIntegration:
    item = FieldHardwareIntegration(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    field_hardware_integrations[item.id] = item
    return item


@app.get("/field-ops/hardware-integrations", response_model=List[FieldHardwareIntegration])
def list_field_hardware_integrations() -> List[FieldHardwareIntegration]:
    return list(field_hardware_integrations.values())


@app.post("/field-ops/data-pipelines", response_model=FieldDataPipeline, status_code=201)
def create_field_data_pipeline(payload: FieldDataPipelineIn) -> FieldDataPipeline:
    item = FieldDataPipeline(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    field_data_pipelines[item.id] = item
    return item


@app.get("/field-ops/data-pipelines", response_model=List[FieldDataPipeline])
def list_field_data_pipelines() -> List[FieldDataPipeline]:
    return list(field_data_pipelines.values())


@app.post("/ai/authenticity-controls", response_model=AuthenticityControl, status_code=201)
def create_authenticity_control(payload: AuthenticityControlIn) -> AuthenticityControl:
    item = AuthenticityControl(id=uuid4(), created_at=datetime.utcnow(), **payload.model_dump())
    authenticity_controls[item.id] = item
    return item


@app.get("/ai/authenticity-controls", response_model=List[AuthenticityControl])
def list_authenticity_controls() -> List[AuthenticityControl]:
    return list(authenticity_controls.values())


@app.get("/dashboard")
def dashboard() -> dict:
    risk_counts = {status.value: 0 for status in RiskStatus}
    for risk in technical_risks.values():
        risk_counts[risk.status.value] += 1

    priority_counts = {priority.value: 0 for priority in Priority}
    for risk in technical_risks.values():
        priority_counts[risk.priority.value] += 1

    return {
        "technical_leads": len(technical_leads),
        "engineering_standards": len(engineering_standards),
        "ai_patterns": len(ai_patterns),
        "ai_governance_events": len(ai_governance_events),
        "blockchain_integrations": len(blockchain_integrations),
        "architecture_decisions": len(architecture_decisions),
        "technical_risks": risk_counts,
        "risk_priorities": priority_counts,
        "kpis": len(kpis),
        "improvement_initiatives": len(improvement_initiatives),
        "autonomous_jobs": len(autonomous_jobs),
        "field_hardware_integrations": len(field_hardware_integrations),
        "field_data_pipelines": len(field_data_pipelines),
        "authenticity_controls": len(authenticity_controls),
    }
