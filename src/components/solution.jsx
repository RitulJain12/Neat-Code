import React from "react";
import { motion } from "framer-motion";

const styles = {
  container: {
    padding: "16px",
    overflowY: "auto",
    height: "100%",
  },
  title: {
    fontSize: "18px",
    fontWeight: 600,
    color: "rgb(36,207,166)",
    margin: 0,
    marginBottom: "20px",
  },
  solutionCard: {
    marginBottom: "20px",
  },
  solutionHeader: {
    backgroundColor: "rgba(36, 207, 166, 0.1)",
    border: "1px solid rgba(36, 207, 166, 0.2)",
    borderBottom: "none",
    borderRadius: "8px 8px 0 0",
    padding: "8px 12px",
  },
  solutionLanguage: {
    fontWeight: 600,
    fontSize: "13px",
    color: "rgb(36,207,166)",
  },
  codeBlock: {
    backgroundColor: "#050505",
    borderRadius: "0 0 8px 8px",
    padding: "12px",
    overflowX: "auto",
    fontSize: "12px",
    fontFamily: "'JetBrains Mono', monospace",
    color: "#d4d4d4",
    border: "1px solid #1a1a1a",
    borderTop: "none",
    margin: 0,
    lineHeight: 1.6,
  },
};

// Media query styles for larger screens
const largeScreenStyles = {
  container: {
    padding: "24px",
  },
  title: {
    fontSize: "20px",
    marginBottom: "24px",
  },
  solutionCard: {
    marginBottom: "24px",
  },
  solutionHeader: {
    padding: "8px 16px",
  },
  solutionLanguage: {
    fontSize: "14px",
  },
  codeBlock: {
    padding: "16px",
    fontSize: "13px",
  },
};

export function SolutionsPanel({ solutions }) {
  const [isLargeScreen, setIsLargeScreen] = React.useState(window.innerWidth >= 768);

  React.useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const responsiveStyles = isLargeScreen ? {
    container: { ...styles.container, ...largeScreenStyles.container },
    title: { ...styles.title, ...largeScreenStyles.title },
    solutionCard: { ...styles.solutionCard, ...largeScreenStyles.solutionCard },
    solutionHeader: { ...styles.solutionHeader, ...largeScreenStyles.solutionHeader },
    solutionLanguage: { ...styles.solutionLanguage, ...largeScreenStyles.solutionLanguage },
    codeBlock: { ...styles.codeBlock, ...largeScreenStyles.codeBlock },
  } : styles;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      style={responsiveStyles.container}
    >
      <h2 style={responsiveStyles.title}>Reference Solutions</h2>

      {solutions.map((sol, i) => (
        <div key={i} style={responsiveStyles.solutionCard}>
          <div style={responsiveStyles.solutionHeader}>
            <span style={responsiveStyles.solutionLanguage}>{sol.language}</span>
          </div>
          <pre style={responsiveStyles.codeBlock}>{sol.Fullcode}</pre>
        </div>
      ))}
    </motion.div>
  );
}