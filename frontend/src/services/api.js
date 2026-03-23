import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

export const getSignals = () => API.get("/signals");

export const activateEmergency = (ambulanceData) =>
  API.post("/ambulance/activate", ambulanceData);