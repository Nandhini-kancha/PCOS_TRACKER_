import axios from "axios";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Dashboard from "./pages/Dashboard";
// import ExercisePage from "./pages/ExercisePage";

// Backend API for Node/Express
const API = axios.create({ baseURL: "http://localhost:5000/api" });

// Python AI API for FastAPI
const PYTHON_API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json"  // ✅ fix the typo (was "application\json")
  }
});



// Add token to Node/Express requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && token !== "null" && token !== "undefined") {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle unauthorized responses
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("Unauthorized → logging out");
      localStorage.removeItem("token");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

// Auth routes
export const loginUser = (credentials) => API.post("/auth/login", credentials);
export const registerUser = (data) => API.post("/auth/register", data);

// Symptom routes
export const saveSymptom = (data) => API.post("/symptoms", data);
export const getSymptoms = () => API.get("/symptoms");
export const deleteSymptom = (id) => API.delete(`/symptoms/${id}`);

// Cycle routes
export const saveCycle = (data) => API.post("/cycle", data);
export const getCycle = () => API.get("/cycle");

export const getFoodRecommendation = (data) => {
  return PYTHON_API.post("/food_recommendation", data);
};

export const saveExerciseProgress = (data) =>
  API.post("/exercise/progress", data);

export const getExerciseProgress = () =>
  API.get("/exercise/progress");

// Prediction route
export const getPrediction = (data) => {
  const payload = {
  age: Number(data.age),
  bmi: Number(data.bmi),
  cycle_length: Number(data.cycle_length),
  weight_gain: Number(data.weight_gain),
  hair_growth: Number(data.hair_growth),
  skin_darkening: Number(data.skin_darkening),
  hair_loss: Number(data.hair_loss),
  pimples: Number(data.pimples),
  fast_food: Number(data.fast_food),
  exercise: Number(data.exercise)
};

  // Validate input
  for (const key in payload) {
    if (
      payload[key] === null ||
      payload[key] === undefined ||
      Number.isNaN(payload[key])
    ) {
      console.error("INVALID FIELD:", key, payload[key]);
      throw new Error(`Invalid input: ${key}`);
    }
  }

  console.log("SENDING:", payload); 
  return PYTHON_API.post("/predict", payload); 
};
export default API;