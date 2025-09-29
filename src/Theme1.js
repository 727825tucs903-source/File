import React from "react";
import UserCard from "./Theme";
import { useState ,useEffect} from "react";


const lightTheme = {
  background: "#ffffff",
  color: "#000000",
};

const darkTheme = {
  background: "#222222",
  color: "#ffffff",
};
function TimerIndicator({ theme }) {
  const [color, setColor] = useState("green");

  useEffect(() => {
    const colors = ["green", "orange", "red", "blue"];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % colors.length;
      setColor(colors[index]);
    }, 1000); // change every 1s

    return () => clearInterval(interval);
  }, []);

}

export default function Theme1() {
  const [isDark, setIsDark] = useState(false);

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <div
      style={{
        background: theme.background,
        color: theme.color,
        minHeight: "100vh",
        padding: "20px",
        transition: "all 0.3s ease",
      }}
    >
      <h1>Theme + Timer Demo</h1>
      <button
        onClick={() => setIsDark((prev) => !prev)}
        style={{
          padding: "10px 20px",
          margin: "10px 0",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
          background: isDark ? "#555" : "#ddd",
          color: isDark ? "#fff" : "#000",
        }}
      >
        Toggle to {isDark ? "Light" : "Dark"} Theme
      </button>

      {/* Timer component */}
      <TimerIndicator theme={theme} />
    </div>
  );
}
