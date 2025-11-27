import React, { useEffect, useState } from "react";
import axios from "axios";
import TypingText from "../components/TypingText"; // your typing animation component
import { color } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const navigate=useNavigate();
  const [user, setUser] = useState(null);
  const [solvedList, setSolvedList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch profile + solved problems
  useEffect(() => {
    const fetchData = async () => {
      try {
        // GET PROFILE
        const profileRes = await axios.get(
          "http://localhost:2130/user/getProfile",
          { withCredentials: true }
        );
         console.log(profileRes);
        setUser(profileRes.data);
           
        // GET SOLVED PROBLEMS DETAILS
        const solvedRes = await axios.get(
          "http://localhost:2130/admin/getSolvedProblems",
          { withCredentials: true }
        );

        setSolvedList(solvedRes.data.ProblemSolved);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
       // alert("Login First");
       navigate("/", { replace: true });

      }
    };

    fetchData();
  }, []);

  if (loading) return <h2 style={{ color: "white" }}>Loading Profile...</h2>;

  if (!user) return <h2 style={{ color: "white" }}>Unable to load profile.</h2>;

  const firstLetter = user.email.charAt(0).toUpperCase();

  // Delete Profile
  const handleDelete = async () => {
    const ok = window.confirm("Are you sure you want to delete your profile?");
    if (!ok) return;

    try {
      await axios.delete("http://localhost:2130/user/deleteprofile", {
        withCredentials: true,
      });

      alert("Profile Deleted");
      window.location.href = "/";
    } catch (err) {
      console.log(err);
      alert("Error deleting profile.");
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:2130/user/logout", {
        withCredentials: true,
      });
  
     // document.cookie = "token=; Max-Age=0; path=/;";
       localStorage.removeItem('neat-user');
       localStorage.clear();
       navigate("/", { replace: true });

    } catch (err) {
      console.log(err);
      alert("Logout failed");
    }
  };
  

  return (
    <div style={styles.container}>
      {/* Heading */}
      <h1 style={styles.heading}>
        <TypingText text={`${user.firstname}`} speed={40} />
      </h1>

      {/* User Card */}
      <div style={styles.card}>
        <div style={styles.avatar}>{firstLetter}</div>

        <div style={{ marginLeft: "15px" }}>
          <h2 style={styles.name}>{user.email.split("@")[0].toUpperCase()}</h2>
          <p style={styles.email}>{user.email}</p>

          <div style={styles.streakBox}>🔥 7 day streak</div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={styles.statsRow}>
        <div style={styles.statBox}>
          <h2 style={styles.statNumber}>{user.ProblemSolved.length}</h2>
          <p>Solved Problems</p>
        </div>

        <div style={styles.statBox}>
          <h2 style={styles.statNumber}>{solvedList.length}</h2>
          <p>Detailed Solved</p>
        </div>

        <div style={styles.statBox}>
          <h2 style={styles.statNumber}>{user.role}</h2>
          <p>User Role</p>
        </div>
      </div>

      {/* Solved Problems List */}
      <h2 style={{ color: "var(--mint)", marginTop: "20px" }}>
        Solved Problems
      </h2>

      <div style={styles.solvedList}>
        {solvedList.map((prob) => (
          <div key={prob._id} style={styles.problemItem}>
            <h3>{prob.title}</h3>
            <p>{prob.difficulty}</p>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div style={styles.btnRow}>
        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>

        <button style={styles.deleteBtn} onClick={handleDelete}>
          Delete Profile
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "25px", color: "white" ,backgroundColor:"black"},

  heading: {
    fontSize: "40px",
    marginBottom: "25px",
    fontWeight: "bold",
  },

  card: {
    display: "flex",
    background: "#111",
    padding: "20px",
    borderRadius: "15px",
    border: "2px solid var(--mint)",
    alignItems: "center",
  },

  avatar: {
    width: "70px",
    height: "70px",
    background: "rgb(36,207,166)",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "32px",
    fontWeight: "bold",
    color: "black",
  },

  name: {
    fontSize: "28px",
    color: "var(--mint)",
    marginBottom: 2,
  },

  email: {
    opacity: 0.7,
    marginBottom: 10,
  },

  streakBox: {
    background: "rgba(36,207,166,0.2)",
    padding: "6px 14px",
    borderRadius: "10px",
    color: "var(--mint)",
    width: "fit-content",
    fontWeight: "bold",
  },

  statsRow: {
    display: "flex",
    gap: "20px",
    marginTop: "25px",
  },

  statBox: {
    background: "#111",
    padding: "20px",
    borderRadius: "12px",
    flex: 1,
    textAlign: "center",
  },

  statNumber: {
    fontSize: "34px",
    color: "var(--mint)",
    fontWeight: "bold",
  },

  solvedList: {
    marginTop: "15px",
    background: "#111",
    padding: "15px",
    borderRadius: "12px",
  },

  problemItem: {
    padding: "12px 0",
    borderBottom: "1px solid #222",
  },

  btnRow: {
    display: "flex",
    gap: "15px",
    marginTop: "20px",
  },

  logoutBtn: {
    padding: "10px 20px",
    backgroundColor: "rgb(36,207,166)",
    borderRadius: "10px",
    fontWeight: "bold",
    border: "none",
    cursor: "pointer",
    color:"white"
  },

  deleteBtn: {
    padding: "10px 20px",
    background: "red",
    borderRadius: "10px",
    fontWeight: "bold",
    border: "none",
    cursor: "pointer",
    color: "white",
  },
};
