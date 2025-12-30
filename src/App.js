import { useState } from "react";
import Display from "./components/Display";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <Display count={count} />

      <button onClick={increase} style={{ marginRight: "10px" }}>
        Tăng +
      </button>

      <button onClick={decrease}>
        Giảm -
      </button>
    </div>
  );
}

export default App;

