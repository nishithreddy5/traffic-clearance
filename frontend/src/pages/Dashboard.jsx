import React, { useEffect, useState } from "react";
import axios from "axios";
import SignalCard from "../components/SignalCard";
import MapView from "../components/MapView";
import AmbulanceControl from "../components/AmbulanceControl";

const Dashboard = () => {
  const [signals, setSignals] = useState([]);

  const fetchSignals = async () => {
    const res = await axios.get("http://localhost:8080/api/signals");
    setSignals(res.data);
  };

  useEffect(() => {
    fetchSignals();
  }, []);

  return (
    <div>
      <h1>🚦 Smart Traffic Clearance System</h1>

      <AmbulanceControl refresh={fetchSignals} />

      <MapView signals={signals} />

      <div className="grid">
        {signals.map((s) => (
          <SignalCard key={s.id} signal={s} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;