import React, { useState } from "react";
import axios from "axios";

const AmbulanceControl = ({ refresh }) => {
  const [ambulanceId, setAmbulanceId] = useState("");

  const activate = async () => {
    await axios.post("http://localhost:8080/api/ambulance/activate", {
      ambulanceId,
    });

    alert("Emergency Activated 🚑");
    refresh();
  };

  return (
    <div className="control-box">
      <input
        placeholder="Ambulance ID"
        value={ambulanceId}
        onChange={(e) => setAmbulanceId(e.target.value)}
      />
      <button onClick={activate}>Activate Clearance</button>
    </div>
  );
};

export default AmbulanceControl;