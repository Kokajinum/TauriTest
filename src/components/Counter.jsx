import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";

export default function Counter() {
  const [count, setCount] = useState(0);

  const call = async (cmd) => {
    const next = await invoke(cmd);
    setCount(next);
  };

  return (
    <section className="card">
      <h2>Stavové počítadlo v Rustu</h2>
      <p className="description">
        Hodnota žije jako <code>Mutex&lt;i32&gt;</code> v Rust procesu. Stav
        přežije překreslení Reactu — resetuje se jen při zavření aplikace.
      </p>
      <div className="counter">
        <button onClick={() => call("decrement")}>−</button>
        <span className="count">{count}</span>
        <button onClick={() => call("increment")}>+</button>
      </div>
      <button className="reset-btn" onClick={() => call("reset")}>
        Resetovat
      </button>
    </section>
  );
}
