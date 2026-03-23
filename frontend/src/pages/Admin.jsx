import React, { useEffect, useState } from "react";
import axios from "axios";

const Admin = () => {
  const [signals, setSignals] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/signals")
      .then(res => setSignals(res.data));
  }, []);

  const changeStatus = async (id, status) => {
    await axios.put(`http://localhost:8080/api/signals/${id}`, {
      currentStatus: status
    });
  };

  return (
    <div>
      <h2>Admin Panel</h2>

      {signals.map(signal => (
        <div key={signal.id}>
          {signal.locationName}
          <button onClick={() => changeStatus(signal.id, "GREEN")}>Green</button>
          <button onClick={() => changeStatus(signal.id, "RED")}>Red</button>
        </div>
      ))}
    </div>
  );
};

export default Admin;