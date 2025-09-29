function TimerIndicator({ theme }) {
  const [color, setColor] = React.useState("green");

  React.useEffect(() => {
    const colors = ["green", "orange", "red", "blue"];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % colors.length;
      setColor(colors[index]);
    }, 1000); // change every 1s

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        background: theme.background,
        color: theme.color,
        padding: "20px",
        marginTop: "20px",
        borderRadius: "8px",
        border: `2px solid ${color}`,  
        textAlign: "center",
      }}
    >
      <h3>Timer-based Color Indicator</h3>
      <p style={{ color }}>Current Color: {color}</p>
    </div>
  );
}
