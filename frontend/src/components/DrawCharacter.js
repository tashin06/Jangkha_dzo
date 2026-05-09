import React, { useRef, useState } from "react";
import axios from "axios";

const DrawCharacter = () => {
  const canvasRef = useRef(null);
  const [rating, setRating] = useState(null);
  const [targetChar, setTargetChar] = useState("Ka");

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleSubmit = async () => {
    const canvas = canvasRef.current;
    const imageData = canvas.toDataURL("image/png");

    try {
      const res = await axios.post("http://localhost:5000/api/handwriting/evaluate", {
        imageData,
        target: targetChar,
      });

      setRating(res.data.rating);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const renderStars = () => {
    if (rating === null) return null;
    return (
      <div style={{ fontSize: "2rem", color: "#f7c948" }}>
        {"⭐".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </div>
    );
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2>Draw character: <span style={{ color: "green" }}>{targetChar}</span></h2>
      <canvas
        ref={canvasRef}
        width={200}
        height={200}
        style={{ border: "1px solid black", background: "#fff" }}
        onMouseDown={(e) => {
          const canvas = canvasRef.current;
          const ctx = canvas.getContext("2d");
          ctx.beginPath();
          canvas.addEventListener("mousemove", draw);
        }}
        onMouseUp={() => {
          const canvas = canvasRef.current;
          canvas.removeEventListener("mousemove", draw);
        }}
      />
      <div style={{ margin: "1rem" }}>
        <button onClick={handleSubmit}>Submit</button>
        <button onClick={clearCanvas} style={{ marginLeft: "1rem" }}>Clear</button>
      </div>
      {renderStars()}
    </div>
  );
};

function draw(e) {
  const canvas = e.target;
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#000";
  ctx.lineTo(x, y);
  ctx.stroke();
}

export default DrawCharacter;
