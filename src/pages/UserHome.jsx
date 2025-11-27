import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";
export default function UserHome() {
  const navigate = useNavigate();
  const [user, setUser] = React.useState(null);
  const [problems, setProblems] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState("all");
  const [search, setSearch] = React.useState("");

  // 🔥 Check login on page load
  React.useEffect(() => {
    const storedUser = localStorage.getItem("neat_user");

    if (!storedUser) {
      navigate("/auth"); // redirect if not logged in
      return;
    }
    setUser(JSON.parse(storedUser)); // set logged-in user

    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      const res = await axios.get(
        "http://localhost:2130/admin/getAllProblem?page=1",
        {
          withCredentials: true,
        }
      );
  
      console.log("Backend Response:", res.data);
  
      const data = res.data.Probs;
      console.log("Backend Response:", data);
      const transformed = data.map((item, index) => ({
        id: item._id || item.id,
        title: item.title,
        difficulty: item.difficulty,
        acceptance: `${Math.floor(Math.random() * 40 + 40)}%`,
        pid:item._id,
        category: item.tags[0],
        status:
          Math.random() > 0.7
            ? "solved"
            : Math.random() > 0.5
            ? "attempted"
            : "unsolved",
      }));
  
      setProblems(transformed);
      setLoading(false);
    } catch (err) {
      console.error("401 ERROR =>", err.response?.data || err);
      setLoading(false);
    }
  };
  


  const filteredProblems = problems.filter((p) => {
    const matchFilter = filter === "all" || p.difficulty.toLowerCase() === filter;
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());

    return matchFilter && matchSearch;
  });

  // Stats (Solved + Attempted)
  const stats = {
    solved: problems.filter((p) => p.status === "solved").length,
    attempted: problems.filter((p) => p.status === "attempted").length,
    total: problems.length,
  };

  if (!user) return null; // Prevent flash

  return (
    <div style={styles.wrapper}>

      {/* TOP NAVBAR */}
      <nav style={styles.navbar}>
        <div style={styles.navLeft}>
          <motion.div style={styles.logo} whileHover={{ scale: 1.05 }}>
            NeatCode
          </motion.div>

          <NavLink text="Problems" active />
          <NavLink text="Profile" onClick={() => navigate("/profile")} />
        </div>

        <div style={styles.navRight}>
          {/* Search bar */}
          <div style={styles.searchBar}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              type="text"
              style={styles.searchInput}
              placeholder="Search Problems..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Avatar */}
          <UserAvatar name={user.name} />
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div style={styles.mainContent}>

        {/* Welcome */}
        <h1 style={styles.welcome}>
          Welcome back, <span style={{ color: "rgb(36,207,166)" }}>{user.name}</span> 👋
        </h1>

        {/* Stats (small inline version — clean for home page) */}
        <div style={styles.inlineStats}>
          <div style={styles.inlineStatBox}>
            <span style={styles.inlineStatNum}>{stats.solved}</span>
            <span style={styles.inlineStatLabel}>Solved</span>
          </div>
          <div style={styles.inlineStatBox}>
            <span style={{ ...styles.inlineStatNum, color: "#ff9500" }}>
              {stats.attempted}
            </span>
            <span style={styles.inlineStatLabel}>Attempted</span>
          </div>
          <div style={styles.inlineStatBox}>
            <span style={{ ...styles.inlineStatNum, color: "#999" }}>
              {stats.total}
            </span>
            <span style={styles.inlineStatLabel}>Total</span>
          </div>
        </div>

        {/* Filters */}
        <div style={styles.filtersSection}>
          <div style={styles.filterButtons}>
            <FilterBtn text="All" active={filter === "all"} click={() => setFilter("all")} />
            <FilterBtn text="Easy" active={filter === "easy"} click={() => setFilter("easy")} />
            <FilterBtn text="Medium" active={filter === "medium"} click={() => setFilter("medium")} />
            <FilterBtn text="Hard" active={filter === "hard"} click={() => setFilter("hard")} />
          </div>

          <div style={styles.resultCount}>{filteredProblems.length} problems</div>
        </div>

        {/* Problems Table */}
        <div style={styles.table}>
          {/* Header */}
          <div style={styles.tableHeader}>
            <div>Status</div>
            <div style={{ flex: 2 }}>Title</div>
            <div>Category</div>
            <div>Difficulty</div>
            <div>Acceptance</div>
          </div>

          {/* Rows */}
          {loading ? (
            [...Array(12)].map((_, i) => (
              <div key={i} style={styles.skeletonRow}></div>
            ))
          ) : filteredProblems.length === 0 ? (
            <div style={styles.empty}>No problems found</div>
          ) : (
            filteredProblems.map((p) => <ProblemRow key={p.id} p={p}   onClick={() => navigate(`/codeforproblm/${p.id}`)}  />)
          )}
        </div>
      </div>
    </div>
  );
}

/* COMPONENTS */
function NavLink({ text, active, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      style={{
        ...styles.navLink,
        ...(active ? styles.navActive : {}),
      }}
      whileHover={{ color: "rgb(36,207,166)" }}
    >
      {text}
    </motion.div>
  );
}

function UserAvatar({ name }) {
  const initials = name[0]?.toUpperCase();
  return (
    <motion.div style={styles.avatar} whileHover={{ scale: 1.1 }}>
      {initials}
    </motion.div>
  );
}

function FilterBtn({ text, active, click }) {
  return (
    <motion.button
      onClick={click}
      style={{
        ...styles.filterBtn,
        ...(active ? styles.filterBtnActive : {}),
      }}
      whileHover={{ scale: 1.07 }}
    >
      {text}
    </motion.button>
  );
}

function ProblemRow({ p,onClick }) {
  const diffColor =
    p.difficulty === "Easy"
      ? "#34c759"
      : p.difficulty === "Medium"
      ? "#ff9500"
      : "#ff3b30";

  const statusIcon =
    p.status === "solved" ? "✓" : p.status === "attempted" ? "○" : "";

  return (
    <motion.div
      style={styles.tableRow}
      onClick={onClick}
      whileHover={{ background: "rgba(36,207,166,0.03)" }}
    >
      <div style={{ color: diffColor, fontWeight: 700 }}>{statusIcon}</div>
      <div style={{ flex: 2 }}>{p.title}</div>
      <div>{p.category}</div>
      <div style={{ color: diffColor }}>{p.difficulty}</div>
      <div>{p.acceptance}</div>
    </motion.div>
  );
}

/* STYLES */
const styles = {
  wrapper: {
    background: "#0D0D0D",
    minHeight: "100vh",
    color: "white",
    fontFamily: "Inter",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "18px 40px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    position: "sticky",
    top: 0,
    background: "#0D0D0D",
    zIndex: 50,
  },

  navLeft: {
    display: "flex",
    gap: "30px",
    alignItems: "center",
  },

  logo: {
    fontSize: "22px",
    fontWeight: 700,
    color: "rgb(36,207,166)",
    cursor: "pointer",
  },

  navLink: { fontSize: "14px", color: "#bbb", cursor: "pointer" },
  navActive: { color: "rgb(36,207,166)", fontWeight: 600 },

  navRight: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },

  searchBar: {
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.06)",
    padding: "8px 14px",
    borderRadius: "30px",
    gap: "8px",
  },

  searchInput: {
    background: "transparent",
    border: "none",
    color: "white",
    outline: "none",
  },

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

  mainContent: {
    padding: "40px",
    maxWidth: "1350px",
    margin: "0 auto",
  },

  welcome: {
    fontSize: "28px",
    marginBottom: "20px",
  },

  inlineStats: {
    display: "flex",
    gap: "25px",
    marginBottom: "30px",
  },

  inlineStatBox: {
    background: "rgba(255,255,255,0.05)",
    padding: "16px 20px",
    borderRadius: "12px",
    textAlign: "center",
    minWidth: "110px",
  },

  inlineStatNum: {
    fontSize: "28px",
    fontWeight: 700,
  },

  inlineStatLabel: { color: "#aaa", fontSize: "13px" },

  filtersSection: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
  },

  filterButtons: {
    display: "flex",
    gap: "12px",
  },

  filterBtn: {
    padding: "7px 20px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid transparent",
    color: "#fff",
    cursor: "pointer",
    fontSize: "13px",
  },

  filterBtnActive: {
    background: "rgb(36,207,166)",
    color: "#0D0D0D",
  },

  resultCount: {
    color: "#888",
    fontSize: "13px",
  },

  table: {
    borderRadius: "10px",
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.05)",
  },

  tableHeader: {
    padding: "14px 20px",
    display: "grid",
    gridTemplateColumns: "80px 2fr 1fr 1fr 1fr",
    color: "#aaa",
    fontSize: "13px",
    fontWeight: 600,
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },

  tableRow: {
    padding: "14px 20px",
    display: "grid",
    gridTemplateColumns: "80px 2fr 1fr 1fr 1fr",
    borderBottom: "1px solid rgba(255,255,255,0.04)",
    alignItems: "center",
    cursor: "pointer",
  },

  skeletonRow: {
    height: "45px",
    background: "rgba(255,255,255,0.05)",
    margin: "4px 0",
    borderRadius: "6px",
  },

  empty: {
    padding: "40px",
    textAlign: "center",
    color: "#777",
  },
};
