import React from "react";
import { motion } from "framer-motion";

const styles = {
  button: {
    padding: "6px 12px",
    fontSize: "13px",
    fontWeight: 500,
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  active: {
    backgroundColor: "rgba(36, 207, 166, 0.1)",
    color: "rgb(36,207,166)",
  },
  inactive: {
    backgroundColor: "transparent",
    color: "#666",
  },
};

// Media query styles for larger screens
const largeScreenStyles = {
  button: {
    padding: "8px 16px",
    fontSize: "14px",
    gap: "8px",
  },
};

export function TabButton({ text, active, onClick }) {
  const [isLargeScreen, setIsLargeScreen] = React.useState(window.innerWidth >= 768);

  React.useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const responsiveStyles = isLargeScreen ? {
    button: { ...styles.button, ...largeScreenStyles.button },
  } : styles;

  return (
    <motion.button
      style={{
        ...responsiveStyles.button,
        ...(active ? styles.active : styles.inactive),
      }}
      whileHover={{ 
        scale: 1.02, 
        backgroundColor: active ? "rgba(36, 207, 166, 0.1)" : "rgba(255, 255, 255, 0.05)",
        color: active ? "rgb(36,207,166)" : "#e5e5e5",
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      {text}
    </motion.button>
  );
}