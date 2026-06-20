import { useState, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";

export default function SystemInfo() {
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    invoke("get_system_info").then((data) => {
      setInfo(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <section className="card">
        <p className="description">Načítám informace z Rustu…</p>
      </section>
    );
  }

  const rows = [
    ["Operační systém", info.os],
    ["Architektura CPU", info.arch],
    ["Rodina OS", info.family],
    ["Název počítače", info.hostname],
  ];

  return (
    <section className="card">
      <h2>Systémové informace z Rustu</h2>
      <p className="description">
        Rust vrací strukturu <code>SystemInfo</code> serializovanou přes{" "}
        <code>serde_json</code> jako JSON objekt.
      </p>
      <table className="info-table">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <td>{label}</td>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
