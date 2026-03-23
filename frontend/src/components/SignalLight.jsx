import React from "react";
import "./signal.css";

const SignalLight = ({ status }) => {
  return (
    <div className="traffic-light">
      <div className={`light red ${status === "RED" ? "active" : ""}`} />
      <div className={`light yellow ${status === "YELLOW" ? "active" : ""}`} />
      <div className={`light green ${status === "GREEN" ? "active" : ""}`} />
    </div>
  );
};

export default SignalLight;