import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

const ShoppingBagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

export default function AuthSelection() {
  return (
    <div style={styles.page}>
      <div style={styles.blobLeft} />
      <div style={styles.blobRight} />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <img src={logo} alt="Librería Digital" style={styles.logoImg} />
          <h1 style={styles.title}>Librería Digital</h1>
          <p style={styles.subtitle}>Tu mundo en libros</p>
        </div>

        {/* Question */}
        <p style={styles.question}>¿Cuál es tu tipo de acceso?</p>

        {/* Cards */}
        <div style={styles.cardsRow}>
          {/* Cliente Card */}
          <Link to="/auth/client" style={{ textDecoration: "none", flex: "1 1 300px", maxWidth: "360px" }}>
            <div
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.borderColor = "rgba(124,58,237,0.55)";
                e.currentTarget.style.boxShadow = "0 24px 60px rgba(79,70,229,0.28)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)";
              }}
            >
              <div style={{ ...styles.cardIcon, background: "linear-gradient(135deg, #4f46e5, #7c3aed)", boxShadow: "0 6px 24px rgba(79,70,229,0.45)" }}>
                <ShoppingBagIcon />
              </div>
              <h2 style={styles.cardTitle}>Cliente</h2>
              <p style={styles.cardDesc}>
                Explora libros, realiza compras y gestiona tu cuenta personal.
              </p>
              <div style={{ ...styles.cardCta, color: "#a78bfa" }}>
                <span>Continuar como Cliente</span>
                <ArrowRightIcon />
              </div>
            </div>
          </Link>

          {/* Admin Card */}
          <Link to="/auth/admin" style={{ textDecoration: "none", flex: "1 1 300px", maxWidth: "360px" }}>
            <div
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.borderColor = "rgba(245,158,11,0.55)";
                e.currentTarget.style.boxShadow = "0 24px 60px rgba(220,38,38,0.22)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)";
              }}
            >
              <div style={{ ...styles.cardIcon, background: "linear-gradient(135deg, #f59e0b, #dc2626)", boxShadow: "0 6px 24px rgba(245,158,11,0.4)" }}>
                <ShieldIcon />
              </div>
              <h2 style={styles.cardTitle}>Administrador</h2>
              <p style={styles.cardDesc}>
                Gestiona libros, usuarios, pedidos y configuración del sistema.
              </p>
              <div style={{ ...styles.cardCta, color: "#fbbf24" }}>
                <span>Continuar como Administrador</span>
                <ArrowRightIcon />
              </div>
            </div>
          </Link>
        </div>

        {/* Info box */}
        <div style={styles.infoBox}>
          <span style={styles.infoIconWrap}><InfoIcon /></span>
          <p style={styles.infoText}>
            <strong>Nota:</strong> Los administradores solo pueden acceder mediante login. El registro está disponible únicamente para clientes.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    padding: "40px 16px",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  blobLeft: {
    position: "absolute",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(79,70,229,0.2) 0%, transparent 70%)",
    top: "-150px",
    left: "-150px",
    pointerEvents: "none",
  },
  blobRight: {
    position: "absolute",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(220,38,38,0.15) 0%, transparent 70%)",
    bottom: "-150px",
    right: "-150px",
    pointerEvents: "none",
  },
  container: {
    width: "100%",
    maxWidth: "820px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "32px",
    position: "relative",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
  },
  logoImg: {
    width: "100px",
    height: "100px",
    objectFit: "contain",
    margin: "0 auto 16px",
    display: "block",
    filter: "drop-shadow(0 6px 20px rgba(245,158,11,0.35))",
  },
  title: {
    fontSize: "42px",
    fontWeight: 800,
    color: "#fff",
    margin: "0 0 8px",
    letterSpacing: "-1px",
  },
  subtitle: {
    fontSize: "16px",
    color: "rgba(255,255,255,0.45)",
    margin: 0,
  },
  question: {
    fontSize: "17px",
    fontWeight: 500,
    color: "rgba(255,255,255,0.65)",
    margin: 0,
  },
  cardsRow: {
    display: "flex",
    gap: "24px",
    width: "100%",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    height: "100%",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
    borderRadius: "24px",
    border: "1.5px solid rgba(255,255,255,0.1)",
    padding: "36px 28px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    gap: "12px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
    cursor: "pointer",
  },
  cardIcon: {
    width: "72px",
    height: "72px",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "4px",
  },
  cardTitle: {
    fontSize: "24px",
    fontWeight: 700,
    color: "#fff",
    margin: 0,
  },
  cardDesc: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.5)",
    lineHeight: 1.6,
    margin: 0,
  },
  cardCta: {
    fontSize: "14px",
    fontWeight: 600,
    marginTop: "8px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  infoBox: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    background: "rgba(79,70,229,0.1)",
    border: "1px solid rgba(79,70,229,0.25)",
    borderRadius: "16px",
    padding: "16px 20px",
    maxWidth: "600px",
    width: "100%",
  },
  infoIconWrap: {
    color: "rgba(167,139,250,0.8)",
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
    marginTop: "1px",
  },
  infoText: {
    fontSize: "13px",
    color: "rgba(200,190,255,0.8)",
    margin: 0,
    lineHeight: 1.6,
  },
};
