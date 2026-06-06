import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/logo.png";

// SVG Icons
const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);



const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

export default function LoginAdmin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = "El correo es requerido";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Correo inválido";
    }
    if (!password.trim()) newErrors.password = "La contraseña es requerida";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    login({ role: "admin", name: email.split("@")[0], email });
    navigate("/admin/dashboard");
  };

  return (
    <div style={styles.page}>
      <div style={styles.blobOrange} />
      <div style={styles.blobRed} />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <img src={logo} alt="Librería Digital" style={styles.logoImg} />
          <h2 style={styles.title}>Administrador</h2>
          <p style={styles.subtitle}>Panel de gestión · Acceso restringido</p>
        </div>

        {/* Form Card */}
        <div style={styles.card}>
          <form onSubmit={handleSubmit} style={styles.form}>

            {/* Email */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <span style={styles.labelIconWrap}><MailIcon /></span>
                Correo Electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: "" });
                }}
                placeholder="admin@libreria.com"
                style={{ ...styles.input, ...(errors.email ? styles.inputError : {}) }}
              />
              {errors.email && <p style={styles.errorText}>{errors.email}</p>}
            </div>

            {/* Password */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <span style={styles.labelIconWrap}><LockIcon /></span>
                Contraseña
              </label>
              <div style={styles.passwordWrap}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: "" });
                  }}
                  placeholder="••••••••"
                  style={{
                    ...styles.input,
                    paddingRight: "48px",
                    ...(errors.password ? styles.inputError : {}),
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                  title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {errors.password && <p style={styles.errorText}>{errors.password}</p>}
            </div>

            {/* Submit */}
            <button type="submit" style={styles.submitBtn}>
              Ingresar como Administrador
            </button>
          </form>
        </div>

        {/* Warning box */}
        <div style={styles.warningBox}>
          <p style={styles.warningText}>
            <strong>Importante:</strong> Solo administradores autorizados pueden acceder. Los administradores no pueden registrarse desde esta interfaz.
          </p>
        </div>

        {/* Back link */}
        <div style={styles.backLinkWrap}>
          <Link to="/auth" style={styles.backLink}>
            ← Volver a la selección de acceso
          </Link>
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
    padding: "24px 16px",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  blobOrange: {
    position: "absolute",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)",
    top: "-100px",
    right: "-100px",
    pointerEvents: "none",
  },
  blobRed: {
    position: "absolute",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(220,38,38,0.12) 0%, transparent 70%)",
    bottom: "-80px",
    left: "-80px",
    pointerEvents: "none",
  },
  container: {
    width: "100%",
    maxWidth: "440px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    position: "relative",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
  },
  logoImg: {
    width: "88px",
    height: "88px",
    objectFit: "contain",
    margin: "0 auto 16px",
    display: "block",
    filter: "drop-shadow(0 6px 24px rgba(245,158,11,0.4))",
  },
  title: {
    fontSize: "32px",
    fontWeight: 800,
    color: "#fff",
    margin: "0 0 6px",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.5)",
    margin: 0,
  },
  card: {
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(16px)",
    borderRadius: "24px",
    border: "1px solid rgba(255,255,255,0.12)",
    padding: "32px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "12px",
    fontWeight: 600,
    color: "rgba(255,255,255,0.7)",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
  },
  labelIconWrap: {
    color: "rgba(255,255,255,0.5)",
    display: "flex",
    alignItems: "center",
  },
  input: {
    width: "100%",
    padding: "13px 16px",
    borderRadius: "12px",
    border: "1.5px solid rgba(255,255,255,0.12)",
    background: "rgba(255,255,255,0.07)",
    color: "#fff",
    fontSize: "15px",
    outline: "none",
    transition: "border-color 0.2s, background 0.2s",
    boxSizing: "border-box",
  },
  inputError: {
    border: "1.5px solid #f87171",
    background: "rgba(248,113,113,0.08)",
  },
  passwordWrap: {
    position: "relative",
  },
  eyeBtn: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "rgba(255,255,255,0.45)",
    transition: "color 0.2s",
  },
  errorText: {
    color: "#f87171",
    fontSize: "12px",
    margin: 0,
  },
  submitBtn: {
    width: "100%",
    padding: "14px 24px",
    background: "linear-gradient(135deg, #f59e0b 0%, #dc2626 100%)",
    color: "#fff",
    fontWeight: 700,
    fontSize: "15px",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    marginTop: "4px",
    boxShadow: "0 4px 20px rgba(245,158,11,0.35)",
    transition: "opacity 0.2s, transform 0.2s",
    letterSpacing: "0.3px",
  },
  warningBox: {
    background: "rgba(245,158,11,0.08)",
    border: "1px solid rgba(245,158,11,0.25)",
    borderRadius: "14px",
    padding: "14px 18px",
  },
  warningText: {
    fontSize: "13px",
    color: "rgba(255,210,100,0.85)",
    margin: 0,
    lineHeight: 1.6,
  },
  backLinkWrap: {
    textAlign: "center",
  },
  backLink: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.4)",
    textDecoration: "none",
  },
};
