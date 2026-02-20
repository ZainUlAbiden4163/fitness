import axios from "axios";

const BASE_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: BASE_URL,
});

// Helper function
const extractData = (data) => {
  if (data && data.success && data.data) {
    return data.data;
  }
  return data;
};

// ============ MUSCLE VISUALIZATION ============

// Available muscles list
export const getMuscles = async () => {
  const res = await api.get("/api/v1/muscles");
  return extractData(res.data);
};

// Muscle highlight image
export const visualizeMuscles = async (muscles, color = "FF0000") => {
  const res = await api.get("/api/v1/visualize/muscles", {
    params: { muscles, color },
    responseType: "blob",
  });
  return URL.createObjectURL(res.data);
};

// Heatmap image
export const visualizeHeatmap = async (muscles, colors) => {
  const res = await api.get("/api/v1/visualize/heatmap", {
    params: { muscles, colors },
    responseType: "blob",
  });
  return URL.createObjectURL(res.data);
};

// Workout visualization
export const visualizeWorkout = async (
  targetMuscles,
  targetMusclesColor,
  secondaryMuscles,
  secondaryMusclesColor
) => {
  const res = await api.get("/api/v1/visualize/workout", {
    params: {
      targetMuscles,
      targetMusclesColor,
      secondaryMuscles,
      secondaryMusclesColor,
    },
    responseType: "blob",
  });
  return URL.createObjectURL(res.data);
};

// ============ EXERCISE DB ============

export const getEdbMuscles = async () => {
  const res = await api.get("/api/v1/edb/muscles");
  return extractData(res.data);
};

export const getEquipments = async () => {
  const res = await api.get("/api/v1/edb/equipments");
  return extractData(res.data);
};

export const getExerciseTypes = async () => {
  const res = await api.get("/api/v1/edb/exercisetypes");
  return extractData(res.data);
};

export const searchExercises = async (search) => {
  const res = await api.get("/api/v1/edb/exercises/search", {
    params: { search },
  });
  return extractData(res.data);
};

export const getExercises = async (name, keywords) => {
  const res = await api.get("/api/v1/edb/exercises", {
    params: { name, keywords },
  });
  return extractData(res.data);
};

export const getExerciseById = async (exercise_id) => {
  const res = await api.get(`/api/v1/edb/exercises/${exercise_id}`);
  return extractData(res.data);
};
