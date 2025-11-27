import React, { useState, useEffect } from "react";

const TypingText = ({ text, speed = 40 }) => {
  const [content, setContent] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setContent(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span style={{ color: "rgb(36,207,166)" }}>
      {content}
      <span className="cursor">|</span>
    </span>
  );
};

export default TypingText;
