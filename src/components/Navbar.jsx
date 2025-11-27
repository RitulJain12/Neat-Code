import { motion } from "framer-motion";
import NavItem from "./Navitems";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();   // ✅ FIXED

  return (
    <nav style={styles.navbar} className="navbar">
      <motion.div 
        style={styles.logo}
        className="logo"
        whileHover={{ 
          scale: 1.05, 
          backgroundColor: "rgba(36,207,166,0.1)",
          border: "1px solid rgba(36,207,166,0.4)"
        }}
        whileTap={{ scale: 0.95 }}
      >
        <span style={styles.span}>Neat</span> Code
      </motion.div>

      <div style={styles.menu} className="menu">
        <NavItem text="Home" />
        <NavItem text="Features" />
        <NavItem text="About" />
        <NavItem text="Pricing" />
      </div>

      <motion.button
        style={styles.loginBtn}
        onClick={() => navigate("/auth")}    // ✅ Works now
        whileHover={{ scale: 1.05 }}
      >
        Login
      </motion.button>
    </nav>
  );
}


const styles = {
    span:{
  color:"rgb(36,207,166)"
    },
  navbar: {
    padding: "20px 60px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 2,
    position: "relative",
  },
  logo: {
    fontSize: "30px",
    fontWeight: 700,
    padding: "10px 16px",
    borderRadius: "50px",
    border: "1px solid rgba(255,255,255,0.08)",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  menu: {
    display: "flex",
    gap: "18px",
    alignItems: "center",
  },
  loginBtn: {
    padding: "12px 26px",
    background: "rgb(36,207,166)",
    borderRadius: "50px",
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    color: "black",
    fontSize: "16px",
    transition: "all 0.3s ease",
  },
};