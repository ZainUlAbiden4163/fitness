import axios from "axios";

const BASE_URL = "https://muscle-visualizer-api.onrender.com";

const api = axios.create({
  baseURL: BASE_URL,
});

// Helper function
const extractData = (data) => {
  if (data && data.success && data.data) {
    return data.data;
  }
  if (data && data.detail) {
    throw new Error(typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail));
  }
  return data;
};

const normalizeExercise = (d) => {
  if (!d) return d;
  
  // Robust image selection
  let image = d.imageUrl || d.gifUrl;
  if (!image && d.imageUrls) {
    image = d.imageUrls["480p"] || d.imageUrls["360p"] || d.imageUrls["720p"] || Object.values(d.imageUrls)[0];
  }

  return {
    ...d,
    imageUrl: image,
    bodyPart: Array.isArray(d.bodyParts) ? d.bodyParts.join(", ") : d.bodyPart || "",
    target: Array.isArray(d.targetMuscles) ? d.targetMuscles.join(", ") : d.target || "",
    equipment: Array.isArray(d.equipments) ? d.equipments.join(", ") : d.equipment || "",
    secondaryMuscles: d.secondaryMuscles || [],
    instructions: d.instructions || [],
  };
};

// ============ MUSCLE VISUALIZATION ============

// Available muscles list
export const getMuscles = async () => {
  const res = await api.get("/api/v1/muscles");
  return extractData(res.data);
};

// Muscle highlight image
export const visualizeMuscles = async (muscles, color = "#FF0000") => {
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
  const params = {
    targetMuscles,
    targetMusclesColor,
  };
  if (secondaryMuscles) {
    params.secondaryMuscles = secondaryMuscles;
    params.secondaryMusclesColor = secondaryMusclesColor;
  }
  const res = await api.get("/api/v1/visualize/workout", {
    params,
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
  const data = extractData(res.data);
  return Array.isArray(data) ? data.map(normalizeExercise) : data;
};

export const getExerciseById = async (exercise_id) => {
  const raw = await api.get(`/api/v1/edb/exercises/${exercise_id}`);
  return normalizeExercise(extractData(raw.data));
};
