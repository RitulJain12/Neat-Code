import React from "react";
import { motion } from "framer-motion";

const styles = {
  container: {
    padding: "16px",
    overflowY: "auto",
    height: "100%",
  },
  title: {
    fontSize: "20px",
    fontWeight: 700,
    color: "#e5e5e5",
    marginBottom: "16px",
    margin: 0,
  },
  metaInfo: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "20px",
  },
  difficultyEasy: {
    fontWeight: 600,
    fontSize: "13px",
    color: "rgb(36,207,166)",
  },
  difficultyMedium: {
    fontWeight: 600,
    fontSize: "13px",
    color: "#f59e0b",
  },
  difficultyHard: {
    fontWeight: 600,
    fontSize: "13px",
    color: "#ef4444",
  },
  tag: {
    padding: "4px 10px",
    fontSize: "11px",
    fontWeight: 500,
    borderRadius: "12px",
    backgroundColor: "rgba(36, 207, 166, 0.1)",
    color: "rgb(36,207,166)",
    border: "1px solid rgba(36, 207, 166, 0.2)",
  },
  description: {
    fontSize: "14px",
    lineHeight: 1.7,
    color: "#d4d4d4",
    marginBottom: "24px",
    whiteSpace: "pre-line",
    fontFamily: "'JetBrains Mono', monospace",
  },
  sectionTitle: {
    fontSize: "16px",
    fontWeight: 600,
    color: "rgb(36,207,166)",
    marginBottom: "12px",
    margin: 0,
  },
  exampleCard: {
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    border: "1px solid #1a1a1a",
    borderRadius: "12px",
    padding: "12px",
    marginBottom: "12px",
  },
  exampleLabel: {
    fontWeight: 600,
    fontSize: "13px",
    color: "rgb(36,207,166)",
    marginBottom: "8px",
  },
  exampleContent: {
    fontSize: "13px",
    lineHeight: 1.8,
    fontFamily: "'JetBrains Mono', monospace",
  },
  exampleRow: {
    color: "#b4b4b4",
    wordBreak: "break-word",
  },
  exampleStrong: {
    color: "#e5e5e5",
  },
  complexityCard: {
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    border: "1px solid #1a1a1a",
    borderRadius: "12px",
    padding: "12px",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "13px",
    lineHeight: 1.8,
  },
  complexityValue: {
    color: "rgb(36,207,166)",
    fontWeight: 600,
  },
};

// Media query styles for larger screens
const largeScreenStyles = {
  container: {
    padding: "24px",
  },
  title: {
    fontSize: "24px",
  },
  metaInfo: {
    gap: "12px",
    marginBottom: "24px",
  },
  difficultyEasy: {
    fontSize: "14px",
  },
  difficultyMedium: {
    fontSize: "14px",
  },
  difficultyHard: {
    fontSize: "14px",
  },
  tag: {
    padding: "4px 12px",
    fontSize: "12px",
  },
  description: {
    fontSize: "15px",
    marginBottom: "32px",
  },
  sectionTitle: {
    fontSize: "18px",
    marginBottom: "16px",
  },
  exampleCard: {
    padding: "16px",
  },
  exampleLabel: {
    fontSize: "14px",
  },
  exampleContent: {
    fontSize: "14px",
  },
  complexityCard: {
    padding: "16px",
    fontSize: "14px",
  },
};

export function ProblemDescription({
  title,
  difficulty,
  tags,
  description,
  testCases,
  complexity,
}) {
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
    metaInfo: { ...styles.metaInfo, ...largeScreenStyles.metaInfo },
    difficultyEasy: { ...styles.difficultyEasy, ...largeScreenStyles.difficultyEasy },
    difficultyMedium: { ...styles.difficultyMedium, ...largeScreenStyles.difficultyMedium },
    difficultyHard: { ...styles.difficultyHard, ...largeScreenStyles.difficultyHard },
    tag: { ...styles.tag, ...largeScreenStyles.tag },
    description: { ...styles.description, ...largeScreenStyles.description },
    sectionTitle: { ...styles.sectionTitle, ...largeScreenStyles.sectionTitle },
    exampleCard: { ...styles.exampleCard, ...largeScreenStyles.exampleCard },
    exampleLabel: { ...styles.exampleLabel, ...largeScreenStyles.exampleLabel },
    exampleContent: { ...styles.exampleContent, ...largeScreenStyles.exampleContent },
    complexityCard: { ...styles.complexityCard, ...largeScreenStyles.complexityCard },
  } : styles;

  const getDifficultyStyle = (diff) => {
    switch (diff) {
      case "Easy":
        return responsiveStyles.difficultyEasy;
      case "Medium":
        return responsiveStyles.difficultyMedium;
      case "Hard":
        return responsiveStyles.difficultyHard;
      default:
        return { color: "#666" };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      style={responsiveStyles.container}
    >
      <h1 style={responsiveStyles.title}>{title}</h1>

      <div style={responsiveStyles.metaInfo}>
        <span style={getDifficultyStyle(difficulty)}>{difficulty}</span>
        {tags.map((tag, i) => (
          <span key={i} style={responsiveStyles.tag}>
            {tag}
          </span>
        ))}
      </div>

      <div style={responsiveStyles.description}>{description}</div>

      <div style={{ marginBottom: isLargeScreen ? "32px" : "24px" }}>
        <h3 style={responsiveStyles.sectionTitle}>Examples:</h3>
        {testCases.map((tc, i) => (
          <div key={i} style={responsiveStyles.exampleCard}>
            <div style={responsiveStyles.exampleLabel}>Example {i + 1}:</div>
            <div style={responsiveStyles.exampleContent}>
              <div style={styles.exampleRow}>
                <strong style={styles.exampleStrong}>Input:</strong> {tc.input}
              </div>
              <div style={styles.exampleRow}>
                <strong style={styles.exampleStrong}>Output:</strong> {tc.output}
              </div>
              {tc.explanation && (
                <div style={styles.exampleRow}>
                  <strong style={styles.exampleStrong}>Explanation:</strong>{" "}
                  {tc.explanation}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 style={responsiveStyles.sectionTitle}>Complexity:</h3>
        <div style={responsiveStyles.complexityCard}>
          <div style={styles.exampleRow}>
            Time Complexity:{" "}
            <strong style={styles.complexityValue}>{complexity.time}</strong>
          </div>
          <div style={styles.exampleRow}>
            Space Complexity:{" "}
            <strong style={styles.complexityValue}>{complexity.space}</strong>
          </div>
        </div>
      </div>
    </motion.div>
  );
}