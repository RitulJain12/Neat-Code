import React, { useState } from "react";
import { motion } from "framer-motion";

const styles = {
  container: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    padding: "12px",
    overflow: "hidden",
  },
  errorContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    padding: "20px",
  },
  errorIcon: {
    width: "40px",
    height: "40px",
    color: "#ef4444",
    marginBottom: "12px",
  },
  errorTitle: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#ef4444",
    marginBottom: "8px",
    textAlign: "center",
  },
  warningIcon: {
    width: "40px",
    height: "40px",
    color: "#f59e0b",
    marginBottom: "12px",
  },
  warningTitle: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#f59e0b",
    textAlign: "center",
  },
  warningSubtitle: {
    color: "#666",
    marginTop: "8px",
    fontSize: "14px",
    textAlign: "center",
  },
  errorBox: {
    padding: "12px",
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    borderRadius: "8px",
    maxWidth: "100%",
    width: "100%",
  },
  errorCode: {
    fontSize: "12px",
    color: "#e5e5e5",
    fontFamily: "'JetBrains Mono', monospace",
    wordBreak: "break-word",
  },
  summary: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: "12px",
    borderBottom: "1px solid #1a1a1a",
    marginBottom: "12px",
    flexWrap: "wrap",
    gap: "8px",
  },
  summaryLeft: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  statusDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
  },
  statusTextAccepted: {
    fontWeight: 600,
    color: "rgb(36,207,166)",
    fontSize: "14px",
  },
  statusTextFailed: {
    fontWeight: 600,
    color: "#ef4444",
    fontSize: "14px",
  },
  runtime: {
    fontSize: "13px",
    color: "#666",
  },
  tabsContainer: {
    display: "flex",
    gap: "8px",
    paddingBottom: "12px",
    borderBottom: "1px solid #1a1a1a",
    marginBottom: "12px",
    overflowX: "auto",
    flexWrap: "nowrap",
  },
  tab: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
    fontSize: "13px",
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.2s ease",
    fontFamily: "'Inter', system-ui, sans-serif",
    whiteSpace: "nowrap",
  },
  tabActive: {
    backgroundColor: "#1f1f1f",
  },
  tabInactive: {
    backgroundColor: "transparent",
  },
  tabPassed: {
    color: "rgb(36,207,166)",
  },
  tabFailed: {
    color: "#ef4444",
  },
  detailsContainer: {
    flex: 1,
    overflowY: "auto",
  },
  detailSection: {
    marginBottom: "12px",
  },
  detailLabel: {
    fontSize: "11px",
    fontWeight: 500,
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    marginBottom: "6px",
  },
  detailValue: {
    padding: "10px",
    backgroundColor: "#050505",
    borderRadius: "8px",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "12px",
    color: "#e5e5e5",
    wordBreak: "break-word",
    overflowWrap: "break-word",
  },
  errorLabel: {
    fontSize: "11px",
    fontWeight: 500,
    color: "#ef4444",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    marginBottom: "6px",
  },
  errorValue: {
    padding: "10px",
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    borderRadius: "8px",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "12px",
    color: "#ef4444",
    wordBreak: "break-word",
    overflowWrap: "break-word",
  },
};

// Media query styles for larger screens
const largeScreenStyles = {
  container: {
    padding: "16px",
  },
  errorContainer: {
    padding: "32px",
  },
  errorIcon: {
    width: "48px",
    height: "48px",
    marginBottom: "16px",
  },
  errorTitle: {
    fontSize: "20px",
  },
  warningIcon: {
    width: "48px",
    height: "48px",
    marginBottom: "16px",
  },
  warningTitle: {
    fontSize: "20px",
  },
  warningSubtitle: {
    fontSize: "16px",
  },
  errorBox: {
    padding: "16px",
    maxWidth: "500px",
  },
  errorCode: {
    fontSize: "14px",
  },
  summary: {
    paddingBottom: "16px",
    marginBottom: "16px",
    gap: "12px",
  },
  summaryLeft: {
    gap: "8px",
  },
  statusDot: {
    width: "12px",
    height: "12px",
  },
  statusTextAccepted: {
    fontSize: "16px",
  },
  statusTextFailed: {
    fontSize: "16px",
  },
  runtime: {
    fontSize: "14px",
  },
  tabsContainer: {
    gap: "16px",
    paddingBottom: "16px",
    marginBottom: "16px",
  },
  tab: {
    gap: "8px",
    padding: "6px 12px",
    fontSize: "14px",
  },
  detailSection: {
    marginBottom: "16px",
  },
  detailLabel: {
    fontSize: "12px",
    marginBottom: "8px",
  },
  detailValue: {
    padding: "12px",
    fontSize: "14px",
  },
  errorLabel: {
    fontSize: "12px",
    marginBottom: "8px",
  },
  errorValue: {
    padding: "12px",
    fontSize: "14px",
  },
};

export function TestResults({ results }) {
  const [activeCase, setActiveCase] = useState(0);
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 768);

  React.useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const responsiveStyles = isLargeScreen ? {
    container: { ...styles.container, ...largeScreenStyles.container },
    errorContainer: { ...styles.errorContainer, ...largeScreenStyles.errorContainer },
    errorIcon: { ...styles.errorIcon, ...largeScreenStyles.errorIcon },
    errorTitle: { ...styles.errorTitle, ...largeScreenStyles.errorTitle },
    warningIcon: { ...styles.warningIcon, ...largeScreenStyles.warningIcon },
    warningTitle: { ...styles.warningTitle, ...largeScreenStyles.warningTitle },
    warningSubtitle: { ...styles.warningSubtitle, ...largeScreenStyles.warningSubtitle },
    errorBox: { ...styles.errorBox, ...largeScreenStyles.errorBox },
    errorCode: { ...styles.errorCode, ...largeScreenStyles.errorCode },
    summary: { ...styles.summary, ...largeScreenStyles.summary },
    summaryLeft: { ...styles.summaryLeft, ...largeScreenStyles.summaryLeft },
    statusDot: { ...styles.statusDot, ...largeScreenStyles.statusDot },
    statusTextAccepted: { ...styles.statusTextAccepted, ...largeScreenStyles.statusTextAccepted },
    statusTextFailed: { ...styles.statusTextFailed, ...largeScreenStyles.statusTextFailed },
    runtime: { ...styles.runtime, ...largeScreenStyles.runtime },
    tabsContainer: { ...styles.tabsContainer, ...largeScreenStyles.tabsContainer },
    tab: { ...styles.tab, ...largeScreenStyles.tab },
    detailSection: { ...styles.detailSection, ...largeScreenStyles.detailSection },
    detailLabel: { ...styles.detailLabel, ...largeScreenStyles.detailLabel },
    detailValue: { ...styles.detailValue, ...largeScreenStyles.detailValue },
    errorLabel: { ...styles.errorLabel, ...largeScreenStyles.errorLabel },
    errorValue: { ...styles.errorValue, ...largeScreenStyles.errorValue },
  } : styles;

  if ("error" in results) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={responsiveStyles.errorContainer}
      >
        <svg style={responsiveStyles.errorIcon} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
        </svg>
        <div style={responsiveStyles.errorTitle}>Compilation Error</div>
        <div style={responsiveStyles.errorBox}>
          <code style={responsiveStyles.errorCode}>{results.error}</code>
        </div>
      </motion.div>
    );
  }

  if (!Array.isArray(results) || results.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={responsiveStyles.errorContainer}
      >
        <svg style={responsiveStyles.warningIcon} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
        </svg>
        <div style={responsiveStyles.warningTitle}>No Results</div>
        <div style={responsiveStyles.warningSubtitle}>Run your code to see results</div>
      </motion.div>
    );
  }

  const allPassed = results.every((r) => r.result === "Accepted");
  const currentResult = results[activeCase];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={responsiveStyles.container}
    >
      {/* Summary */}
      <div style={responsiveStyles.summary}>
        <div style={responsiveStyles.summaryLeft}>
          <div
            style={{
              ...responsiveStyles.statusDot,
              backgroundColor: allPassed ? "rgb(36,207,166)" : "#ef4444",
            }}
          />
          <span style={allPassed ? responsiveStyles.statusTextAccepted : responsiveStyles.statusTextFailed}>
            {allPassed ? "Accepted" : "Wrong Answer"}
          </span>
        </div>
        <span style={responsiveStyles.runtime}>Runtime: 0 ms</span>
      </div>

      {/* Test Case Tabs */}
      <div style={responsiveStyles.tabsContainer}>
        {results.map((result, i) => {
          const isPassed = result.result === "Accepted";
          return (
            <motion.button
              key={i}
              onClick={() => setActiveCase(i)}
              style={{
                ...responsiveStyles.tab,
                ...(activeCase === i ? styles.tabActive : styles.tabInactive),
                ...(isPassed ? styles.tabPassed : styles.tabFailed),
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isPassed ? (
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              ) : (
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                </svg>
              )}
              Case {i + 1}
            </motion.button>
          );
        })}
      </div>

      {/* Test Case Details */}
      <div style={styles.detailsContainer}>
        {currentResult && (
          <>
            <div style={responsiveStyles.detailSection}>
              <div style={responsiveStyles.detailLabel}>Input</div>
              <div style={responsiveStyles.detailValue}>{currentResult.input}</div>
            </div>

            <div style={responsiveStyles.detailSection}>
              <div style={responsiveStyles.detailLabel}>Expected Output</div>
              <div style={responsiveStyles.detailValue}>{currentResult.expected_output}</div>
            </div>

            <div style={responsiveStyles.detailSection}>
              <div style={responsiveStyles.detailLabel}>Your Output</div>
              <div style={responsiveStyles.detailValue}>
                {currentResult.stdout || "No output"}
              </div>
            </div>

            {currentResult.stderr && (
              <div style={responsiveStyles.detailSection}>
                <div style={responsiveStyles.errorLabel}>Error</div>
                <div style={responsiveStyles.errorValue}>{currentResult.stderr}</div>
              </div>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}