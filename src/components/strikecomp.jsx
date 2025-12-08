import React from "react";
import { motion } from "framer-motion";

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    flexWrap: "wrap",
  },
  label: {
    fontSize: "13px",
    color: "#666",
    fontWeight: 500,
  },
  indicators: {
    display: "flex",
    gap: "6px",
  },
  strike: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    border: "2px solid",
    transition: "all 0.3s ease",
  },
  strikeActive: {
    borderColor: "#ef4444",
    backgroundColor: "rgba(239, 68, 68, 0.2)",
  },
  strikeInactive: {
    borderColor: "#2a2a2a",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
};

// Media query styles for larger screens
const largeScreenStyles = {
  container: {
    gap: "12px",
  },
  label: {
    fontSize: "14px",
  },
  indicators: {
    gap: "8px",
  },
  strike: {
    width: "32px",
    height: "32px",
  },
};

export function StrikeIndicator({ strikes, maxStrikes = 3 }) {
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
    label: { ...styles.label, ...largeScreenStyles.label },
    indicators: { ...styles.indicators, ...largeScreenStyles.indicators },
    strike: { ...styles.strike, ...largeScreenStyles.strike },
  } : styles;

  const iconSize = isLargeScreen ? 16 : 14;

  return (
    <div style={responsiveStyles.container}>
      <span style={responsiveStyles.label}>Strikes:</span>
      <div style={responsiveStyles.indicators}>
        {Array.from({ length: maxStrikes }).map((_, i) => (
          <motion.div
            key={i}
            style={{
              ...responsiveStyles.strike,
              ...(i < strikes ? styles.strikeActive : styles.strikeInactive),
            }}
            animate={{
              scale: i < strikes ? [1, 1.2, 1] : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            <svg
              width={iconSize}
              height={iconSize}
              viewBox="0 0 24 24"
              fill={i < strikes ? "#ef4444" : "#3a3a3a"}
            >
              <path d="M12 23c-1.5-3-4-5-4-8 0-1.5.5-3 1.5-4C8 12 7 13.5 7 15c0 2-1.5 3.5-3 4 0-3 1-6 3-8 1.5-1.5 2-3 2-5 0 3 2 5 4 7 1 1 2 2.5 2 4 0 1.5-.5 3-1.5 4 1.5-1 2.5-2.5 2.5-4 0-1.5-.5-3-1.5-4 2 2 3 5 3 8-1.5-.5-3-2-3-4 0-1.5-1-3-2-4 0 2-1 3.5-2 5-.5.5-1 1.5-1 2.5 0 1.5.5 2.5 1 3.5z" />
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  );
}