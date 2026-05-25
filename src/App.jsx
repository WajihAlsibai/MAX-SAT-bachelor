import { useState } from "react"
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts"

const scoreData = {
  uf50: [
    { name: "LS1", score: 95.76 }, { name: "LS2", score: 95.84 },
    { name: "GA", score: 99.43 }, { name: "MA", score: 99.98 },
    { name: "G/R", score: 99.79 }, { name: "KL", score: 98.66 },
  ],
  uf200: [
    { name: "LS1", score: 92.09 }, { name: "LS2", score: 92.05 },
    { name: "GA", score: 98.66 }, { name: "MA", score: 99.23 },
    { name: "G/R", score: 99.33 }, { name: "KL", score: 98.03 },
  ],
  uf250: [
    { name: "LS1", score: 91.63 }, { name: "LS2", score: 91.63 },
    { name: "GA", score: 98.59 }, { name: "MA", score: 99.19 },
    { name: "G/R", score: 99.36 }, { name: "KL", score: 98.04 },
  ],
}

const timeData = {
  uf50: [
    { name: "LS1", tid: 0.016 }, { name: "LS2", tid: 0.017 },
    { name: "GA", tid: 0.073 }, { name: "MA", tid: 767 },
    { name: "G/R", tid: 0.065 }, { name: "KL", tid: 0.057 },
  ],
  uf200: [
    { name: "LS1", tid: 0.069 }, { name: "LS2", tid: 0.070 },
    { name: "GA", tid: 0.336 }, { name: "MA", tid: 2160 },
    { name: "G/R", tid: 0.155 }, { name: "KL", tid: 0.702 },
  ],
  uf250: [
    { name: "LS1", tid: 0.106 }, { name: "LS2", tid: 0.113 },
    { name: "GA", tid: 0.574 }, { name: "MA", tid: 3460 },
    { name: "G/R", tid: 0.290 }, { name: "KL", tid: 1.174 },
  ],
}

const stats = [
  { title: "Best kvalitet", value: "MA(LS2)", text: "Oppnådde høyest eller nær høyest snittscore." },
  { title: "Best balanse", value: "Greedy/Random", text: "Høy kvalitet kombinert med lav kjøretid." },
  { title: "Raskest", value: "LS1 / LS2", text: "Svært lav kjøretid, men lavere kvalitet." },
  { title: "Mest praktisk", value: "Greedy/Random", text: "Sterk totalvurdering for større instanser." },
]

const flowSteps = [
  "Startløsning",
  "Evaluer fitness",
  "Forbedre løsning",
  "Sammenlign resultater",
  "Velg beste metode",
]

function App() {
  const [instance, setInstance] = useState("uf250")

  const [variables, setVariables] = useState({
    x1: true,
    x2: false,
    x3: true,
  })

  const clauses = [
    { text: "(x₁ ∨ x₂)", result: variables.x1 || variables.x2 },
    { text: "(x₃ ∨ ¬x₂)", result: variables.x3 || !variables.x2 },
    { text: "(x₁ ∨ ¬x₃)", result: variables.x1 || !variables.x3 },
  ]

  const satisfiedClauses = clauses.filter((clause) => clause.result).length

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        <h2 style={styles.logo}>MAX-SAT</h2>
        <div style={styles.navLinks}>
          <a href="#problem">Problem</a>
          <a href="#demo">Demo</a>
          <a href="#flyt">Flyt</a>
          <a href="#algoritmer">Algoritmer</a>
          <a href="#resultater">Resultater</a>
          <a href="#konklusjon">Konklusjon</a>
        </div>
      </nav>

      <section style={styles.hero}>
        <div style={styles.badge}>Bacheloroppgave 2026</div>

        <h1 style={styles.heroTitle}>
          Optimalisering av MAX-SAT
        </h1>

        <p style={styles.heroText}>
          En dynamisk presentasjon av hvordan LS1, LS2, GA, MA,
          Greedy/Random og KL presterer på MAX-SAT.
        </p>

        <a href="#resultater">
          <button style={styles.primaryBtn}>Se resultater</button>
        </a>
      </section>

      <section id="problem" style={styles.section}>
        <h2 style={styles.title}>Hva undersøker oppgaven?</h2>

        <div style={styles.grid}>
          <Card title="MAX-SAT">
            Målet er å finne en variabeltilordning som tilfredsstiller flest
            mulig klausuler i en boolsk formel.
          </Card>

          <Card title="Utfordring">
            MAX-SAT er beregningsmessig vanskelig. Derfor brukes heuristiske
            metoder for å finne gode løsninger innen rimelig tid.
          </Card>

          <Card title="Hovedfunn">
            Greedy/Random ga den beste balansen mellom høy løsningskvalitet og
            lav kjøretid.
          </Card>
        </div>

        <div style={styles.formulaBox}>
          <strong>Eksempel:</strong> F = (x₁ ∨ x₂) ∧ (x₃ ∨ ¬x₂) ∧ (x₁ ∨ ¬x₃)
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.title}>Nøkkelfunn</h2>

        <div style={styles.statsGrid}>
          {stats.map((item) => (
            <div key={item.title} style={styles.statCard}>
              <span>{item.title}</span>
              <h3>{item.value}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="demo" style={styles.section}>
        <h2 style={styles.title}>Live MAX-SAT-demo</h2>
        <p style={styles.text}>
          Trykk på variablene. Nettsiden beregner automatisk hvilke klausuler
          som er tilfredsstilt.
        </p>

        <div style={styles.demoBox}>
          <div style={styles.variableRow}>
            {["x1", "x2", "x3"].map((variable) => (
              <button
                key={variable}
                onClick={() =>
                  setVariables({
                    ...variables,
                    [variable]: !variables[variable],
                  })
                }
                style={{
                  ...styles.variableButton,
                  background: variables[variable]
                    ? "linear-gradient(90deg, #22C55E, #16A34A)"
                    : "linear-gradient(90deg, #EF4444, #B91C1C)",
                }}
              >
                {variable} = {variables[variable] ? "SANN" : "USANN"}
              </button>
            ))}
          </div>

          <div style={styles.demoFormula}>
            F = (x₁ ∨ x₂) ∧ (x₃ ∨ ¬x₂) ∧ (x₁ ∨ ¬x₃)
          </div>

          <div style={styles.clauseGrid}>
            {clauses.map((clause, index) => (
              <div
                key={index}
                style={{
                  ...styles.clauseCard,
                  borderColor: clause.result ? "#22C55E" : "#EF4444",
                }}
              >
                <h3>Klausul {index + 1}</h3>
                <p>{clause.text}</p>
                <strong style={{ color: clause.result ? "#22C55E" : "#EF4444" }}>
                  {clause.result ? "Tilfredsstilt" : "Ikke tilfredsstilt"}
                </strong>
              </div>
            ))}
          </div>

          <div style={styles.scoreBox}>
            Score: {satisfiedClauses} / {clauses.length} klausuler tilfredsstilt
          </div>
        </div>
      </section>

      <section id="flyt" style={styles.section}>
        <h2 style={styles.title}>Algoritmeflyt</h2>
        <p style={styles.text}>
          Slik kan prosessen forstås fra startløsning til endelig vurdering.
        </p>

        <div style={styles.flowBox}>
          {flowSteps.map((step, index) => (
            <div key={step} style={styles.flowItem}>
              <div style={styles.flowNumber}>{index + 1}</div>
              <h3>{step}</h3>
              {index < flowSteps.length - 1 && <div style={styles.arrow}>→</div>}
            </div>
          ))}
        </div>
      </section>

      <section id="algoritmer" style={styles.section}>
        <h2 style={styles.title}>Algoritmene</h2>

        <div style={styles.grid}>
          <Card title="LS1">Rask lokal søk-metode. Lav kjøretid, men lavere løsningskvalitet.</Card>
          <Card title="LS2">Mer strukturert lokalsøk som går gjennom klausulene systematisk.</Card>
          <Card title="GA">Genetisk algoritme med populasjon, crossover og mutasjon.</Card>
          <Card title="MA">Memetisk algoritme som kombinerer GA med lokal forbedring.</Card>
          <Card title="Greedy/Random">Kombinerer grådig forbedring med tilfeldige valg for å unngå lokale optimum.</Card>
          <Card title="KL">Kernighan–Lin-inspirert algoritme tilpasset MAX-SAT.</Card>
        </div>
      </section>

      <section id="resultater" style={styles.section}>
        <div style={styles.resultHeader}>
          <div>
            <h2 style={styles.title}>Resultater</h2>
            <p style={styles.text}>
              Velg instansgruppe og sammenlign snittscore og kjøretid.
            </p>
          </div>

          <div style={styles.tabs}>
            {["uf50", "uf200", "uf250"].map((item) => (
              <button
                key={item}
                onClick={() => setInstance(item)}
                style={instance === item ? styles.activeTab : styles.tab}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.chartGrid}>
          <div style={styles.chartCard}>
            <h3>Snittscore (%)</h3>
            <p>Høyere verdi betyr bedre løsningskvalitet.</p>

            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={scoreData[instance]}>
                <XAxis dataKey="name" stroke="#CBD5E1" />
                <YAxis stroke="#CBD5E1" domain={[90, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#8B5CF6" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={styles.chartCard}>
            <h3>Kjøretid (sekunder)</h3>
            <p>MA har høy kvalitet, men mye høyere kjøretid.</p>

            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={timeData[instance]}>
                <XAxis dataKey="name" stroke="#CBD5E1" />
                <YAxis stroke="#CBD5E1" scale="log" domain={["auto", "auto"]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="tid"
                  stroke="#22C55E"
                  strokeWidth={4}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section id="konklusjon" style={styles.section}>
        <h2 style={styles.title}>Konklusjon</h2>

        <div style={styles.conclusion}>
          <h3>Greedy/Random er mest praktisk</h3>
          <p>
            Greedy/Random oppnådde svært høy løsningskvalitet med lav kjøretid.
            MA(LS2) ga også svært høy kvalitet, men brukte betydelig mer tid.
            LS1 og LS2 var raskest, men hadde lavere kvalitet.
          </p>
        </div>
      </section>

      <footer style={styles.footer}>
        <div>Bacheloroppgave 2026</div>
        <div>Wajih Alsibai, Bassel Eizeddin</div>
        <div>Veileder: Nouraldeen Boumalahn</div>
      </footer>
    </div>
  )
}

function Card({ title, children }) {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  )
}

const styles = {
  page: {
    background: "linear-gradient(180deg, #020617, #0F172A, #111827)",
    color: "white",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    overflowX: "hidden",
  },
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "22px 70px",
    background: "rgba(2,6,23,0.88)",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
  },
  logo: {
    color: "#A78BFA",
    fontSize: "28px",
    margin: 0,
  },
  navLinks: {
    display: "flex",
    gap: "28px",
  },
  hero: {
    minHeight: "90vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "40px 70px",
    boxSizing: "border-box",
  },
  badge: {
    padding: "10px 18px",
    background: "rgba(139,92,246,0.2)",
    border: "1px solid rgba(167,139,250,0.4)",
    borderRadius: "999px",
    color: "#DDD6FE",
    marginBottom: "25px",
  },
  heroTitle: {
    fontSize: "clamp(48px, 7vw, 88px)",
    lineHeight: 1.05,
    maxWidth: "1200px",
    margin: "0 auto",
    paddingBottom: "12px",
    background: "linear-gradient(90deg, #FFFFFF, #C4B5FD, #38BDF8)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
    fontWeight: 900,
    letterSpacing: "-2px",
    whiteSpace: "normal",
    overflowWrap: "normal",
  },
  heroText: {
    maxWidth: "950px",
    fontSize: "24px",
    lineHeight: "1.7",
    color: "#CBD5E1",
    marginTop: "28px",
  },
  primaryBtn: {
    marginTop: "35px",
    padding: "18px 38px",
    borderRadius: "16px",
    border: "none",
    background: "linear-gradient(90deg, #7C3AED, #06B6D4)",
    color: "white",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  section: {
    padding: "95px 70px",
    borderTop: "1px solid rgba(255,255,255,0.08)",
  },
  title: {
    fontSize: "44px",
    color: "#DDD6FE",
    marginBottom: "30px",
  },
  text: {
    color: "#CBD5E1",
    fontSize: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "24px",
  },
  card: {
    background: "rgba(15,23,42,0.9)",
    padding: "30px",
    borderRadius: "22px",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 20px 45px rgba(0,0,0,0.25)",
    lineHeight: "1.7",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "22px",
  },
  statCard: {
    background: "linear-gradient(135deg, rgba(124,58,237,0.28), rgba(6,182,212,0.16))",
    padding: "30px",
    borderRadius: "24px",
    border: "1px solid rgba(255,255,255,0.12)",
    boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
  },
  formulaBox: {
    marginTop: "35px",
    padding: "28px",
    borderRadius: "20px",
    background: "linear-gradient(135deg, rgba(124,58,237,0.25), rgba(6,182,212,0.18))",
    fontSize: "23px",
  },
  demoBox: {
    marginTop: "35px",
    background: "rgba(15,23,42,0.92)",
    padding: "35px",
    borderRadius: "24px",
    border: "1px solid rgba(255,255,255,0.1)",
  },
  variableRow: {
    display: "flex",
    gap: "18px",
    flexWrap: "wrap",
    marginBottom: "28px",
  },
  variableButton: {
    padding: "16px 24px",
    borderRadius: "14px",
    border: "none",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
  },
  demoFormula: {
    padding: "22px",
    borderRadius: "18px",
    background: "rgba(2,6,23,0.8)",
    fontSize: "24px",
    marginBottom: "25px",
    color: "#DDD6FE",
  },
  clauseGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "20px",
  },
  clauseCard: {
    padding: "24px",
    borderRadius: "18px",
    background: "#020617",
    border: "2px solid",
    lineHeight: "1.6",
  },
  scoreBox: {
    marginTop: "30px",
    padding: "22px",
    borderRadius: "18px",
    background: "linear-gradient(90deg, rgba(124,58,237,0.35), rgba(6,182,212,0.25))",
    fontSize: "24px",
    fontWeight: "bold",
  },
  flowBox: {
    marginTop: "35px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "18px",
  },
  flowItem: {
    position: "relative",
    background: "rgba(15,23,42,0.92)",
    padding: "28px",
    borderRadius: "22px",
    border: "1px solid rgba(255,255,255,0.1)",
    minHeight: "130px",
  },
  flowNumber: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "linear-gradient(90deg, #7C3AED, #06B6D4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    marginBottom: "14px",
  },
  arrow: {
    position: "absolute",
    right: "18px",
    top: "45%",
    fontSize: "28px",
    color: "#38BDF8",
  },
  resultHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "end",
    gap: "30px",
    flexWrap: "wrap",
  },
  tabs: {
    display: "flex",
    gap: "10px",
    background: "rgba(15,23,42,0.9)",
    padding: "10px",
    borderRadius: "18px",
  },
  tab: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "14px",
    background: "transparent",
    color: "#CBD5E1",
    fontWeight: "bold",
    cursor: "pointer",
  },
  activeTab: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "14px",
    background: "linear-gradient(90deg, #7C3AED, #06B6D4)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  chartGrid: {
    marginTop: "35px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
    gap: "26px",
  },
  chartCard: {
    background: "rgba(15,23,42,0.92)",
    padding: "30px",
    borderRadius: "24px",
    border: "1px solid rgba(255,255,255,0.1)",
  },
  conclusion: {
    maxWidth: "1000px",
    background: "linear-gradient(135deg, rgba(34,197,94,0.18), rgba(124,58,237,0.24))",
    padding: "38px",
    borderRadius: "24px",
    fontSize: "22px",
    lineHeight: "1.7",
  },
  footer: {
    padding: "35px 70px",
    color: "#C4B5FD",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
    fontWeight: "bold",
  },
}

export default App