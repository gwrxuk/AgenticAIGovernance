import { useEffect, useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const initialLeadForm = {
  name: "",
  role: "Architecture",
  focus_area: "",
};

const initialAIPatternForm = {
  framework: "",
  orchestration_layer: "",
  integration_pattern: "",
  governance_requirements: "",
};

const initialIntegrationForm = {
  project_name: "",
  network: "",
  security_controls: "",
  regulated_environment: false,
};

const initialRiskForm = {
  title: "",
  impact: "",
  mitigation_plan: "",
  owner_role: "Security",
  priority: "high",
  due_date: "",
};

const initialKpiForm = {
  name: "",
  value: 0,
  target: 0,
  direction: "up",
  period: "Q1-2026",
};

const initialAutonomousJobForm = {
  jobsite_name: "",
  platform_type: "drone",
  mission_objective: "",
  status: "planned",
  missions_per_week: 1,
  safety_checks: "",
};

const initialFieldHardwareForm = {
  hardware_name: "",
  sensor_payloads: "",
  firmware_version: "",
  data_pipeline_name: "",
  validated_in_field: false,
};

const initialDataPipelineForm = {
  pipeline_name: "",
  input_sources: "",
  processing_latency_ms: 100,
  ai_enabled: true,
  quality_gate: "",
};

const initialAuthenticityForm = {
  policy_name: "",
  prohibited_behaviors: "",
  attestation_required: true,
  enforcement_note: "",
};

const ROLES = ["Architecture", "Backend", "Frontend", "DevOps", "Security", "AI/Data", "QA"];

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }
  return response.json();
}

function StatCard({ title, value }) {
  return (
    <div className="glass-card stat-card">
      <p className="stat-title">{title}</p>
      <p className="stat-value">{value}</p>
    </div>
  );
}

function Section({ title, subtitle, children }) {
  return (
    <section className="glass-card section-block">
      <header>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </header>
      {children}
    </section>
  );
}

export default function App() {
  const [dashboard, setDashboard] = useState(null);
  const [risks, setRisks] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [leadForm, setLeadForm] = useState(initialLeadForm);
  const [aiPatternForm, setAiPatternForm] = useState(initialAIPatternForm);
  const [integrationForm, setIntegrationForm] = useState(initialIntegrationForm);
  const [riskForm, setRiskForm] = useState(initialRiskForm);
  const [kpiForm, setKpiForm] = useState(initialKpiForm);
  const [autonomousJobForm, setAutonomousJobForm] = useState(initialAutonomousJobForm);
  const [fieldHardwareForm, setFieldHardwareForm] = useState(initialFieldHardwareForm);
  const [dataPipelineForm, setDataPipelineForm] = useState(initialDataPipelineForm);
  const [authenticityForm, setAuthenticityForm] = useState(initialAuthenticityForm);

  const openRiskCount = useMemo(
    () => (dashboard?.technical_risks?.open ?? 0),
    [dashboard],
  );

  async function loadData() {
    setError("");
    const [dashboardData, riskData] = await Promise.all([
      request("/dashboard"),
      request("/delivery/technical-risks"),
    ]);
    setDashboard(dashboardData);
    setRisks(riskData);
  }

  useEffect(() => {
    loadData().catch((err) => setError(err.message));
  }, []);

  async function onSubmitWithRefresh(endpoint, payload, onSuccess) {
    setError("");
    setMessage("");
    try {
      await request(endpoint, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      await loadData();
      onSuccess();
      setMessage("Saved successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function markRiskMitigated(id) {
    setError("");
    setMessage("");
    try {
      await request(`/delivery/technical-risks/${id}/status?status=mitigated`, {
        method: "PATCH",
      });
      await loadData();
      setMessage("Risk status updated.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app-shell">
      <div className="background-glow glow-a" />
      <div className="background-glow glow-b" />

      <header className="hero glass-card">
        <h1>Engineering Excellence Console</h1>
        <p>
          Governance, Agentic AI standards, digital assets controls, delivery risk, and
          maturity KPIs in one operational frontend.
        </p>
      </header>

      {error ? <p className="feedback error">{error}</p> : null}
      {message ? <p className="feedback success">{message}</p> : null}

      <section className="stats-grid">
        <StatCard title="Technical Leads" value={dashboard?.technical_leads ?? "-"} />
        <StatCard title="Engineering Standards" value={dashboard?.engineering_standards ?? "-"} />
        <StatCard title="Agentic AI Patterns" value={dashboard?.ai_patterns ?? "-"} />
        <StatCard title="AI Governance Events" value={dashboard?.ai_governance_events ?? "-"} />
        <StatCard title="Blockchain Integrations" value={dashboard?.blockchain_integrations ?? "-"} />
        <StatCard title="Autonomous Jobs" value={dashboard?.autonomous_jobs ?? "-"} />
        <StatCard
          title="Hardware Integrations"
          value={dashboard?.field_hardware_integrations ?? "-"}
        />
        <StatCard title="Authenticity Controls" value={dashboard?.authenticity_controls ?? "-"} />
        <StatCard title="Open Risks" value={openRiskCount} />
      </section>

      <div className="content-grid">
        <Section
          title="Engineering Governance"
          subtitle="Coordinate technical leads and enforce architecture consistency."
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              onSubmitWithRefresh("/governance/technical-leads", leadForm, () =>
                setLeadForm(initialLeadForm),
              );
            }}
          >
            <label htmlFor="lead-name">Lead Name</label>
            <input
              id="lead-name"
              value={leadForm.name}
              onChange={(event) => setLeadForm({ ...leadForm, name: event.target.value })}
              required
            />

            <label htmlFor="lead-role">Role</label>
            <select
              id="lead-role"
              value={leadForm.role}
              onChange={(event) => setLeadForm({ ...leadForm, role: event.target.value })}
            >
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

            <label htmlFor="lead-focus">Focus Area</label>
            <input
              id="lead-focus"
              value={leadForm.focus_area}
              onChange={(event) => setLeadForm({ ...leadForm, focus_area: event.target.value })}
              required
            />

            <button type="submit" className="btn-primary">
              Add Technical Lead
            </button>
          </form>
        </Section>

        <Section
          title="Agentic AI Standardization"
          subtitle="Normalize framework choices and orchestration patterns."
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const payload = {
                ...aiPatternForm,
                governance_requirements: aiPatternForm.governance_requirements
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean),
              };
              onSubmitWithRefresh("/ai/agentic-standards", payload, () =>
                setAiPatternForm(initialAIPatternForm),
              );
            }}
          >
            <label htmlFor="ai-framework">Framework</label>
            <input
              id="ai-framework"
              value={aiPatternForm.framework}
              onChange={(event) =>
                setAiPatternForm({ ...aiPatternForm, framework: event.target.value })
              }
              required
            />

            <label htmlFor="ai-orchestration">Orchestration Layer</label>
            <input
              id="ai-orchestration"
              value={aiPatternForm.orchestration_layer}
              onChange={(event) =>
                setAiPatternForm({ ...aiPatternForm, orchestration_layer: event.target.value })
              }
              required
            />

            <label htmlFor="ai-pattern">Integration Pattern</label>
            <input
              id="ai-pattern"
              value={aiPatternForm.integration_pattern}
              onChange={(event) =>
                setAiPatternForm({ ...aiPatternForm, integration_pattern: event.target.value })
              }
              required
            />

            <label htmlFor="ai-governance">Governance Requirements (comma separated)</label>
            <input
              id="ai-governance"
              value={aiPatternForm.governance_requirements}
              onChange={(event) =>
                setAiPatternForm({
                  ...aiPatternForm,
                  governance_requirements: event.target.value,
                })
              }
            />

            <button type="submit" className="btn-primary">
              Add AI Standard
            </button>
          </form>
        </Section>

        <Section
          title="Digital Assets Excellence"
          subtitle="Track secure blockchain integrations in regulated environments."
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const payload = {
                ...integrationForm,
                security_controls: integrationForm.security_controls
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean),
              };
              onSubmitWithRefresh("/digital-assets/integrations", payload, () =>
                setIntegrationForm(initialIntegrationForm),
              );
            }}
          >
            <label htmlFor="integration-project">Project Name</label>
            <input
              id="integration-project"
              value={integrationForm.project_name}
              onChange={(event) =>
                setIntegrationForm({ ...integrationForm, project_name: event.target.value })
              }
              required
            />

            <label htmlFor="integration-network">Network</label>
            <input
              id="integration-network"
              value={integrationForm.network}
              onChange={(event) =>
                setIntegrationForm({ ...integrationForm, network: event.target.value })
              }
              required
            />

            <label htmlFor="integration-controls">Security Controls (comma separated)</label>
            <input
              id="integration-controls"
              value={integrationForm.security_controls}
              onChange={(event) =>
                setIntegrationForm({ ...integrationForm, security_controls: event.target.value })
              }
            />

            <label className="inline-label" htmlFor="integration-regulated">
              <input
                id="integration-regulated"
                type="checkbox"
                checked={integrationForm.regulated_environment}
                onChange={(event) =>
                  setIntegrationForm({
                    ...integrationForm,
                    regulated_environment: event.target.checked,
                  })
                }
              />
              Regulated Environment
            </label>

            <button type="submit" className="btn-primary">
              Add Integration
            </button>
          </form>
        </Section>

        <Section
          title="Delivery Risk Management"
          subtitle="Capture and mitigate technical risks early in delivery."
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              onSubmitWithRefresh("/delivery/technical-risks", riskForm, () =>
                setRiskForm(initialRiskForm),
              );
            }}
          >
            <label htmlFor="risk-title">Risk Title</label>
            <input
              id="risk-title"
              value={riskForm.title}
              onChange={(event) => setRiskForm({ ...riskForm, title: event.target.value })}
              required
            />

            <label htmlFor="risk-impact">Impact</label>
            <textarea
              id="risk-impact"
              value={riskForm.impact}
              onChange={(event) => setRiskForm({ ...riskForm, impact: event.target.value })}
              required
            />

            <label htmlFor="risk-plan">Mitigation Plan</label>
            <textarea
              id="risk-plan"
              value={riskForm.mitigation_plan}
              onChange={(event) => setRiskForm({ ...riskForm, mitigation_plan: event.target.value })}
              required
            />

            <label htmlFor="risk-owner">Owner Role</label>
            <select
              id="risk-owner"
              value={riskForm.owner_role}
              onChange={(event) => setRiskForm({ ...riskForm, owner_role: event.target.value })}
            >
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

            <label htmlFor="risk-priority">Priority</label>
            <select
              id="risk-priority"
              value={riskForm.priority}
              onChange={(event) => setRiskForm({ ...riskForm, priority: event.target.value })}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>

            <label htmlFor="risk-date">Due Date</label>
            <input
              id="risk-date"
              type="date"
              value={riskForm.due_date}
              onChange={(event) => setRiskForm({ ...riskForm, due_date: event.target.value })}
            />

            <button type="submit" className="btn-primary">
              Add Risk
            </button>
          </form>

          <div className="list-panel">
            <h3>Recent Risks</h3>
            {risks.length === 0 ? <p className="muted">No risks yet.</p> : null}
            {risks.slice(0, 6).map((risk) => (
              <div key={risk.id} className="risk-item">
                <p>
                  <strong>{risk.title}</strong> - {risk.priority} - {risk.status}
                </p>
                {risk.status === "open" ? (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => markRiskMitigated(risk.id)}
                  >
                    Mark Mitigated
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Engineering Maturity"
          subtitle="Track KPI performance and continuous improvement."
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              onSubmitWithRefresh("/maturity/kpis", kpiForm, () => setKpiForm(initialKpiForm));
            }}
          >
            <label htmlFor="kpi-name">KPI Name</label>
            <input
              id="kpi-name"
              value={kpiForm.name}
              onChange={(event) => setKpiForm({ ...kpiForm, name: event.target.value })}
              required
            />

            <label htmlFor="kpi-value">Current Value</label>
            <input
              id="kpi-value"
              type="number"
              step="0.1"
              value={kpiForm.value}
              onChange={(event) =>
                setKpiForm({ ...kpiForm, value: Number.parseFloat(event.target.value || "0") })
              }
            />

            <label htmlFor="kpi-target">Target Value</label>
            <input
              id="kpi-target"
              type="number"
              step="0.1"
              value={kpiForm.target}
              onChange={(event) =>
                setKpiForm({ ...kpiForm, target: Number.parseFloat(event.target.value || "0") })
              }
            />

            <label htmlFor="kpi-direction">Direction</label>
            <select
              id="kpi-direction"
              value={kpiForm.direction}
              onChange={(event) => setKpiForm({ ...kpiForm, direction: event.target.value })}
            >
              <option value="up">Up</option>
              <option value="down">Down</option>
            </select>

            <label htmlFor="kpi-period">Period</label>
            <input
              id="kpi-period"
              value={kpiForm.period}
              onChange={(event) => setKpiForm({ ...kpiForm, period: event.target.value })}
              required
            />

            <button type="submit" className="btn-primary">
              Add KPI
            </button>
          </form>
        </Section>

        <Section
          title="Aerial Capture Operations"
          subtitle="Manage autonomous drone and robot operations across jobsites."
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const payload = {
                ...autonomousJobForm,
                missions_per_week: Number.parseInt(
                  String(autonomousJobForm.missions_per_week || "1"),
                  10,
                ),
                safety_checks: autonomousJobForm.safety_checks
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean),
              };
              onSubmitWithRefresh("/field-ops/autonomous-jobs", payload, () =>
                setAutonomousJobForm(initialAutonomousJobForm),
              );
            }}
          >
            <label htmlFor="jobsite-name">Jobsite Name</label>
            <input
              id="jobsite-name"
              value={autonomousJobForm.jobsite_name}
              onChange={(event) =>
                setAutonomousJobForm({ ...autonomousJobForm, jobsite_name: event.target.value })
              }
              required
            />

            <label htmlFor="platform-type">Platform Type</label>
            <select
              id="platform-type"
              value={autonomousJobForm.platform_type}
              onChange={(event) =>
                setAutonomousJobForm({ ...autonomousJobForm, platform_type: event.target.value })
              }
            >
              <option value="drone">Drone</option>
              <option value="ground_robot">Ground Robot</option>
              <option value="hybrid">Hybrid</option>
            </select>

            <label htmlFor="mission-objective">Mission Objective</label>
            <input
              id="mission-objective"
              value={autonomousJobForm.mission_objective}
              onChange={(event) =>
                setAutonomousJobForm({
                  ...autonomousJobForm,
                  mission_objective: event.target.value,
                })
              }
              required
            />

            <label htmlFor="job-status">Status</label>
            <select
              id="job-status"
              value={autonomousJobForm.status}
              onChange={(event) =>
                setAutonomousJobForm({ ...autonomousJobForm, status: event.target.value })
              }
            >
              <option value="planned">Planned</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>

            <label htmlFor="missions-week">Missions per Week</label>
            <input
              id="missions-week"
              type="number"
              min="1"
              value={autonomousJobForm.missions_per_week}
              onChange={(event) =>
                setAutonomousJobForm({
                  ...autonomousJobForm,
                  missions_per_week: Number.parseInt(event.target.value || "1", 10),
                })
              }
            />

            <label htmlFor="safety-checks">Safety Checks (comma separated)</label>
            <input
              id="safety-checks"
              value={autonomousJobForm.safety_checks}
              onChange={(event) =>
                setAutonomousJobForm({ ...autonomousJobForm, safety_checks: event.target.value })
              }
            />

            <button type="submit" className="btn-primary">
              Add Autonomous Job
            </button>
          </form>
        </Section>

        <Section
          title="Field Hardware and Data Pipelines"
          subtitle="Track payload integrations and processing pipelines for aerial capture."
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const payload = {
                ...fieldHardwareForm,
                sensor_payloads: fieldHardwareForm.sensor_payloads
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean),
              };
              onSubmitWithRefresh("/field-ops/hardware-integrations", payload, () =>
                setFieldHardwareForm(initialFieldHardwareForm),
              );
            }}
          >
            <label htmlFor="hardware-name">Hardware Name</label>
            <input
              id="hardware-name"
              value={fieldHardwareForm.hardware_name}
              onChange={(event) =>
                setFieldHardwareForm({ ...fieldHardwareForm, hardware_name: event.target.value })
              }
              required
            />

            <label htmlFor="sensor-payloads">Sensor Payloads (comma separated)</label>
            <input
              id="sensor-payloads"
              value={fieldHardwareForm.sensor_payloads}
              onChange={(event) =>
                setFieldHardwareForm({ ...fieldHardwareForm, sensor_payloads: event.target.value })
              }
            />

            <label htmlFor="firmware-version">Firmware Version</label>
            <input
              id="firmware-version"
              value={fieldHardwareForm.firmware_version}
              onChange={(event) =>
                setFieldHardwareForm({ ...fieldHardwareForm, firmware_version: event.target.value })
              }
              required
            />

            <label htmlFor="hardware-pipeline">Data Pipeline Name</label>
            <input
              id="hardware-pipeline"
              value={fieldHardwareForm.data_pipeline_name}
              onChange={(event) =>
                setFieldHardwareForm({
                  ...fieldHardwareForm,
                  data_pipeline_name: event.target.value,
                })
              }
              required
            />

            <label className="inline-label" htmlFor="validated-in-field">
              <input
                id="validated-in-field"
                type="checkbox"
                checked={fieldHardwareForm.validated_in_field}
                onChange={(event) =>
                  setFieldHardwareForm({
                    ...fieldHardwareForm,
                    validated_in_field: event.target.checked,
                  })
                }
              />
              Validated in Field
            </label>

            <button type="submit" className="btn-primary">
              Add Hardware Integration
            </button>
          </form>

          <form
            className="subform-block"
            onSubmit={(event) => {
              event.preventDefault();
              const payload = {
                ...dataPipelineForm,
                input_sources: dataPipelineForm.input_sources
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean),
              };
              onSubmitWithRefresh("/field-ops/data-pipelines", payload, () =>
                setDataPipelineForm(initialDataPipelineForm),
              );
            }}
          >
            <label htmlFor="pipeline-name">Pipeline Name</label>
            <input
              id="pipeline-name"
              value={dataPipelineForm.pipeline_name}
              onChange={(event) =>
                setDataPipelineForm({ ...dataPipelineForm, pipeline_name: event.target.value })
              }
              required
            />

            <label htmlFor="input-sources">Input Sources (comma separated)</label>
            <input
              id="input-sources"
              value={dataPipelineForm.input_sources}
              onChange={(event) =>
                setDataPipelineForm({ ...dataPipelineForm, input_sources: event.target.value })
              }
            />

            <label htmlFor="processing-latency">Processing Latency (ms)</label>
            <input
              id="processing-latency"
              type="number"
              min="1"
              value={dataPipelineForm.processing_latency_ms}
              onChange={(event) =>
                setDataPipelineForm({
                  ...dataPipelineForm,
                  processing_latency_ms: Number.parseFloat(event.target.value || "1"),
                })
              }
              required
            />

            <label className="inline-label" htmlFor="pipeline-ai-enabled">
              <input
                id="pipeline-ai-enabled"
                type="checkbox"
                checked={dataPipelineForm.ai_enabled}
                onChange={(event) =>
                  setDataPipelineForm({ ...dataPipelineForm, ai_enabled: event.target.checked })
                }
              />
              AI Enabled
            </label>

            <label htmlFor="quality-gate">Quality Gate</label>
            <input
              id="quality-gate"
              value={dataPipelineForm.quality_gate}
              onChange={(event) =>
                setDataPipelineForm({ ...dataPipelineForm, quality_gate: event.target.value })
              }
              required
            />

            <button type="submit" className="btn-primary">
              Add Data Pipeline
            </button>
          </form>
        </Section>

        <Section
          title="AI Authenticity Controls"
          subtitle="Prevent identity misrepresentation and enforce authentic AI-assisted workflows."
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const payload = {
                ...authenticityForm,
                prohibited_behaviors: authenticityForm.prohibited_behaviors
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean),
              };
              onSubmitWithRefresh("/ai/authenticity-controls", payload, () =>
                setAuthenticityForm(initialAuthenticityForm),
              );
            }}
          >
            <label htmlFor="policy-name">Policy Name</label>
            <input
              id="policy-name"
              value={authenticityForm.policy_name}
              onChange={(event) =>
                setAuthenticityForm({ ...authenticityForm, policy_name: event.target.value })
              }
              required
            />

            <label htmlFor="prohibited-behaviors">Prohibited Behaviors (comma separated)</label>
            <input
              id="prohibited-behaviors"
              value={authenticityForm.prohibited_behaviors}
              onChange={(event) =>
                setAuthenticityForm({
                  ...authenticityForm,
                  prohibited_behaviors: event.target.value,
                })
              }
            />

            <label className="inline-label" htmlFor="attestation-required">
              <input
                id="attestation-required"
                type="checkbox"
                checked={authenticityForm.attestation_required}
                onChange={(event) =>
                  setAuthenticityForm({
                    ...authenticityForm,
                    attestation_required: event.target.checked,
                  })
                }
              />
              Candidate Attestation Required
            </label>

            <label htmlFor="enforcement-note">Enforcement Note</label>
            <textarea
              id="enforcement-note"
              value={authenticityForm.enforcement_note}
              onChange={(event) =>
                setAuthenticityForm({ ...authenticityForm, enforcement_note: event.target.value })
              }
              required
            />

            <button type="submit" className="btn-primary">
              Add Authenticity Control
            </button>
          </form>
        </Section>
      </div>
    </main>
  );
}
