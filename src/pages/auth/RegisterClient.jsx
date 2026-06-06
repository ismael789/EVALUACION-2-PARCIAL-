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
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
);

const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 11.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.27-.83a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

export default function RegisterClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [agreedTerms, setAgreedTerms] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "El nombre es requerido";
    if (!formData.email.trim()) newErrors.email = "El correo es requerido";
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Correo inválido";
    }
    if (!formData.password.trim()) newErrors.password = "La contraseña es requerida";
    if (formData.password.length < 6) newErrors.password = "Mínimo 6 caracteres";
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }
    if (!agreedTerms) newErrors.terms = "Debes aceptar los términos";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    });
    navigate("/client/dashboard");
  };

  return (
    <div style={styles.page}>
      <div style={styles.blobPurple} />
      <div style={styles.blobIndigo} />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <img src={logo} alt="Librería Digital" style={styles.logoImg} />
          <h2 style={styles.title}>Crear Cuenta</h2>
          <p style={styles.subtitle}>Únete a nuestra librería digital</p>
        </div>

        {/* Form Card */}
        <div style={styles.card}>
          <form onSubmit={handleSubmit} style={styles.form}>

            {/* Name */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <span style={styles.labelIconWrap}><UserIcon /></span>
                Nombre Completo
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Juan García López"
                style={{ ...styles.input, ...(errors.name ? styles.inputError : {}) }}
              />
              {errors.name && <p style={styles.errorText}>{errors.name}</p>}
            </div>

            {/* Email */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <span style={styles.labelIconWrap}><MailIcon /></span>
                Correo Electrónico
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@correo.com"
                style={{ ...styles.input, ...(errors.email ? styles.inputError : {}) }}
              />
              {errors.email && <p style={styles.errorText}>{errors.email}</p>}
            </div>

            {/* Phone */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <span style={styles.labelIconWrap}><PhoneIcon /></span>
                Teléfono <span style={styles.optional}>(Opcional)</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+52 123 456 7890"
                style={styles.input}
              />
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
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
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

            {/* Confirm Password */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                <span style={styles.labelIconWrap}><LockIcon /></span>
                Confirmar Contraseña
              </label>
              <div style={styles.passwordWrap}>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  style={{
                    ...styles.input,
                    paddingRight: "48px",
                    ...(errors.confirmPassword ? styles.inputError : {}),
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeBtn}
                  title={showConfirmPassword ? "Ocultar contraseña" : "Ver contraseña"}
                >
                  {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p style={styles.errorText}>{errors.confirmPassword}</p>
              )}
            </div>

            {/* Terms */}
            <div style={styles.termsRow}>
              <input
                type="checkbox"
                id="terms"
                checked={agreedTerms}
                onChange={(e) => {
                  setAgreedTerms(e.target.checked);
                  if (errors.terms) setErrors({ ...errors, terms: "" });
                }}
                style={styles.checkbox}
              />
              <label htmlFor="terms" style={styles.termsLabel}>
                Acepto los{" "}
                <span style={styles.termsLink}>términos y condiciones</span> y la{" "}
                <span style={styles.termsLink}>política de privacidad</span>
              </label>
            </div>
            {errors.terms && <p style={styles.errorText}>{errors.terms}</p>}

            {/* Submit */}
            <button type="submit" style={styles.submitBtn}>
              Crear Cuenta
            </button>
          </form>
        </div>

        {/* Login link */}
        <div style={styles.linkBox}>
          <p style={styles.linkText}>
            ¿Ya tienes cuenta?{" "}
            <Link to="/auth/client/login" style={styles.link}>
              Inicia sesión aquí
            </Link>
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
  blobPurple: {
    position: "absolute",
    width: "420px",
    height: "420px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)",
    top: "-120px",
    right: "-120px",
    pointerEvents: "none",
  },
  blobIndigo: {
    position: "absolute",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(79,70,229,0.15) 0%, transparent 70%)",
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
    filter: "drop-shadow(0 6px 24px rgba(79,70,229,0.5))",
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
    gap: "18px",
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
  optional: {
    fontWeight: 400,
    textTransform: "none",
    fontSize: "11px",
    color: "rgba(255,255,255,0.35)",
    letterSpacing: "0px",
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
  termsRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
  },
  checkbox: {
    width: "16px",
    height: "16px",
    marginTop: "2px",
    cursor: "pointer",
    accentColor: "#7c3aed",
    flexShrink: 0,
  },
  termsLabel: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.55)",
    lineHeight: 1.5,
    cursor: "pointer",
  },
  termsLink: {
    color: "#a78bfa",
    fontWeight: 600,
  },
  submitBtn: {
    width: "100%",
    padding: "14px 24px",
    background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    color: "#fff",
    fontWeight: 700,
    fontSize: "15px",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    marginTop: "4px",
    boxShadow: "0 4px 20px rgba(79,70,229,0.45)",
    transition: "opacity 0.2s, transform 0.2s",
    letterSpacing: "0.3px",
  },
  linkBox: {
    textAlign: "center",
  },
  linkText: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.5)",
    margin: 0,
  },
  link: {
    color: "#a78bfa",
    textDecoration: "none",
    fontWeight: 600,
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
