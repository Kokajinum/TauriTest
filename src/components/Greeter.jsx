import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";

export default function Greeter() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const msg = await invoke("greet", { name });
    setMessage(msg);
  };

  return (
    <section className="card">
      <h2>Volání Rust příkazu</h2>
      <p className="description">
        Frontend zavolá Rust funkci přes <code>invoke("greet")</code> a dostane
        zpět string ze serveru.
      </p>
      <form onSubmit={handleSubmit} className="row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Zadej jméno..."
          autoFocus
        />
        <button type="submit">Pozdravit</button>
      </form>
      {message && <p className="result">{message}</p>}
    </section>
  );
}
