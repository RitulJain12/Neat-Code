import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Typing Animation Component
function TypingText({ text, speed = 40 }) {
  const [displayText, setDisplayText] = useState("");
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= text.length) {
        setDisplayText(text.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, speed);
    
    return () => clearInterval(interval);
  }, [text, speed]);
  
  return <span>{displayText}<span style={{animation: "blink 1s infinite"}}>|</span></span>;
}

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [solvedList, setSolvedList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [stats, setStats] = useState({ easy: 0, medium: 0, hard: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Check if user is logged in
        const storedUser = localStorage.getItem("neat_user");
        if (!storedUser) {
          navigate("/");
          return;
        }

        const profileRes = await fetch("http://localhost:2130/user/getProfile", {
          credentials: 'include'
        });
        
        if (!profileRes.ok) {
          throw new Error("Failed to fetch profile");
        }
        
        const profileData = await profileRes.json();
        setUser(profileData);

        const solvedRes = await fetch("http://localhost:2130/admin/getSolvedProblems", {
          credentials: 'include'
        });
        
        if (!solvedRes.ok) {
          throw new Error("Failed to fetch solved problems");
        }
        
        const solvedData = await solvedRes.json();
        setSolvedList(solvedData.ProblemSolved || []);

        // Calculate stats
        const easy = (solvedData.ProblemSolved || []).filter(p => p.difficulty === "Easy").length;
        const medium = (solvedData.ProblemSolved || []).filter(p => p.difficulty === "Medium").length;
        const hard = (solvedData.ProblemSolved || []).filter(p => p.difficulty === "Hard").length;
        setStats({ easy, medium, hard });

        setLoading(false);
      } catch (err) {
       // console.log(err);
        setLoading(false);
        navigate("/");
      }
    };

    fetchData();
  }, [navigate]);

  const handleDelete = async () => {
    try {
      await fetch("http://localhost:2130/user/deleteprofile", {
        method: 'DELETE',
        credentials: 'include',
      });

      alert("Profile Deleted");
      localStorage.removeItem('neat_user');
      localStorage.clear();
      navigate("/auth");
    } catch (err) {
      console.log(err);
      alert("Error deleting profile.");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:2130/user/logout", {
        credentials: 'include',
      });

      localStorage.removeItem('neat_user');
      localStorage.clear();
      navigate("/auth");
    } catch (err) {
      console.log(err);
      alert("Logout failed");
    }
  };

  if (loading) {
    return (
      <div style={s.wrapper}>
        <style>{keyframes}</style>
        <div style={s.loader}>
          <motion.div
            style={s.loaderCircle}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <div style={{marginTop: '20px', color: 'rgb(36,207,166)'}}>Loading...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const firstLetter = user.email?.charAt(0).toUpperCase() || "U";
  const username = user.firstname || user.email?.split("@")[0] || "User";

  return (
    <div style={s.wrapper}>
      <style>{keyframes}</style>
      
      {/* NAVBAR */}
      <nav style={s.navbar} className="navbar">
        <div style={s.navLeft} className="navLeft">
          <motion.div style={s.logo} whileHover={{ scale: 1.05 }} onClick={() => navigate("/")}>
            NeatCode
          </motion.div>
          <NavLink text="Problems" onClick={() => navigate("/home")} />
          <NavLink text="Profile" active />
        </div>
        <div style={s.navRight}>
          <UserAvatar name={user.email || "User"} />
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div style={s.mainContent} className="mainContent">
        <h1 style={s.pageTitle}>
          <TypingText text={`Continue, ${username}!`} speed={60} />
        </h1>

        {/* TOP SECTION - Profile Card + Stats Boxes */}
        <div style={s.topSection} className="topSection">
          {/* LEFT - Profile Card */}
          <motion.div 
            style={s.profileCard} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
          >
            <div style={s.profileTop}>
              <motion.div 
                style={s.bigAvatar}
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {firstLetter}
              </motion.div>
              <div style={s.profileInfo}>
                <h2 style={s.userName}>{username}</h2>
                <p style={s.userEmail}>{user.email}</p>
                <div style={s.streakBadge}>🔥 Active Coder</div>
              </div>
            </div>
            
            <div style={s.profileDivider}></div>
            
            <div style={s.profileStats}>
              <div style={s.profileStatItem}>
                <div style={s.profileStatNum}>{user.ProblemSolved?.length || 0}</div>
                <div style={s.profileStatLabel}>Total Solved</div>
              </div>
              <div style={s.profileStatDivider}></div>
              <div style={s.profileStatItem}>
                <div style={{ ...s.profileStatNum, color: "#999" }}>
                  {Math.floor(Math.random() * 50 + 10)}
                </div>
                <div style={s.profileStatLabel}>Days Active</div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT - Difficulty Stats Grid */}
          <div style={s.statsGrid} className="statsGrid">
            <StatCard number={stats.easy} label="Easy Solved" color="#34c759" delay={0.2} />
            <StatCard number={stats.medium} label="Medium Solved" color="#ff9500" delay={0.3} />
            <StatCard number={stats.hard} label="Hard Solved" color="#ff3b30" delay={0.4} />
          </div>
        </div>

        {/* PROGRESS SECTION */}
        <motion.div 
          style={s.progressSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 style={s.sectionTitle}>Progress Overview</h2>
          <div style={s.progressGrid} className="progressGrid">
            <ProgressCard label="Easy" value={stats.easy} total={100} color="#34c759" />
            <ProgressCard label="Medium" value={stats.medium} total={100} color="#ff9500" />
            <ProgressCard label="Hard" value={stats.hard} total={100} color="#ff3b30" />
          </div>
        </motion.div>

        {/* SOLVED PROBLEMS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 style={s.sectionTitle}>Recently Solved ({solvedList.length})</h2>
          
          {solvedList.length === 0 ? (
            <div style={s.emptyState}>
              <div style={{fontSize: '48px', marginBottom: '16px'}}>📝</div>
              <div>No problems solved yet. Start coding!</div>
            </div>
          ) : (
            <div style={s.problemsGrid} className="problemsGrid">
              {solvedList.slice(0, 6).map((prob, index) => (
                <ProblemCard 
                  key={prob._id} 
                  problem={prob} 
                  index={index}
                  onClick={() => navigate(`/codeforproblm/${prob._id}`)}
                />
              ))}
            </div>
          )}
        </motion.div>

        {/* ACTION BUTTONS */}
        <motion.div
          style={s.actionSection}
          className="actionSection"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <motion.button
            style={s.logoutBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
          >
            Logout
          </motion.button>

          <motion.button
            style={s.deleteBtn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowDeleteModal(true)}
          >
            Delete Account
          </motion.button>
        </motion.div>
      </div>

      {/* DELETE MODAL */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            style={s.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDeleteModal(false)}
          >
            <motion.div
              style={s.modalContent}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={s.modalIcon}>⚠️</div>
              <h3 style={s.modalTitle}>Delete Account?</h3>
              <p style={s.modalText}>This action is permanent and cannot be undone.</p>
              
              <div style={s.modalActions}>
                <motion.button
                  style={s.cancelBtn}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </motion.button>
                <motion.button
                  style={s.confirmBtn}
                  whileHover={{ scale: 1.05 }}
                  onClick={handleDelete}
                >
                  Delete
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// COMPONENTS
function NavLink({ text, active, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      style={{ ...s.navLink, ...(active ? s.navActive : {}) }}
      whileHover={{ color: "rgb(36,207,166)" }}
    >
      {text}
    </motion.div>
  );
}

function UserAvatar({ name }) {
  return (
    <motion.div style={s.avatar} whileHover={{ scale: 1.1 }}>
      {name[0]?.toUpperCase()}
    </motion.div>
  );
}

function StatCard({ number, label, color, delay }) {
  return (
    <motion.div
      style={s.statCard}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ y: -4 }}
    >
      <div style={s.statIcon}>✓</div>
      <div style={{ ...s.statNumber, color }}>{number}</div>
      <div style={s.statLabel}>{label}</div>
    </motion.div>
  );
}

function ProgressCard({ label, value, total, color }) {
  const percentage = total > 0 ? (value / total) * 100 : 0;
  
  return (
    <motion.div style={s.progressCard} whileHover={{ y: -4 }}>
      <div style={s.progressCardHeader}>
        <span style={s.progressLabel}>{label}</span>
        <span style={{ ...s.progressPercent, color }}>{Math.round(percentage)}%</span>
      </div>
      <div style={s.progressBarBg}>
        <motion.div
          style={{ ...s.progressBarFill, background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
      <div style={s.progressInfo}>
        <span>{value} solved</span>
        <span>{total} total</span>
      </div>
    </motion.div>
  );
}

function ProblemCard({ problem, index, onClick }) {
  const getDiffColor = (diff) => {
    if (diff === "Easy") return "#34c759";
    if (diff === "Medium") return "#ff9500";
    return "#ff3b30";
  };

  return (
    <motion.div
      style={s.problemCard}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4, cursor: "pointer" }}
      onClick={onClick}
    >
      <div style={s.problemCardHeader}>
        <h3 style={s.problemTitle}>{problem.title}</h3>
        <span style={{ ...s.difficulty, color: getDiffColor(problem.difficulty) }}>
          {problem.difficulty}
        </span>
      </div>
      <div style={s.problemTags}>
        {problem.tags?.slice(0, 3).map((tag, i) => (
          <span key={i} style={s.tag}>{tag}</span>
        ))}
      </div>
    </motion.div>
  );
}

const keyframes = `
  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }
  
  @media (max-width: 1200px) {
    .topSection { grid-template-columns: 1fr !important; }
    .statsGrid { grid-template-columns: repeat(3, 1fr) !important; }
    .progressGrid { grid-template-columns: repeat(3, 1fr) !important; }
    .problemsGrid { grid-template-columns: repeat(2, 1fr) !important; }
  }
  
  @media (max-width: 768px) {
    .topSection { grid-template-columns: 1fr !important; }
    .statsGrid { grid-template-columns: repeat(2, 1fr) !important; }
    .progressGrid { grid-template-columns: 1fr !important; }
    .problemsGrid { grid-template-columns: 1fr !important; }
    .navbar { padding: 12px 20px !important; }
    .mainContent { padding: 20px !important; }
    .navLeft { gap: 15px !important; }
    .pageTitle { font-size: 24px !important; }
  }
  
  @media (max-width: 480px) {
    .statsGrid { grid-template-columns: 1fr !important; }
    .actionSection { flex-direction: column !important; }
    .actionSection button { width: 100% !important; }
  }
`;

// STYLES
const s = {
  wrapper: {
    background: "#0a0a0a",
    minHeight: "100vh",
    color: "white",
    fontFamily: "Inter, sans-serif",
  },
  
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "18px 40px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    position: "sticky",
    top: 0,
    background: "#0a0a0a",
    backdropFilter: "blur(10px)",
    zIndex: 50,
  },
  navLeft: { display: "flex", gap: "30px", alignItems: "center" },
  logo: { fontSize: "22px", fontWeight: 700, color: "rgb(36,207,166)", cursor: "pointer" },
  navLink: { fontSize: "14px", color: "#bbb", cursor: "pointer" },
  navActive: { color: "rgb(36,207,166)", fontWeight: 600 },
  navRight: { display: "flex", gap: "20px", alignItems: "center" },
  avatar: {
    width: "38px",
    height: "38px",
    background: "rgb(36,207,166)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    fontWeight: 700,
    fontSize: "15px",
    cursor: "pointer",
  },

  loader: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  },
  loaderCircle: {
    width: "50px",
    height: "50px",
    border: "4px solid rgba(36,207,166,0.2)",
    borderTop: "4px solid rgb(36,207,166)",
    borderRadius: "50%",
  },

  mainContent: {
    padding: "40px",
    maxWidth: "1400px",
    margin: "0 auto",
  },

  pageTitle: {
    fontSize: "32px",
    fontWeight: 700,
    marginBottom: "30px",
    color: "rgb(36,207,166)",
  },

  // TOP SECTION
  topSection: {
    display: "grid",
    gridTemplateColumns: "400px 1fr",
    gap: "20px",
    marginBottom: "30px",
  },

  profileCard: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "16px",
    padding: "24px",
  },
  profileTop: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "20px",
  },
  bigAvatar: {
    width: "70px",
    height: "70px",
    background: "rgb(36,207,166)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    fontWeight: 700,
    fontSize: "28px",
    color: "#0a0a0a",
    cursor: "pointer",
  },
  profileInfo: { flex: 1 },
  userName: { fontSize: "22px", margin: "0 0 4px 0", fontWeight: 600 },
  userEmail: { color: "#888", margin: "0 0 8px 0", fontSize: "14px" },
  streakBadge: {
    background: "rgba(36,207,166,0.15)",
    color: "rgb(36,207,166)",
    padding: "6px 12px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: 600,
    width: "fit-content",
  },
  profileDivider: {
    height: "1px",
    background: "rgba(255,255,255,0.08)",
    marginBottom: "20px",
  },
  profileStats: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
  },
  profileStatItem: { textAlign: "center" },
  profileStatNum: {
    fontSize: "28px",
    fontWeight: 700,
    color: "rgb(36,207,166)",
    marginBottom: "4px",
  },
  profileStatLabel: { fontSize: "12px", color: "#888" },
  profileStatDivider: {
    width: "1px",
    height: "40px",
    background: "rgba(255,255,255,0.08)",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
  },
  statCard: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "14px",
    padding: "20px",
    textAlign: "center",
  },
  statIcon: {
    width: "40px",
    height: "40px",
    background: "rgba(36,207,166,0.15)",
    color: "rgb(36,207,166)",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: 700,
    margin: "0 auto 12px",
  },
  statNumber: { fontSize: "32px", fontWeight: 700, marginBottom: "4px" },
  statLabel: { fontSize: "13px", color: "#888" },

  // PROGRESS
  progressSection: { marginBottom: "30px" },
  sectionTitle: {
    fontSize: "20px",
    fontWeight: 600,
    marginBottom: "16px",
    color: "rgb(36,207,166)",
  },
  progressGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
  },
  progressCard: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "14px",
    padding: "20px",
  },
  progressCardHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
  },
  progressLabel: { fontSize: "14px", color: "#aaa", fontWeight: 500 },
  progressPercent: { fontSize: "16px", fontWeight: 700 },
  progressBarBg: {
    width: "100%",
    height: "8px",
    background: "rgba(255,255,255,0.08)",
    borderRadius: "10px",
    overflow: "hidden",
    marginBottom: "10px",
  },
  progressBarFill: { height: "100%", borderRadius: "10px" },
  progressInfo: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "12px",
    color: "#666",
  },

  // PROBLEMS
  problemsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "30px",
  },
  problemCard: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "14px",
    padding: "20px",
  },
  problemCardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "12px",
  },
  problemTitle: { fontSize: "15px", fontWeight: 600, flex: 1, margin: 0 },
  difficulty: { fontSize: "13px", fontWeight: 600 },
  problemTags: { display: "flex", gap: "8px", flexWrap: "wrap" },
  tag: {
    padding: "4px 10px",
    background: "rgba(36,207,166,0.1)",
    border: "1px solid rgba(36,207,166,0.2)",
    borderRadius: "8px",
    fontSize: "11px",
    color: "rgb(36,207,166)",
  },
  emptyState: {
    textAlign: "center",
    padding: "60px",
    color: "#666",
    background: "rgba(255,255,255,0.03)",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.08)",
  },

  // ACTIONS
  actionSection: {
    display: "flex",
    gap: "16px",
    justifyContent: "center",
  },
  logoutBtn: {
    padding: "12px 32px",
    background: "rgb(36,207,166)",
    borderRadius: "10px",
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    color: "#0a0a0a",
    fontSize: "14px",
  },
  deleteBtn: {
    padding: "12px 32px",
    background: "#ff3b30",
    borderRadius: "10px",
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    color: "white",
    fontSize: "14px",
  },

  // MODAL
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.8)",
    backdropFilter: "blur(10px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    background: "rgba(10,10,10,0.95)",
    border: "1px solid rgba(36,207,166,0.2)",
    borderRadius: "20px",
    padding: "40px",
    maxWidth: "450px",
    textAlign: "center",
  },
  modalIcon: { fontSize: "64px", marginBottom: "20px" },
  modalTitle: { fontSize: "24px", marginBottom: "12px", color: "white" },
  modalText: { color: "#999", marginBottom: "30px", lineHeight: "1.6" },
  modalActions: { display: "flex", gap: "16px" },
  cancelBtn: {
    flex: 1,
    padding: "12px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 500,
  },
  confirmBtn: {
    flex: 1,
    padding: "12px",
    background: "#ff3b30",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 500,
  },
};