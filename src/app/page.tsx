import Image from "next/image";

export default function Home() {
  return (
    <main style={styles.page}>
      {/* subtle radial glow */}
      <div style={styles.glow} aria-hidden />

      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header}>
          <Image
            src="/blaxel-logo.png"
            alt="Blaxel"
            width={120}
            height={32}
            style={{ objectFit: "contain" }}
            priority
          />
          <a
            href="https://blaxel.ai"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.docsLink}
          >
            blaxel.ai ↗
          </a>
        </header>

        {/* Hero */}
        <section style={styles.hero}>
          <span style={styles.badge}>Template</span>
          <h1 style={styles.title}>App MyApp</h1>
          <p style={styles.subtitle}>
            A Next.js starter running on{" "}
            <span style={styles.accent}>Blaxel</span> — the perpetual sandbox
            platform for AI agents.
          </p>
          <div style={styles.actions}>
            <a
              href="https://docs.blaxel.ai"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.btnPrimary}
            >
              Read the docs
            </a>
            <a
              href="https://blaxel.ai"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.btnSecondary}
            >
              Get started
            </a>
          </div>
        </section>

        {/* Feature cards */}
        <section style={styles.grid}>
          {features.map((f) => (
            <div key={f.title} style={styles.card}>
              <span style={styles.cardIcon}>{f.icon}</span>
              <h3 style={styles.cardTitle}>{f.title}</h3>
              <p style={styles.cardText}>{f.desc}</p>
            </div>
          ))}
        </section>

        {/* Footer */}
        <footer style={styles.footer}>
          <p style={styles.footerText}>
            Powered by{" "}
            <a
              href="https://blaxel.ai"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.footerLink}
            >
              Blaxel
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}

const features = [
  {
    icon: "⚡",
    title: "25ms resume",
    desc: "Sandboxes sleep at zero cost and wake in milliseconds — no cold starts.",
  },
  {
    icon: "∞",
    title: "Persistent state",
    desc: "Memory and filesystem survive indefinitely. Context is never lost.",
  },
  {
    icon: "⬡",
    title: "Co-located agents",
    desc: "Run your agent loop next to its sandbox for near-zero network latency.",
  },
];

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  glow: {
    position: "fixed",
    top: "-20%",
    left: "50%",
    transform: "translateX(-50%)",
    width: "800px",
    height: "500px",
    background:
      "radial-gradient(ellipse at center, rgba(91,106,245,0.12) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  container: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "900px",
    padding: "0 24px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "72px",
  },
  header: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "28px 0",
    borderBottom: "1px solid rgba(255,255,255,0.07)",
  },
  docsLink: {
    fontSize: "13px",
    color: "#888",
    textDecoration: "none",
    letterSpacing: "0.02em",
    transition: "color 0.2s",
  },
  hero: {
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "20px",
    paddingTop: "24px",
  },
  badge: {
    display: "inline-block",
    fontSize: "11px",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#5b6af5",
    background: "rgba(91,106,245,0.1)",
    border: "1px solid rgba(91,106,245,0.25)",
    borderRadius: "100px",
    padding: "4px 12px",
  },
  title: {
    fontSize: "clamp(40px, 7vw, 72px)",
    fontWeight: 700,
    letterSpacing: "-0.03em",
    lineHeight: 1.1,
    color: "#f0f0f0",
  },
  subtitle: {
    fontSize: "17px",
    color: "#888",
    maxWidth: "480px",
    lineHeight: 1.7,
  },
  accent: {
    color: "#f0f0f0",
  },
  actions: {
    display: "flex",
    gap: "12px",
    marginTop: "8px",
    flexWrap: "wrap" as const,
    justifyContent: "center",
  },
  btnPrimary: {
    display: "inline-flex",
    alignItems: "center",
    padding: "10px 22px",
    borderRadius: "8px",
    background: "#5b6af5",
    color: "#fff",
    fontWeight: 600,
    fontSize: "14px",
    textDecoration: "none",
    letterSpacing: "0.01em",
  },
  btnSecondary: {
    display: "inline-flex",
    alignItems: "center",
    padding: "10px 22px",
    borderRadius: "8px",
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "#ccc",
    fontWeight: 500,
    fontSize: "14px",
    textDecoration: "none",
    letterSpacing: "0.01em",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "16px",
    width: "100%",
  },
  card: {
    background: "#111111",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "12px",
    padding: "28px 24px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  cardIcon: {
    fontSize: "22px",
  },
  cardTitle: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#f0f0f0",
  },
  cardText: {
    fontSize: "14px",
    color: "#777",
    lineHeight: 1.65,
  },
  footer: {
    paddingBottom: "48px",
    width: "100%",
    textAlign: "center",
    borderTop: "1px solid rgba(255,255,255,0.06)",
    paddingTop: "28px",
  },
  footerText: {
    fontSize: "13px",
    color: "#555",
  },
  footerLink: {
    color: "#666",
    textDecoration: "none",
  },
};
