// SignupForm.jsx
import React from "react";

export default function SignupForm() {
  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Create Account</h2>

      <input placeholder="Email" style={styles.input} />
      <input placeholder="Password" type="password" style={styles.input} />
      <input placeholder="Confirm Password" type="password" style={styles.input} />

      <button style={styles.btn}>Signup</button>
    </div>
  );
}

const styles = {
    card: {
      width: "380px",
      padding: "32px",
      background: "#131314",
      borderRadius: "16px",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      color: "white",
      boxShadow: "0px 4px 35px rgba(0,0,0,0.5)",
    },
    title: { fontSize: "28px", fontWeight: "600" },
    subtitle: { fontSize: "14px", color: "#A9A9A9" },
    input: {
      padding: "14px",
      borderRadius: "8px",
      background: "#1A1B1D",
      border: "1px solid #2A2A2D",
      color: "white",
    },
    btn: {
      marginTop: "10px",
      padding: "14px",
      borderRadius: "8px",
      background: "#00D1FF",
      color: "black",
      border: "none",
      fontWeight: "bold",
      cursor: "pointer",
    },
  };
