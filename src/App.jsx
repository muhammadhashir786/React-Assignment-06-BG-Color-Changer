import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [bgColor, setBgColor] = useState("");

  useEffect(() => {
    document.body.style.backgroundColor = bgColor;
  }, [bgColor]);

  return (
    <div className="container">
      <h1>BG Color Changer</h1>
      <p>Click on a button to change background color using React!</p>

      <div className="btns">
        <div className="colors">
          <button className="btn-1" onClick={() => setBgColor("red")}>
            Red
          </button>
          <button className="btn-2" onClick={() => setBgColor("blue")}>
            Blue
          </button>
          <button className="btn-3" onClick={() => setBgColor("greenyellow")}>
            Green
          </button>
          <button className="btn-4" onClick={() => setBgColor("orange")}>
            Orange
          </button>
        </div>

        <div className="reset">
          <button className="btn-5" onClick={() => setBgColor("")}>
            Reset to Default
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
