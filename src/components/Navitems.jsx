import { motion } from "framer-motion";

export default function NavItem({ text }) {
  return (
    <motion.div
      style={styles.navItem}
      whileHover={{ 
        scale: 1.05,
        backgroundColor: "rgba(36,207,166,0.1)",
        border: "1px solid rgba(36,207,166,0.4)"
      }}
      whileTap={{ scale: 0.95 }}
    >
      {text}
    </motion.div>
  );
}

const styles = {
  navItem: {
    padding: "10px 18px",
    borderRadius: "50px",
    border: "1px solid rgba(255,255,255,0.08)",
    cursor: "pointer",
    fontSize: "17px",
    transition: "all 0.3s ease",
  },
};