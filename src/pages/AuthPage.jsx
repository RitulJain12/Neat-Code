import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AuthPage({ onClose }) {
  const [isLogin, setIsLogin] = React.useState(true);
  const [formData, setFormData] = React.useState({
    firstname: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = React.useState({});
  const [loading, setLoading] = React.useState(false);
  const [apiError, setApiError] = React.useState("");
  const [success, setSuccess] = React.useState("");
  const navigate = useNavigate();

  // Validation Function
  const validateForm = () => {
    const newErrors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // First name validation (only for signup)
    if (!isLogin && !formData.firstname) {
      newErrors.firstname = "First name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    setApiError("");
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) return;

    setLoading(true);
    setApiError("");
    setSuccess("");

    try {
      const endpoint = isLogin
        ? "http://localhost:2130/user/login" // Dummy login endpoint
        : "http://localhost:2130/user/register"; // Dummy signup endpoint

      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : {
            firstname: formData.firstname,
            email: formData.email,
            password: formData.password,
          };

      const response = await axios.post(endpoint, payload,{withCredentials:true});
      setSuccess(
        isLogin ? "Login successful! 🎉" : "Account created successfully! 🎉"
      );

      console.log(response);
      localStorage.setItem("neat_user", JSON.stringify({
        name: formData.firstname || "User",
        email: formData.email,
       ProblemSolved: response.data.user.ProblemSolved
      }));
  //  console.log(neat_user);
      
     // console.log("stored:", localStorage.getItem("neat_user")); // ADD THIS
       (response.data.user.role=="admin")? navigate('/admin'):navigate("/home")
    //  window.location.href = "/home";
      // Reset form after 2 seconds
      setTimeout(() => {
        setFormData({ firstname: "", email: "", password: "" });
        setSuccess("");
        if (onClose) onClose();
      }, 2000);
    } catch (error) {
      console.error("Error:", error);
      setApiError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Reset form when switching tabs
  const handleTabSwitch = (loginTab) => {
    setIsLogin(loginTab);
    setFormData({ firstname: "", email: "", password: "" });
    setErrors({});
    setApiError("");
    setSuccess("");
  };

  return (
    <div style={styles.wrapper}>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        input:focus {
          outline: none;
        }
        
        @media (max-width: 768px) {
          .auth-box {
            width: 90% !important;
            padding: 30px 20px !important;
          }
        }
      `}</style>

      {/* GREEN BLUR BACKGROUND */}
      <div style={styles.greenBlur1} />
      <div style={styles.greenBlur2} />

      {/* BACK BUTTON */}
      <motion.button
        style={styles.backBtn}
        whileHover={{ scale: 1.05, backgroundColor: "rgba(36,207,166,0.1)" }}
        whileTap={{ scale: 0.95 }}
        onClick={onClose || (() => window.history.back())}
      >
        ← Back
      </motion.button>

      {/* AUTH BOX */}
      <motion.div
        style={styles.authBox}
        className="auth-box"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* LOGO */}
        <div style={styles.logo}>NeatCode</div>

        {/* TABS */}
        <div style={styles.tabs}>
          <motion.button
            style={{
              ...styles.tab,
              ...(isLogin ? styles.tabActive : {}),
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleTabSwitch(true)}
          >
            Login
          </motion.button>
          <motion.button
            style={{
              ...styles.tab,
              ...(!isLogin ? styles.tabActive : {}),
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleTabSwitch(false)}
          >
            Sign Up
          </motion.button>
        </div>

        {/* SUCCESS MESSAGE */}
        {success && (
          <motion.div
            style={styles.successMessage}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {success}
          </motion.div>
        )}

        {/* API ERROR MESSAGE */}
        {apiError && (
          <motion.div
            style={styles.errorMessage}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {apiError}
          </motion.div>
        )}

        {/* FORM */}
        <AnimatePresence mode="wait">
          {isLogin ? (
            <motion.form
              key="login"
              style={styles.form}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
            >
              <InputField
                label="Email"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
              <InputField
                label="Password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
              />

              <div style={styles.forgotPassword}>
                <a style={styles.link}>Forgot Password?</a>
              </div>

              <motion.button
                type="submit"
                style={{
                  ...styles.submitBtn,
                  ...(loading ? styles.submitBtnDisabled : {}),
                }}
                whileHover={!loading ? { scale: 1.02, boxShadow: "0px 0px 25px rgba(36,207,166,0.5)" } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
                disabled={loading}
              >
                {loading ? "Loading..." : "Login"}
              </motion.button>
            </motion.form>
          ) : (
            <motion.form
              key="signup"
              style={styles.form}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
            >
              <InputField
                label="First Name"
                name="firstname"
                type="text"
                placeholder="John"
                value={formData.firstname}
                onChange={handleChange}
                error={errors.firstname}
              />
              <InputField
                label="Email"
                name="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
              <InputField
                label="Password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
              />

              <motion.button
                type="submit"
                style={{
                  ...styles.submitBtn,
                  ...(loading ? styles.submitBtnDisabled : {}),
                }}
                whileHover={!loading ? { scale: 1.02, boxShadow: "0px 0px 25px rgba(36,207,166,0.5)" } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
                disabled={loading}
              >
                {loading ? "Loading..." : "Sign Up"}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* DIVIDER */}
        <div style={styles.divider}>
          <span style={styles.dividerLine}></span>
          <span style={styles.dividerText}>or continue with</span>
          <span style={styles.dividerLine}></span>
        </div>

        {/* SOCIAL BUTTONS */}
        <div style={styles.socialButtons}>
          <SocialButton icon="G" label="Google" />
          <SocialButton icon="f" label="Facebook" />
        </div>
      </motion.div>
    </div>
  );
}

// Input Field Component
function InputField({ label, name, type, placeholder, value, onChange, error }) {
  const [focused, setFocused] = React.useState(false);

  return (
    <div style={styles.inputGroup}>
      <label style={styles.label}>{label}</label>
      <motion.input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          ...styles.input,
          ...(focused ? styles.inputFocused : {}),
          ...(error ? styles.inputError : {}),
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        whileFocus={{ scale: 1.01 }}
      />
      {error && (
        <motion.span
          style={styles.errorText}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.span>
      )}
    </div>
  );
}

// Social Button Component
function SocialButton({ icon, label }) {
  return (
    <motion.button
      type="button"
      style={styles.socialBtn}
      whileHover={{
        scale: 1.02,
        backgroundColor: "rgba(36,207,166,0.05)",
        border: "1px solid rgba(36,207,166,0.3)",
      }}
      whileTap={{ scale: 0.98 }}
    >
      <span style={styles.socialIcon}>{icon}</span>
      {label}
    </motion.button>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "#0D0D0D",
    color: "white",
    fontFamily: "Inter, sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    padding: "20px",
  },

  greenBlur1: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "rgba(36,207,166,0.12)",
    filter: "blur(180px)",
    top: "20%",
    left: "20%",
    animation: "float 8s ease-in-out infinite",
    pointerEvents: "none",
  },

  greenBlur2: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "rgba(36,207,166,0.08)",
    filter: "blur(150px)",
    bottom: "20%",
    right: "20%",
    animation: "float 10s ease-in-out infinite",
    pointerEvents: "none",
  },

  backBtn: {
    position: "absolute",
    top: "30px",
    left: "30px",
    padding: "10px 20px",
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "50px",
    color: "white",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: 500,
    transition: "all 0.3s ease",
    zIndex: 10,
  },

  authBox: {
    width: "450px",
    maxWidth: "100%",
    background: "rgba(13,13,13,0.8)",
    backdropFilter: "blur(20px)",
    borderRadius: "24px",
    padding: "40px",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0px 0px 60px rgba(0,0,0,0.5)",
    position: "relative",
    zIndex: 1,
  },

  logo: {
    fontSize: "36px",
    fontWeight: 700,
    textAlign: "center",
    marginBottom: "40px",
    color: "rgb(36,207,166)",
  },

  tabs: {
    display: "flex",
    gap: "10px",
    marginBottom: "30px",
    background: "rgba(255,255,255,0.03)",
    padding: "6px",
    borderRadius: "50px",
  },

  tab: {
    flex: 1,
    padding: "12px",
    background: "transparent",
    border: "none",
    borderRadius: "50px",
    color: "#999",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: 500,
    transition: "all 0.3s ease",
  },

  tabActive: {
    background: "rgb(36,207,166)",
    color: "#0D0D0D",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    fontSize: "14px",
    fontWeight: 500,
    color: "#ccc",
  },

  input: {
    padding: "14px 18px",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "12px",
    color: "white",
    fontSize: "15px",
    transition: "all 0.3s ease",
  },

  inputFocused: {
    border: "1px solid rgba(36,207,166,0.5)",
    background: "rgba(255,255,255,0.05)",
  },

  inputError: {
    border: "1px solid rgba(255,59,48,0.5)",
  },

  errorText: {
    fontSize: "13px",
    color: "#ff3b30",
    marginTop: "-4px",
  },

  successMessage: {
    padding: "12px",
    background: "rgba(52,199,89,0.1)",
    border: "1px solid rgba(52,199,89,0.3)",
    borderRadius: "12px",
    color: "#34c759",
    fontSize: "14px",
    textAlign: "center",
    marginBottom: "20px",
  },

  errorMessage: {
    padding: "12px",
    background: "rgba(255,59,48,0.1)",
    border: "1px solid rgba(255,59,48,0.3)",
    borderRadius: "12px",
    color: "#ff3b30",
    fontSize: "14px",
    textAlign: "center",
    marginBottom: "20px",
  },

  forgotPassword: {
    textAlign: "right",
    marginTop: "-10px",
  },

  link: {
    color: "rgb(36,207,166)",
    fontSize: "14px",
    cursor: "pointer",
    textDecoration: "none",
  },

  submitBtn: {
    padding: "14px",
    background: "rgb(36,207,166)",
    border: "none",
    borderRadius: "12px",
    color: "#0D0D0D",
    fontSize: "16px",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: "10px",
    transition: "all 0.3s ease",
  },

  submitBtnDisabled: {
    opacity: 0.6,
    cursor: "not-allowed",
  },

  divider: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    margin: "30px 0",
  },

  dividerLine: {
    flex: 1,
    height: "1px",
    background: "rgba(255,255,255,0.08)",
  },

  dividerText: {
    fontSize: "13px",
    color: "#666",
  },

  socialButtons: {
    display: "flex",
    gap: "12px",
  },

  socialBtn: {
    flex: 1,
    padding: "12px",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "12px",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    transition: "all 0.3s ease",
  },

  socialIcon: {
    fontSize: "18px",
    fontWeight: 700,
  },
};