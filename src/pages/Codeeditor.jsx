import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams,useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { TabButton } from "../components/tabbtn";
import { StrikeIndicator } from "../components/strikecomp";
import { ProblemDescription } from "../components/ProblemDescription";
import { SolutionsPanel } from "../components/solution";
import { SubmissionResult } from "../components/sub";
import { TestResults } from "../components/testresult";

const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#0a0a0a",
    color: "#e5e5e5",
    fontFamily: "'Inter', system-ui, sans-serif",
    overflow: "hidden",
  },
  navbar: {
    backgroundColor: "#0f0f0f",
    borderBottom: "1px solid #1a1a1a",
    padding: "10px 12px",
    flexShrink: 0,
  },
  navContent: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px",
  },
  navLeft: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  logoIcon: {
    width: "20px",
    height: "20px",
    color: "rgb(36,207,166)",
  },
  problemTitle: {
    fontSize: "16px",
    fontWeight: 700,
    color: "#e5e5e5",
    margin: 0,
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
  navRight: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  navActions: {
    display: "flex",
    gap: "8px",
  },
  runBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 12px",
    backgroundColor: "#1f1f1f",
    border: "1px solid #2a2a2a",
    borderRadius: "8px",
    color: "#e5e5e5",
    fontSize: "13px",
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  submitBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 12px",
    backgroundColor: "rgb(36,207,166)",
    border: "none",
    borderRadius: "8px",
    color: "#0a0a0a",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 0 20px rgba(36, 207, 166, 0.3)",
  },
  mainContent: {
    flex: 1,
    display: "flex",
    overflow: "hidden",
    flexDirection: "column",
  },
  leftPanel: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    flex: 1,
  },
  rightPanel: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    flex: 1,
    borderTop: "1px solid #1a1a1a",
  },
  panelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px 12px",
    backgroundColor: "#0d0d0d",
    borderBottom: "1px solid #1a1a1a",
    flexShrink: 0,
    gap: "8px",
    flexWrap: "wrap",
  },
  tabGroup: {
    display: "flex",
    gap: "4px",
    flexWrap: "wrap",
  },
  panelContent: {
    flex: 1,
    overflow: "hidden",
  },
  editorControls: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  languageSelect: {
    padding: "6px 10px",
    backgroundColor: "#1f1f1f",
    border: "1px solid #2a2a2a",
    borderRadius: "6px",
    color: "#e5e5e5",
    fontSize: "12px",
    fontFamily: "'JetBrains Mono', monospace",
    cursor: "pointer",
  },
  resetBtn: {
    padding: "6px",
    backgroundColor: "transparent",
    border: "none",
    borderRadius: "6px",
    color: "#666",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyState: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    color: "#666",
    fontSize: "13px",
    padding: "20px",
    textAlign: "center",
  },
  testResultPanel: {
    height: "100%",
    backgroundColor: "#0d0d0d",
  },
  loadingContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor: "#0a0a0a",
  },
  loadingSpinner: {
    width: "40px",
    height: "40px",
    border: "3px solid #1a1a1a",
    borderTop: "3px solid rgb(36,207,166)",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
};

// Media query styles for larger screens
const largeScreenStyles = {
  navbar: {
    padding: "12px 16px",
  },
  navContent: {
    gap: "16px",
  },
  navLeft: {
    gap: "16px",
  },
  logoIcon: {
    width: "24px",
    height: "24px",
  },
  problemTitle: {
    fontSize: "18px",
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
  navRight: {
    gap: "24px",
  },
  navActions: {
    gap: "12px",
  },
  runBtn: {
    gap: "8px",
    padding: "8px 16px",
    fontSize: "14px",
  },
  submitBtn: {
    gap: "8px",
    padding: "8px 16px",
    fontSize: "14px",
  },
  mainContent: {
    flexDirection: "row",
  },
  leftPanel: {
    width: "50%",
    borderRight: "1px solid #1a1a1a",
    borderTop: "none",
  },
  rightPanel: {
    width: "50%",
    borderTop: "none",
  },
  panelHeader: {
    padding: "8px 16px",
    gap: "12px",
  },
  editorControls: {
    gap: "8px",
  },
  languageSelect: {
    padding: "6px 12px",
    fontSize: "13px",
  },
  resetBtn: {
    padding: "8px",
  },
  emptyState: {
    fontSize: "14px",
  },
};

const languageMap = {
  "C++": "cpp",
  "Python": "python",
  "Java": "java",
};

const languageToMonaco = {
  cpp: "cpp",
  python: "python",
  java: "java",
};

function LoadingSkeleton() {
  return (
    <div style={styles.loadingContainer}>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
      <div style={styles.loadingSpinner}></div>
    </div>
  );
}

function ErrorState() {
  return (
    <div style={styles.loadingContainer}>
      <div style={{ textAlign: "center", color: "#ef4444" }}>
        <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24" style={{ margin: "0 auto 16px" }}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
        </svg>
        <div style={{ fontSize: "18px", fontWeight: 600, marginBottom: "8px" }}>Problem Not Found</div>
        <div style={{ fontSize: "14px", color: "#666" }}>The requested problem could not be loaded.</div>
      </div>
    </div>
  );
}

export default function ProblemEditor() {
  const { _pid } = useParams();
  const problemId = _pid;
  const [problem, setProblem] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [selectedLanguage, setSelectedLanguage] = React.useState("cpp");
  const [code, setCode] = React.useState("");
  const [activeLeftTab, setActiveLeftTab] = React.useState("description");
  const [activeRightTab, setActiveRightTab] = React.useState("code");
  const [runResults, setRunResults] = React.useState(null);
  const [submissionResult, setSubmissionResult] = React.useState(null);
  const [isRunning, setIsRunning] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [strikes, setStrikes] = React.useState(0);
  const [isLargeScreen, setIsLargeScreen] = React.useState(window.innerWidth >= 768);
const  navigate=useNavigate();
  React.useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const responsiveStyles = isLargeScreen ? {
    wrapper: styles.wrapper,
    navbar: { ...styles.navbar, ...largeScreenStyles.navbar },
    navContent: { ...styles.navContent, ...largeScreenStyles.navContent },
    navLeft: { ...styles.navLeft, ...largeScreenStyles.navLeft },
    logoIcon: { ...styles.logoIcon, ...largeScreenStyles.logoIcon },
    problemTitle: { ...styles.problemTitle, ...largeScreenStyles.problemTitle },
    difficultyEasy: { ...styles.difficultyEasy, ...largeScreenStyles.difficultyEasy },
    difficultyMedium: { ...styles.difficultyMedium, ...largeScreenStyles.difficultyMedium },
    difficultyHard: { ...styles.difficultyHard, ...largeScreenStyles.difficultyHard },
    navRight: { ...styles.navRight, ...largeScreenStyles.navRight },
    navActions: { ...styles.navActions, ...largeScreenStyles.navActions },
    runBtn: { ...styles.runBtn, ...largeScreenStyles.runBtn },
    submitBtn: { ...styles.submitBtn, ...largeScreenStyles.submitBtn },
    mainContent: { ...styles.mainContent, ...largeScreenStyles.mainContent },
    leftPanel: { ...styles.leftPanel, ...largeScreenStyles.leftPanel },
    rightPanel: { ...styles.rightPanel, ...largeScreenStyles.rightPanel },
    panelHeader: { ...styles.panelHeader, ...largeScreenStyles.panelHeader },
    editorControls: { ...styles.editorControls, ...largeScreenStyles.editorControls },
    languageSelect: { ...styles.languageSelect, ...largeScreenStyles.languageSelect },
    resetBtn: { ...styles.resetBtn, ...largeScreenStyles.resetBtn },
    emptyState: { ...styles.emptyState, ...largeScreenStyles.emptyState },
  } : styles;

  React.useEffect(() => {
    fetchProblem();
  }, [problemId]);
  const handleBack=()=>{
    navigate('/home');
  }
  const fetchProblem = async () => {
    try {
      const response = await fetch(`http://localhost:2130/admin/getProblembyId/${problemId}`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      setProblem(data.id);

      if (data.id.BoilerPlate.length > 0) {
        const initialLang = data.id.BoilerPlate[0].language;
        setSelectedLanguage(languageMap[initialLang] || "cpp");
        setCode(data.id.BoilerPlate[0].Boilercode);
      }

      setLoading(false);
    } catch (error) {
      console.error("Error fetching problem:", error);
      setLoading(false);
    }
  };

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
    const boilerplate = problem.BoilerPlate.find(bp => languageMap[bp.language] === language);
    if (boilerplate) {
      setCode(boilerplate.Boilercode);
    }
  };

  const handleRun = async () => {
    setIsRunning(true);
    setActiveRightTab("testresult");

    try {
      const response = await fetch(`http://localhost:2130/submission/run/${problemId}`, {
        method: "POST",
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code,
          language: selectedLanguage,
        }),
      });

      const data = await response.json();
      setRunResults(data);
    } catch (error) {
      console.error("Error running code:", error);
      setRunResults({ error: "Failed to run code. Please try again." });
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setActiveLeftTab("submissions");

    try {
      const response = await fetch(`http://localhost:2130/submission/submit/${problemId}`, {
        method: "POST",
        credentials: 'include',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code,
          language: selectedLanguage,
          userId: "690ef0688170ee5c2bcda5e7",
        }),
      });

      const data = await response.json();

      if (data.status !== "Accepted") {
        setStrikes(prev => Math.min(prev + 1, 3));
      }

      setSubmissionResult(data);
    } catch (error) {
      console.error("Error submitting code:", error);
      setSubmissionResult({ 
        status: "Error",
        testCasesPassed: 0,
        totalTestCases: problem?.hiddenTestCases?.length || 0,
        errorMessage: "Failed to submit code. Please try again."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    handleLanguageChange(selectedLanguage);
  };

  const getDifficultyStyle = (difficulty) => {
    switch (difficulty) {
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

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (!problem) {
    return <ErrorState />;
  }

  return (
    <div style={responsiveStyles.wrapper}>
      {/* Navbar */}
      <nav style={responsiveStyles.navbar}>
        <div style={responsiveStyles.navContent}>
          <div style={responsiveStyles.navLeft}>
          <motion.button
                style={{
                  ...responsiveStyles.runBtn,
                  opacity: isRunning ? 0.5 : 1,
                  cursor: isRunning ? "not-allowed" : "pointer",
                }}
                whileHover={{ scale: 1.02, backgroundColor: "#2a2a2a" }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBack}
                disabled={isRunning}
              >
                <svg
  width={isLargeScreen ? "16" : "14"}
  height={isLargeScreen ? "16" : "14"}
  fill="currentColor"
  viewBox="0 0 24 24"
>
  <path d="M15 19V5l-11 7z" />
</svg>

                {isRunning ? "Backing..." : "Back"}
              </motion.button>
            <div style={{ display: "flex", alignItems: "center", gap: isLargeScreen ? "8px" : "6px" }}>
              <svg style={responsiveStyles.logoIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              <h1 style={responsiveStyles.problemTitle}>
                {problem.id}. {problem.title}
              </h1>
            </div>
            <span style={getDifficultyStyle(problem.difficulty)}>
              {problem.difficulty}
            </span>
          </div>

          <div style={responsiveStyles.navRight}>
            <StrikeIndicator strikes={strikes} />

            <div style={responsiveStyles.navActions}>
              <motion.button
                style={{
                  ...responsiveStyles.runBtn,
                  opacity: isRunning ? 0.5 : 1,
                  cursor: isRunning ? "not-allowed" : "pointer",
                }}
                whileHover={{ scale: 1.02, backgroundColor: "#2a2a2a" }}
                whileTap={{ scale: 0.98 }}
                onClick={handleRun}
                disabled={isRunning}
              >
                <svg width={isLargeScreen ? "16" : "14"} height={isLargeScreen ? "16" : "14"} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                {isRunning ? "Running..." : "Run"}
              </motion.button>

              <motion.button
                style={{
                  ...responsiveStyles.submitBtn,
                  opacity: isSubmitting ? 0.5 : 1,
                  cursor: isSubmitting ? "not-allowed" : "pointer",
                }}
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(36, 207, 166, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                <svg width={isLargeScreen ? "16" : "14"} height={isLargeScreen ? "16" : "14"} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                {isSubmitting ? "Submitting..." : "Submit"}
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div style={responsiveStyles.mainContent}>
        {/* Left Panel */}
        <div style={responsiveStyles.leftPanel}>
          <div style={responsiveStyles.panelHeader}>
            <div style={styles.tabGroup}>
              <TabButton
                text="Description"
                active={activeLeftTab === "description"}
                onClick={() => setActiveLeftTab("description")}
              />
              <TabButton
                text="Solutions"
                active={activeLeftTab === "solution"}
                onClick={() => setActiveLeftTab("solution")}
              />
              <TabButton
                text="Submissions"
                active={activeLeftTab === "submissions"}
                onClick={() => setActiveLeftTab("submissions")}
              />
            </div>
          </div>

          <div style={styles.panelContent}>
            <AnimatePresence mode="wait">
              {activeLeftTab === "description" && (
                <ProblemDescription
                  key="description"
                  title={problem.title}
                  difficulty={problem.difficulty}
                  tags={problem.tags}
                  description={problem.description}
                  testCases={problem.visibleTestCases}
                  complexity={problem.complexity}
                />
              )}

              {activeLeftTab === "solution" && (
                <SolutionsPanel key="solution" solutions={problem.ReffSolution} />
              )}

              {activeLeftTab === "submissions" && submissionResult && (
                <SubmissionResult
                  key="submission"
                  result={submissionResult}
                  strikes={strikes}
                />
              )}

              {activeLeftTab === "submissions" && !submissionResult && (
                <motion.div
                  key="no-submission"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={responsiveStyles.emptyState}
                >
                  No submissions yet. Submit your code to see results.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Panel */}
        <div style={responsiveStyles.rightPanel}>
          <div style={responsiveStyles.panelHeader}>
            <div style={styles.tabGroup}>
              <TabButton
                text="Code"
                active={activeRightTab === "code"}
                onClick={() => setActiveRightTab("code")}
              />
              <TabButton
                text="Test Result"
                active={activeRightTab === "testresult"}
                onClick={() => setActiveRightTab("testresult")}
              />
            </div>

            {activeRightTab === "code" && (
              <div style={responsiveStyles.editorControls}>
                <select
                  value={selectedLanguage}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  style={responsiveStyles.languageSelect}
                >
                  {problem.BoilerPlate.map((bp, i) => (
                    <option key={i} value={languageMap[bp.language]}>
                      {bp.language}
                    </option>
                  ))}
                </select>

                <motion.button
                  style={responsiveStyles.resetBtn}
                  whileHover={{ scale: 1.05, backgroundColor: "#1f1f1f" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleReset}
                  title="Reset Code"
                >
                  <svg width={isLargeScreen ? "16" : "14"} height={isLargeScreen ? "16" : "14"} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </motion.button>
              </div>
            )}
          </div>

          <div style={styles.panelContent}>
            <AnimatePresence mode="wait">
              {activeRightTab === "code" && (
                <motion.div
                  key="code"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ height: "100%" }}
                >
                  <Editor
                    height="100%"
                    language={languageToMonaco[selectedLanguage]}
                    value={code}
                    onChange={(value) => setCode(value || "")}
                    theme="leetcode-dark"
                    beforeMount={(monaco) => {
                      monaco.editor.defineTheme("leetcode-dark", {
                        base: "vs-dark",
                        inherit: true,
                        rules: [
                          { token: "comment", foreground: "6A9955" },
                          { token: "string", foreground: "CE9178" },
                          { token: "number", foreground: "B5CEA8" },
                          { token: "keyword", foreground: "569CD6" },
                          { token: "type", foreground: "4EC9B0" },
                          { token: "function", foreground: "DCDCAA" },
                          { token: "variable", foreground: "9CDCFE" },
                          { token: "operator", foreground: "D4D4D4" },
                        ],
                        colors: {
                          "editor.background": "#0a0a0a",
                          "editor.foreground": "#D4D4D4",
                          "editor.lineHighlightBackground": "#1a1a1a",
                          "editor.selectionBackground": "#264F78",
                          "editorCursor.foreground": "rgb(36,207,166)",
                          "editorLineNumber.foreground": "#4a4a4a",
                          "editorLineNumber.activeForeground": "#858585",
                          "editorIndentGuide.background": "#2a2a2a",
                          "editorIndentGuide.activeBackground": "#3a3a3a",
                          "editor.wordHighlightBackground": "#575757",
                          "editorBracketMatch.background": "#0a0a0a",
                          "editorBracketMatch.border": "rgb(36,207,166)",
                        },
                      });
                    }}
                    options={{
                      minimap: { enabled: isLargeScreen },
                      fontSize: isLargeScreen ? 14 : 13,
                      lineHeight: isLargeScreen ? 24 : 20,
                      wordWrap: "on",
                      automaticLayout: true,
                      scrollBeyondLastLine: false,
                      renderWhitespace: "selection",
                      smoothScrolling: true,
                      cursorBlinking: "smooth",
                      cursorSmoothCaretAnimation: "on",
                      padding: { top: isLargeScreen ? 16 : 12, bottom: isLargeScreen ? 16 : 12 },
                      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                      fontLigatures: true,
                      bracketPairColorization: { enabled: true },
                      guides: {
                        bracketPairs: true,
                        indentation: true,
                      },
                    }}
                  />
                </motion.div>
              )}

              {activeRightTab === "testresult" && (
                <motion.div
                  key="testresult"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={styles.testResultPanel}
                >
                  {runResults ? (
                    <TestResults results={runResults} />
                  ) : (
                    <div style={responsiveStyles.emptyState}>
                      Run your code to see test results
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}