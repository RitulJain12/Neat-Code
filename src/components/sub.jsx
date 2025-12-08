import React from "react";
import { motion } from "framer-motion";

const styles = {
  container: {
    padding: "16px",
    height: "100%",
    overflowY: "auto",
  },
  card: {
    backgroundColor: "#111",
    border: "1px solid #1a1a1a",
    borderRadius: "12px",
    padding: "20px",
    maxWidth: "600px",
    margin: "0 auto",
  },
  statusAccepted: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontSize: "22px",
    fontWeight: 700,
    color: "rgb(36,207,166)",
    marginBottom: "24px",
    flexWrap: "wrap",
  },
  statusFailed: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontSize: "22px",
    fontWeight: 700,
    color: "#ef4444",
    marginBottom: "24px",
    flexWrap: "wrap",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "12px",
    marginBottom: "20px",
  },
  statCard: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: "8px",
    padding: "12px",
    textAlign: "center",
  },
  statLabel: {
    fontSize: "11px",
    color: "#666",
    marginBottom: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    flexWrap: "wrap",
  },
  statValue: {
    fontSize: "16px",
    fontWeight: 600,
    color: "rgb(36,207,166)",
  },
  strikeWarning: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px",
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    borderRadius: "8px",
    color: "#ef4444",
    fontWeight: 600,
    fontSize: "14px",
    flexWrap: "wrap",
  },
  errorMessage: {
    marginTop: "16px",
    padding: "12px",
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    borderRadius: "8px",
  },
  errorCode: {
    fontSize: "12px",
    color: "#ef4444",
    fontFamily: "'JetBrains Mono', monospace",
    wordBreak: "break-word",
  },
};

// Media query styles for larger screens
const largeScreenStyles = {
  container: {
    padding: "24px",
  },
  card: {
    borderRadius: "16px",
    padding: "32px",
  },
  statusAccepted: {
    gap: "12px",
    fontSize: "28px",
    marginBottom: "32px",
  },
  statusFailed: {
    gap: "12px",
    fontSize: "28px",
    marginBottom: "32px",
  },
  statsGrid: {
    gap: "16px",
    marginBottom: "24px",
  },
  statCard: {
    borderRadius: "12px",
    padding: "16px",
  },
  statLabel: {
    fontSize: "12px",
    marginBottom: "8px",
  },
  statValue: {
    fontSize: "20px",
  },
  strikeWarning: {
    gap: "12px",
    padding: "16px",
    fontSize: "16px",
  },
  errorMessage: {
    padding: "16px",
  },
  errorCode: {
    fontSize: "14px",
  },
};

export function SubmissionResult({ result, strikes }) {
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
    card: { ...styles.card, ...largeScreenStyles.card },
    statusAccepted: { ...styles.statusAccepted, ...largeScreenStyles.statusAccepted },
    statusFailed: { ...styles.statusFailed, ...largeScreenStyles.statusFailed },
    statsGrid: { ...styles.statsGrid, ...largeScreenStyles.statsGrid },
    statCard: { ...styles.statCard, ...largeScreenStyles.statCard },
    statLabel: { ...styles.statLabel, ...largeScreenStyles.statLabel },
    statValue: { ...styles.statValue, ...largeScreenStyles.statValue },
    strikeWarning: { ...styles.strikeWarning, ...largeScreenStyles.strikeWarning },
    errorMessage: { ...styles.errorMessage, ...largeScreenStyles.errorMessage },
    errorCode: { ...styles.errorCode, ...largeScreenStyles.errorCode },
  } : styles;

  const isAccepted = result.status === "Accepted";
  const iconSize = isLargeScreen ? 40 : 32;
  const smallIconSize = isLargeScreen ? 12 : 10;
  const warningIconSize = isLargeScreen ? 20 : 16;

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      style={responsiveStyles.container}
    >
      <div style={responsiveStyles.card}>
        <div style={isAccepted ? responsiveStyles.statusAccepted : responsiveStyles.statusFailed}>
          {isAccepted ? (
            <svg width={iconSize} height={iconSize} fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          ) : (
            <svg width={iconSize} height={iconSize} fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
          )}
          {isAccepted ? "Accepted" : result.status}
        </div>

        <div style={responsiveStyles.statsGrid}>
          <div style={responsiveStyles.statCard}>
            <div style={responsiveStyles.statLabel}>Test Cases</div>
            <div style={responsiveStyles.statValue}>
              {result.testCasesPassed}/{result.totalTestCases}
            </div>
          </div>
          <div style={responsiveStyles.statCard}>
            <div style={responsiveStyles.statLabel}>
              <svg width={smallIconSize} height={smallIconSize} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-7v4h4l-5 7z" />
              </svg>
              Runtime
            </div>
            <div style={responsiveStyles.statValue}>{result.time || 0} ms</div>
          </div>
          <div style={responsiveStyles.statCard}>
            <div style={responsiveStyles.statLabel}>
              <svg width={smallIconSize} height={smallIconSize} fill="currentColor" viewBox="0 0 24 24">
                <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z" />
              </svg>
              Memory
            </div>
            <div style={responsiveStyles.statValue}>
              {result.memory ? (result.memory / 1000).toFixed(1) : 0} MB
            </div>
          </div>
        </div>

        {!isAccepted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={responsiveStyles.strikeWarning}
          >
            <svg width={warningIconSize} height={warningIconSize} fill="currentColor" viewBox="0 0 24 24">
              <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
            </svg>
            <span>Strike Added! ({strikes}/3)</span>
          </motion.div>
        )}

        {result.errorMessage && (
          <div style={responsiveStyles.errorMessage}>
            <code style={responsiveStyles.errorCode}>{result.errorMessage}</code>
          </div>
        )}
      </div>
    </motion.div>
  );
}