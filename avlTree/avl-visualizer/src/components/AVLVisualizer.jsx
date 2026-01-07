import React, { useRef, useState } from "react";
import { AVL } from "./AVLLogic";

export default function AVLVisualizer() {
  const [value, setValue] = useState("");
  const [logs, setLogs] = useState([]);

  const avl = useRef(new AVL(msg =>
    setLogs(prev => [msg, ...prev])
  ));

  const canvasRef = useRef(null);

  const redraw = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, 1100, 520);
    if (avl.current.root)
      drawNode(ctx, avl.current.root, 550, 70, 240);
  };

  const drawNode = (ctx, node, x, y, gap) => {
    if (node.left) {
      drawLine(ctx, x, y, x - gap, y + 100);
      drawNode(ctx, node.left, x - gap, y + 100, gap / 1.7);
    }
    if (node.right) {
      drawLine(ctx, x, y, x + gap, y + 100);
      drawNode(ctx, node.right, x + gap, y + 100, gap / 1.7);
    }
    drawCircle(ctx, x, y, node.value);
  };

  const drawCircle = (ctx, x, y, v) => {
    const gradient = ctx.createRadialGradient(x, y, 6, x, y, 30);
    gradient.addColorStop(0, "#e0f2fe");
    gradient.addColorStop(1, "#3b82f6");

    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.shadowColor = "#3b82f6";
    ctx.shadowBlur = 12;
    ctx.fill();

    ctx.lineWidth = 3;
    ctx.strokeStyle = "#1e40af";
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 15px Inter";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(v, x, y);
  };

  const drawLine = (ctx, x1, y1, x2, y2) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#6366f1";
    ctx.stroke();
  };

  const insert = () => {
    if (!value) return;
    setLogs([]);
    avl.current.insert(Number(value));
    redraw();
    setValue("");
  };

  const remove = () => {
    if (!value) return;
    setLogs([]);
    avl.current.delete(Number(value));
    redraw();
    setValue("");
  };

  const clear = () => {
    avl.current.clear();
    setLogs([]);
    redraw();
  };

  return (
    <div className="container">
      <h1>AVL Tree Visualizer</h1>

      <div className="control-panel">
        <input
          type="number"
          placeholder="Enter value"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        <button className="insert" onClick={insert}>Insert</button>
        <button className="delete" onClick={remove}>Delete</button>
        <button className="clear" onClick={clear}>Clear</button>
      </div>

      <div className="layout">
        <canvas ref={canvasRef} width="1100" height="520" />

        <div className="rotation-panel">
          <h3>Rotations Happened</h3>
          {logs.length === 0
            ? <p>No rotation</p>
            : <ul>{logs.map((l, i) => <li key={i}>{l}</li>)}</ul>}
        </div>
      </div>
    </div>
  );
}
