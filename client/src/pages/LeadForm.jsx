import { useState } from "react";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    setMsg(null);

    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Request failed");

      setMsg({ type: "success", text: `Saved ✅ Name: ${data.lead.name}, Phone: ${data.lead.phone}` });
      setName("");
      setPhone("");
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h1>Lead Form</h1>
      <p className="small">
        Enter a <strong>United States</strong> phone number (10 digits). Accepted examples:
        <code> (415) 555-1234</code> or <code> +14155551234</code>.
      </p>

      <form onSubmit={onSubmit} style={{ marginTop: 14, display: "grid", gap: 12 }}>
        <div>
          <label className="small">Name</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            required
          />
        </div>

        <div>
          <label className="small">US Phone</label>
          <input
            className="input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(415) 555-1234"
            required
          />
          <div className="small" style={{ marginTop: 6, opacity: 0.75 }}>
            Only US numbers are accepted by the backend validator.
          </div>
        </div>

        <button className="btn" disabled={loading}>
          {loading ? "Sending..." : "Submit"}
        </button>
      </form>

      {msg && (
        <div style={{ marginTop: 14 }} className="card">
          <strong>{msg.type === "success" ? "Success" : "Error"}</strong>
          <div className="small" style={{ marginTop: 6 }}>{msg.text}</div>
        </div>
      )}
    </div>
  );
}
