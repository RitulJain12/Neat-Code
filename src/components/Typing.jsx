import React from "react";
import { motion } from "framer-motion";

export default function TypingCode() {
  const [displayText, setDisplayText] = React.useState("");
  const fullText = `NeatCode is a clean, modern,
and efficient coding practice platform designed for developers.

Clean interface.

Beginner-friendly.

Pattern-based learning.

Fast debugging.

Real interview experience.`;

  React.useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        setTimeout(() => {
          index = 0;
          setDisplayText("");
        }, 2000);
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      style={styles.container}
      whileHover={{ 
        boxShadow: "0px 0px 50px rgba(36,207,166,0.15)",
        border: "1px solid rgba(36,207,166,0.2)"
      }}
      transition={{ duration: 0.3 }}
    >
      <div style={styles.header}>
        <div style={styles.circles}>
          <span style={{ ...styles.dot, background: "#ff5f56" }} />
          <span style={{ ...styles.dot, background: "#ffbd2e" }} />
          <span style={{ ...styles.dot, background: "#27c93f" }} />
        </div>
        <span style={styles.filename}>NeatCode.txt</span>
      </div>

      <div style={styles.codeArea}>
        {displayText}
        <span style={styles.cursor}>|</span>
      </div>
    </motion.div>
  );
}

const styles = {
  container: {
    width: "100%",
    maxWidth: "500px",
    background: "#0D0D0D",
    borderRadius: "20px",
    padding: "20px",
    border: "1px solid rgba(255,255,255,0.07)",
    boxShadow: "0px 0px 40px rgba(0,0,0,0.4)",
    color: "rgb(36,207,166)",
    fontFamily: "monospace",
    minHeight: "300px",
  },
  header: {
    display: "flex",
    gap: "12px",
    marginBottom: "16px",
    alignItems: "center",
  },
  circles: { display: "flex", gap: "6px" },
  dot: {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    display: "inline-block",
  },
  filename: {
    color: "white",
    fontSize: "14px",
    fontWeight: 500,
  },
  codeArea: {
    whiteSpace: "pre-line",
    fontSize: "1.1rem",
    lineHeight: "1.6rem",
  },
  cursor: {
    animation: "blink 1s infinite",
    marginLeft: "2px",
  },
};