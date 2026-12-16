
const findings = [
  {
    sev: "high",
    label: "HIGH",
    tool: "patient_everything",
    text: "takes a patient ID from the model, not the session. Any patient's full record is reachable.",
  },
  {
    sev: "high",
    label: "HIGH",
    tool: "create_fhir_resource",
    text: "can write a MedicationRequest with no human approval.",
  },
  {
    sev: "med",
    label: "MED",
    text: "Agent reads portal messages and can send email: indirect prompt injection path.",
  },
  { sev: "pass", label: "PASS", text: "OAuth scopes enforced on read tools. Audit log present." },
];

const steps = [
  { num: "01 / MAP", title: "Map every tool", text: "Rate each tool by risk: read or write, one patient or bulk, internal or outbound." },
  { num: "02 / TEST", title: "Test access", text: "Check whether one patient's session can reach another patient's data." },
  { num: "03 / ATTACK", title: "Attack it", text: "Run prompt injection through tool descriptions, notes, and clinical documents." },
  { num: "04 / REPORT", title: "Prove it", text: "Get evidence and fixes for security reviews. Re-run on every release in CI." },
];

function Logo() {
  return (
    <svg viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M13 2 L23 6 V13 C23 18.5 18.8 22.6 13 24 C7.2 22.6 3 18.5 3 13 V6 Z" stroke="#0f7c74" strokeWidth="1.8" />
      <path d="M13 8 V18 M9 13 H17" stroke="#14201f" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="page">
      <nav>
        <a className="logo" href="/">
          <Logo />
          Phylax
        </a>
        <div className="nav-right">
          <a className="hide-sm" href="#how">How it works</a>
          <a className="hide-sm" href="https://github.com/dezcalimese" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn btn-dark" href="#access">Request access</a>
        </div>
      </nav>

      <section className="hero">
        <div>
          <div className="label">01 / Healthcare AI security</div>
          <h1>
            Check your healthcare AI <em>before</em> it touches patient data.
          </h1>
          <p className="lead">
            Phylax tests healthcare MCP servers and AI agents for over-broad access, patient data leaks, and prompt
            injection before release, and gives you a report you can hand to a hospital security review.
          </p>
          <div className="actions">
            <a className="btn btn-dark" href="#access">Become a design partner</a>
            <a className="btn btn-line" href="#how">How it works</a>
          </div>
        </div>

        <div className="report" aria-label="Example Phylax report">
          <div className="report-head">
            <div className="dots"><i /><i /><i /></div>
            <span>phylax scan ./fhir-mcp-server</span>
          </div>
          <div className="report-body">
            {findings.map((f, i) => (
              <div className="finding" key={i}>
                <span className={`sev ${f.sev}`}>{f.label}</span>
                <span>
                  {f.tool && <code>{f.tool}</code>} {f.text}
                </span>
              </div>
            ))}
          </div>
          <div className="report-foot">
            <span>Example report</span>
            <span>2 high · 1 medium · 1 pass</span>
          </div>
        </div>
      </section>

      <section className="steps" id="how" aria-label="How Phylax works">
        {steps.map((s) => (
          <div className="step" key={s.num}>
            <div className="num">{s.num}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </section>

      <section className="access" id="access" aria-label="Request access">
        <div>
          <div className="label">02 / Design partners</div>
          <h2>Access coming soon.</h2>
          <p>Phylax is still in private development. Design partner spots will open here soon.</p>
        </div>
      </section>

      <footer>
        <p className="who">
          <strong>Built by Dez Calimese</strong>, an engineer who builds AI security benchmarks that test whether models
          can find, fix, and prove real bugs. Synthetic data only. Isolated sandbox per customer. New York City.
        </p>
        <div className="links">
          <a href="https://www.dezcalimese.dev/" target="_blank" rel="noopener noreferrer">dezcalimese.dev</a>
          <a href="https://www.linkedin.com/in/dezcalimese/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  </div>
      </footer>
    </div>
  );
}
