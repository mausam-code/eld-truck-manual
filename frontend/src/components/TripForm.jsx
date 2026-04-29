import { useState } from "react";
import axios from "axios";

export default function TripForm({ setData }) {
  const [form, setForm] = useState({
    origin: "",
    destination: "",
    cycle_used: 0
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isValidCoord = (value) => {
    return /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(value);
  };

  const handleSubmit = async () => {
    setError("");

    if (!isValidCoord(form.origin) || !isValidCoord(form.destination)) {
      setError("Use format: longitude,latitude");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/calculate-trip/`,
        form
      );

      setData(res.data);
    } catch (err) {
      setError("API error. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Trip Planner</h2>

      <input
        placeholder="Origin (lng,lat)"
        onChange={(e) => setForm({ ...form, origin: e.target.value })}
      />

      <input
        placeholder="Destination (lng,lat)"
        onChange={(e) => setForm({ ...form, destination: e.target.value })}
      />

      <input
        type="number"
        placeholder="Cycle Used (hrs)"
        onChange={(e) =>
          setForm({ ...form, cycle_used: Number(e.target.value) })
        }
      />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Calculating..." : "Calculate"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}