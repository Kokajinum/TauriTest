import { useState } from "react";
import Greeter from "./components/Greeter.jsx";
import SystemInfo from "./components/SystemInfo.jsx";
import Counter from "./components/Counter.jsx";

const TABS = [
  { id: "greet", label: "Pozdrav" },
  { id: "system", label: "Systém" },
  { id: "counter", label: "Počítadlo" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("greet");

  return (
    <div className="app">
      <header>
        <h1>TauriTest</h1>
        <p>React + Rust + Tauri v2</p>
      </header>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main>
        {activeTab === "greet" && <Greeter />}
        {activeTab === "system" && <SystemInfo />}
        {activeTab === "counter" && <Counter />}
      </main>
    </div>
  );
}
