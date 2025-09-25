import { useState } from "react";

function ColorTodo() {
  const [input, setInput] = useState(""); 
  const [colors, setColors] = useState([]); 
  const [bgColor, setBgColor] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") return;
    setColors([...colors, input.trim()]);
    setInput(""); 
  };

  return (
    <div

    >
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter color name"
      />
      <button onClick={handleAdd}>Add Color</button>

      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        {colors.map((c, index) => (
          <div
            key={index}
            onClick={() => setBgColor(c)} 
            style={{
              cursor: "pointer",
              padding: "10px 20px",
              background: c,
              color: "white",
              borderRadius: "8px",
            }}
          >
            {c}
          </div>
        ))}
      </div>

          <div
      style={{
        height: "400px",
        width: "800px",
        margin: "50px",
        background: bgColor,
        padding: "20px",
      }}
    ></div>
    </div>
  );
}

export default ColorTodo;
