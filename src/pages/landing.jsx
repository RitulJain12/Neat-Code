import React from "react";
import Navbar from "../components/Navbar";
import TypingCode from "../components/Typing";
import Myanim from '../assets/myanimation';
import { motion, AnimatePresence } from "framer-motion";
import AuthPage from "./AuthPage";
const styles = {
    wrapper: {
      minHeight: "100vh",
      background: "#0D0D0D",
      color: "white",
      fontFamily: "Inter, sans-serif",
      position: "relative",
      overflow: "hidden",
    },
    greenBlur: {
      position: "absolute",
      width: "600px",
      height: "600px",
      background: "rgba(36,207,166,0.15)",
      filter: "blur(200px)",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      pointerEvents: "none",
      zIndex: 0,
    },
    
    main: {
      marginTop: "80px",
      display: "flex",
      justifyContent: "center",
      padding: "0 60px",
      alignItems: "flex-start",
      gap: "60px",
      position: "relative",
      zIndex: 1,
      flexWrap: "wrap",
    },
    left: { 
      width: "45%",
      display: "flex",
      justifyContent: "center",
      minWidth: "300px",
    },
    right: {
      width: "45%",
      display: "flex",
      justifyContent: "center",
      minWidth: "300px",
    },
  };
  
export default function Landing() {
  
  return (
    <div style={styles.wrapper}>
      <style>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        @media (max-width: 1024px) {
          .main-section {
            flex-direction: column !important;
            padding: 0 40px !important;
            gap: 40px !important;
          }
          .typing-box {
            width: 100% !important;
          }
        }
        
        @media (max-width: 768px) {
          .navbar {
            padding: 20px 30px !important;
          }
          .logo {
            font-size: 24px !important;
          }
          .menu {
            display: none !important;
          }
          .main-section {
            margin-top: 40px !important;
            padding: 0 20px !important;
          }
        }
      `}</style>
      
      {/* GREEN BLUR BACKGROUND */}
      <div style={styles.greenBlur} />

      {/* NAVBAR */}
      <Navbar onLoginClick={() => setOpenAuth(true)} />

   

      {/* MAIN SECTION */}
      <div style={styles.main} className="main-section">
        <div style={styles.left} className="typing-box">
          <Myanim/>
        </div>
        
        <div style={styles.right} className="typing-box">
          <TypingCode />
        </div>
      </div>
    </div>
  );
}

