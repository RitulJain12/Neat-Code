import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParams } from "react-router-dom";

export default function ProblemEditor() {
    const { _pid } = useParams();
    const problemId=_pid;
    //console.log(problemId);
  const [problem, setProblem] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [selectedLanguage, setSelectedLanguage] = React.useState("C++");
  const [code, setCode] = React.useState("");
  const [activeTab, setActiveTab] = React.useState("description"); // description, solution, submissions
  const [runResults, setRunResults] = React.useState(null);
  const [submissionResult, setSubmissionResult] = React.useState(null);
  const [isRunning, setIsRunning] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [showResults, setShowResults] = React.useState(false);

  
  React.useEffect(() => {
    fetchProblem();
  }, [problemId]);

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
      
      // Set initial code from boilerplate
      if (data.id.BoilerPlate.length > 0) {
        const initialLang = data.id.BoilerPlate[0].language;
        setSelectedLanguage(initialLang);
        setCode(data.id.BoilerPlate[0].Boilercode);
      }
      
      setLoading(false);
    } catch (error) {
      console.error("Error fetching problem:", error);
      setLoading(false);
    }
  };

  // Handle language change
  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
    const boilerplate = problem.BoilerPlate.find(bp => bp.language === language);
    if (boilerplate) {
      setCode(boilerplate.Boilercode);
    }
  };

  // Run code
  const handleRun = async () => {
    setIsRunning(true);
    setShowResults(true);
    setActiveTab("testcases");
    
    try {
      const response = await fetch(`http://localhost:2130/submission/run/${problemId}`, {
        method: "POST",
        credentials: 'include',
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code,
          language: selectedLanguage.toLowerCase(),
        }),
      });
      
      const data = await response.json();
      setRunResults(data);
    } catch (error) {
      console.error("Error running code:", error);
      setRunResults({ error: "Failed to run code" });
    } finally {
      setIsRunning(false);
    }
  };

  // Submit code
  const handleSubmit = async () => {
    setIsSubmitting(true);
    setShowResults(true);
    setActiveTab("submission");
    
    try {
      const response = await fetch(`http://localhost:2130/submission/submit/${problemId}`, {
        method: "POST",
        credentials: 'include',
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code,
          language: selectedLanguage.toLowerCase(),
          userId: "690ef0688170ee5c2bcda5e7", // Replace with actual user ID
        }),
      });
      
      const data = await response.json();
      setSubmissionResult(data);
    } catch (error) {
      console.error("Error submitting code:", error);
      setSubmissionResult({ error: "Failed to submit code" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (!problem) {
    return <ErrorState />;
  }

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case "Easy": return "#34c759";
      case "Medium": return "#ff9500";
      case "Hard": return "#ff3b30";
      default: return "#999";
    }
  };

  return (
    <div style={styles.wrapper}>
      <style>{`
        textarea:focus { outline: none; }
        @media (max-width: 1024px) {
          .split-view { flex-direction: column !important; }
          .left-panel, .right-panel { width: 100% !important; }
        }
      `}</style>

      {/* Main Split View */}
      <div style={styles.splitView} className="split-view">
        
        {/* LEFT PANEL - Problem Description */}
        <div style={styles.leftPanel} className="left-panel">
          <div style={styles.panelHeader}>
            <TabButton text="Description" active={activeTab === "description"} onClick={() => setActiveTab("description")} />
            <TabButton text="Solution" active={activeTab === "solution"} onClick={() => setActiveTab("solution")} />
            <TabButton text="Submissions" active={activeTab === "submissions"} onClick={() => setActiveTab("submissions")} />
          </div>

          <div style={styles.panelContent}>
            <AnimatePresence mode="wait">
              {activeTab === "description" && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  style={styles.descriptionTab}
                >
                  <h1 style={styles.problemTitle}>{problem.title}</h1>
                  
                  <div style={styles.metaInfo}>
                    <span style={{...styles.difficulty, color: getDifficultyColor(problem.difficulty)}}>
                      {problem.difficulty}
                    </span>
                    {problem.tags.map((tag, i) => (
                      <span key={i} style={styles.tag}>{tag}</span>
                    ))}
                  </div>

                  <div style={styles.description}>{problem.description}</div>

                  <div style={styles.examplesSection}>
                    <h3 style={styles.sectionTitle}>Examples:</h3>
                    {problem.visibleTestCases.map((tc, i) => (
                      <div key={i} style={styles.exampleCard}>
                        <div style={styles.exampleLabel}>Example {i + 1}:</div>
                        <div style={styles.exampleContent}>
                          <div><strong>Input:</strong> {tc.input}</div>
                          <div><strong>Output:</strong> {tc.output}</div>
                          {tc.explanation && <div><strong>Explanation:</strong> {tc.explanation}</div>}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={styles.complexitySection}>
                    <h3 style={styles.sectionTitle}>Complexity:</h3>
                    <div style={styles.complexityInfo}>
                      <div>Time Complexity: <strong style={{color: "rgb(36,207,166)"}}>{problem.complexity.time}</strong></div>
                      <div>Space Complexity: <strong style={{color: "rgb(36,207,166)"}}>{problem.complexity.space}</strong></div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "solution" && (
                <motion.div
                  key="solution"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  style={styles.solutionTab}
                >
                  <h2 style={styles.sectionTitle}>Reference Solutions</h2>
                  {problem.ReffSolution.map((sol, i) => (
                    <div key={i} style={styles.solutionCard}>
                      <div style={styles.solutionHeader}>{sol.language}</div>
                      <pre style={styles.codeBlock}>{sol.Fullcode}</pre>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "testcases" && showResults && (
                <motion.div
                  key="testcases"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={styles.resultsTab}
                >
                  <h2 style={styles.sectionTitle}>Test Results</h2>
                  {runResults?.error ? (
                    <div style={styles.errorBox}>{runResults.error}</div>
                  ) : (
                    runResults?.map((result, i) => (
                      <TestCaseResult key={i} result={result} index={i} />
                    ))
                  )}
                </motion.div>
              )}

              {activeTab === "submission" && submissionResult && (
                <motion.div
                  key="submission"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={styles.resultsTab}
                >
                  <SubmissionResult result={submissionResult} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT PANEL - Code Editor */}
        <div style={styles.rightPanel} className="right-panel">
          {/* Language Selector & Actions */}
          <div style={styles.editorHeader}>
            <select 
              style={styles.languageSelector} 
              value={selectedLanguage}
              onChange={(e) => handleLanguageChange(e.target.value)}
            >
              {problem.BoilerPlate.map((bp, i) => (
                <option key={i} value={bp.language}>{bp.language}</option>
              ))}
            </select>

            <div style={styles.actionButtons}>
              <motion.button
                style={styles.resetBtn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleLanguageChange(selectedLanguage)}
              >
                Reset Code
              </motion.button>
            </div>
          </div>

          {/* Code Editor */}
          <textarea
            style={styles.codeEditor}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
          />

          {/* Bottom Actions */}
          <div style={styles.bottomActions}>
            <motion.button
              style={styles.runBtn}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRun}
              disabled={isRunning}
            >
              {isRunning ? "Running..." : "▶ Run"}
            </motion.button>

            <motion.button
              style={styles.submitBtn}
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(36,207,166,0.4)" }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Tab Button Component
function TabButton({ text, active, onClick }) {
  return (
    <motion.button
      style={{...styles.tabButton, ...(active ? styles.tabButtonActive : {})}}
      whileHover={{ backgroundColor: "rgba(36,207,166,0.05)" }}
      onClick={onClick}
    >
      {text}
    </motion.button>
  );
}

// Test Case Result Component
function TestCaseResult({ result, index }) {
  const isPassed = result.result === "Accepted";
  
  return (
    <motion.div
      style={{...styles.testCase, borderLeft: `4px solid ${isPassed ? "#34c759" : "#ff3b30"}`}}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <div style={styles.testCaseHeader}>
        <span style={{color: isPassed ? "#34c759" : "#ff3b30", fontWeight: 600}}>
          {isPassed ? "✓ Passed" : "✗ Failed"}
        </span>
      </div>
      <div style={styles.testCaseContent}>
        <div><strong>Input:</strong> {result.input}</div>
        <div><strong>Expected:</strong> {result.expected_output}</div>
        <div><strong>Output:</strong> {result.stdout}</div>
      </div>
    </motion.div>
  );
}

// Submission Result Component
function SubmissionResult({ result }) {
  const isAccepted = result.status === "Accepted";
  
  return (
    <motion.div
      style={styles.submissionCard}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <div style={{...styles.submissionStatus, color: isAccepted ? "#34c759" : "#ff3b30"}}>
        {isAccepted ? "✓ Accepted" : "✗ " + result.status}
      </div>
      
      <div style={styles.submissionStats}>
        <div style={styles.statItem}>
          <div style={styles.statLabel}>Test Cases Passed</div>
          <div style={styles.statValue}>{result.testCasesPassed}/{result.totalTestCases}</div>
        </div>
        <div style={styles.statItem}>
          <div style={styles.statLabel}>Runtime</div>
          <div style={styles.statValue}>{result.time || 0} ms</div>
        </div>
        <div style={styles.statItem}>
          <div style={styles.statLabel}>Memory</div>
          <div style={styles.statValue}>{result.memory || 0} MB</div>
        </div>
      </div>

      {result.errorMessage && (
        <div style={styles.errorMessage}>{result.errorMessage}</div>
      )}
    </motion.div>
  );
}

// Loading Skeleton
function LoadingSkeleton() {
  return (
    <div style={styles.wrapper}>
      <div style={{...styles.skeleton, height: "100vh"}}></div>
    </div>
  );
}

// Error State
function ErrorState() {
  return (
    <div style={{...styles.wrapper, display: "flex", justifyContent: "center", alignItems: "center"}}>
      <div style={{textAlign: "center"}}>
        <div style={{fontSize: "48px", marginBottom: "20px"}}>⚠️</div>
        <div style={{color: "#999"}}>Failed to load problem</div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "#0D0D0D",
    color: "white",
    fontFamily: "monospace",
  },

  splitView: {
    display: "flex",
    height: "100vh",
  },

  leftPanel: {
    width: "50%",
    borderRight: "1px solid rgba(255,255,255,0.05)",
    display: "flex",
    flexDirection: "column",
  },

  rightPanel: {
    width: "50%",
    display: "flex",
    flexDirection: "column",
  },

  panelHeader: {
    display: "flex",
    gap: "4px",
    padding: "12px 20px",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    background: "rgba(255,255,255,0.02)",
  },

  tabButton: {
    padding: "8px 16px",
    background: "transparent",
    border: "none",
    color: "#999",
    cursor: "pointer",
    fontSize: "14px",
    borderRadius: "6px",
    transition: "all 0.2s ease",
  },

  tabButtonActive: {
    color: "rgb(36,207,166)",
    background: "rgba(36,207,166,0.1)",
  },

  panelContent: {
    flex: 1,
    overflowY: "auto",
    padding: "24px",
  },

  descriptionTab: {
    maxWidth: "700px",
  },

  problemTitle: {
    fontSize: "28px",
    fontWeight: 700,
    marginBottom: "16px",
  },

  metaInfo: {
    display: "flex",
    gap: "12px",
    marginBottom: "24px",
    flexWrap: "wrap",
  },

  difficulty: {
    fontWeight: 600,
    fontSize: "14px",
  },

  tag: {
    padding: "4px 12px",
    background: "rgba(36,207,166,0.1)",
    border: "1px solid rgba(36,207,166,0.2)",
    borderRadius: "12px",
    fontSize: "12px",
    color: "rgb(36,207,166)",
  },

  description: {
    fontSize: "15px",
    lineHeight: "1.6",
    color: "#ddd",
    marginBottom: "24px",
  },

  examplesSection: {
    marginBottom: "24px",
  },

  sectionTitle: {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "16px",
    color: "rgb(36,207,166)",
  },

  exampleCard: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.05)",
    borderRadius: "12px",
    padding: "16px",
    marginBottom: "12px",
  },

  exampleLabel: {
    fontWeight: 600,
    marginBottom: "8px",
    color: "rgb(36,207,166)",
  },

  exampleContent: {
    fontSize: "14px",
    lineHeight: "1.8",
    color: "#ddd",
  },

  complexitySection: {
    marginTop: "24px",
  },

  complexityInfo: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.05)",
    borderRadius: "12px",
    padding: "16px",
    fontSize: "14px",
    lineHeight: "1.8",
  },

  solutionTab: {},

  solutionCard: {
    marginBottom: "20px",
  },

  solutionHeader: {
    background: "rgba(36,207,166,0.1)",
    padding: "12px 16px",
    borderRadius: "8px 8px 0 0",
    fontWeight: 600,
    color: "rgb(36,207,166)",
  },

  codeBlock: {
    background: "rgba(0,0,0,0.3)",
    padding: "16px",
    borderRadius: "0 0 8px 8px",
    fontSize: "13px",
    lineHeight: "1.6",
    overflow: "auto",
    color: "#ddd",
  },

  resultsTab: {},

  testCase: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.05)",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "12px",
  },

  testCaseHeader: {
    marginBottom: "12px",
    fontSize: "14px",
  },

  testCaseContent: {
    fontSize: "13px",
    lineHeight: "1.8",
    color: "#ddd",
  },

  submissionCard: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.05)",
    borderRadius: "12px",
    padding: "24px",
  },

  submissionStatus: {
    fontSize: "32px",
    fontWeight: 700,
    marginBottom: "24px",
    textAlign: "center",
  },

  submissionStats: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginTop: "20px",
  },

  statItem: {
    textAlign: "center",
    padding: "16px",
    background: "rgba(255,255,255,0.02)",
    borderRadius: "8px",
  },

  statLabel: {
    fontSize: "12px",
    color: "#999",
    marginBottom: "8px",
  },

  statValue: {
    fontSize: "20px",
    fontWeight: 600,
    color: "rgb(36,207,166)",
  },

  errorMessage: {
    marginTop: "20px",
    padding: "16px",
    background: "rgba(255,59,48,0.1)",
    border: "1px solid rgba(255,59,48,0.3)",
    borderRadius: "8px",
    color: "#ff3b30",
  },

  errorBox: {
    padding: "20px",
    background: "rgba(255,59,48,0.1)",
    border: "1px solid rgba(255,59,48,0.3)",
    borderRadius: "12px",
    color: "#ff3b30",
    textAlign: "center",
  },

  editorHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    background: "rgba(255,255,255,0.02)",
  },

  languageSelector: {
    padding: "8px 16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "8px",
    color: "white",
    fontSize: "14px",
    cursor: "pointer",
  },

  actionButtons: {
    display: "flex",
    gap: "12px",
  },

  resetBtn: {
    padding: "8px 16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "8px",
    color: "white",
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },

  codeEditor: {
    flex: 1,
    padding: "20px",
    background: "#0D0D0D",
    border: "none",
    color: "#ddd",
    fontSize: "14px",
    fontFamily: "monospace",
    lineHeight: "1.6",
    resize: "none",
  },

  bottomActions: {
    display: "flex",
    gap: "12px",
    padding: "16px 20px",
    borderTop: "1px solid rgba(255,255,255,0.05)",
    background: "rgba(255,255,255,0.02)",
  },

  runBtn: {
    flex: 1,
    padding: "12px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "8px",
    color: "white",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
  },

  submitBtn: {
    flex: 1,
    padding: "12px",
    background: "rgb(36,207,166)",
    border: "none",
    borderRadius: "8px",
    color: "#0D0D0D",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
  },

  skeleton: {
    background: "rgba(255,255,255,0.03)",
    animation: "pulse 1.5s ease-in-out infinite",
  },
};