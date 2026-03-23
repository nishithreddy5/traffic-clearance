import React, { useEffect, useState } from "react";
import SignalLight from "./SignalLight";
import socket from "../services/socket";

const SignalCard = ({ signal }) => {
  const [status, setStatus] = useState(signal.currentStatus);

  useEffect(() => {
    socket.on("signalUpdate", (data) => {
      if (data.id === signal.id) {
        setStatus(data.currentStatus);
      }
    });

    return () => socket.off("signalUpdate");
  }, [signal.id]);

  return (
    <div className="card">
      <h3>{signal.locationName}</h3>
      <SignalLight status={status} />
    </div>
  );
};

export default SignalCard;