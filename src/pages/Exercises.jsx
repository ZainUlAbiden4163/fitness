import { useState, useEffect } from "react";
import { searchExercises, getExercises, getEdbMuscles, getEquipments, getExerciseById } from "../api/api";
import Spinner from "../ui/Spinner";
import Badge from "../ui/Badge";

// ─── Exercise Detail Modal ───────────────────────────────────────────────────
const ExerciseModal = ({ exercise, onClose }) => {
  if (!exercise) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {exercise._loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Spinner size="lg" />
            <p className="text-zinc-500 text-sm">Loading exercise details...</p>
          </div>
        ) : (
        <>
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-zinc-100">
          <div>
            <h2 className="text-xl font-black text-zinc-900 capitalize">{exercise.name}</h2>
            <div className="flex flex-wrap gap-2 mt-2">
              {exercise.bodyPart && <Badge variant="info">{exercise.bodyPart}</Badge>}
              {exercise.target && <Badge variant="success">{exercise.target}</Badge>}
              {exercise.equipment && <Badge variant="default">{exercise.equipment}</Badge>}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-zinc-100 transition-all text-zinc-400 hover:text-zinc-900"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* GIF */}
        {exercise.imageUrl && (
          <div className="flex justify-center bg-zinc-50 p-6">
            <img
              src={exercise.imageUrl}
              alt={exercise.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/600x400/f4f4f5/71717a?text=Exercise+Image+Unavailable";
              }}
              className="rounded-2xl max-h-64 object-contain"
            />
          </div>
        )}

        <div className="p-6 space-y-5">
          {/* Secondary Muscles */}
          {exercise.secondaryMuscles?.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-zinc-700 mb-2">Secondary Muscles</h3>
              <div className="flex flex-wrap gap-2">
                {exercise.secondaryMuscles.map((m) => (
                  <Badge key={m} variant="warning">{m}</Badge>
                ))}
              </div>
            </div>
          )}

          {/* Instructions */}
          {exercise.instructions?.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-zinc-700 mb-3">Instructions</h3>
              <ol className="space-y-2">
                {exercise.instructions.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-zinc-600">
                    <span className="flex-shrink-0 w-6 h-6 bg-zinc-900 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
        </>
        )}
      </div>
    </div>
  );
};

// ─── Exercise Card ───────────────────────────────────────────────────────────
const ExerciseCard = ({ exercise, onClick }) => (
  <div
    onClick={() => onClick(exercise)}
    className="bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer overflow-hidden group"
  >
    <div className="bg-zinc-50 flex items-center justify-center h-44 overflow-hidden">
      {exercise.imageUrl ? (
        <img
          src={exercise.imageUrl}
          alt={exercise.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/400x400/f4f4f5/71717a?text=No+Image";
          }}
          className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <span className="text-4xl">🏋️</span>
      )}
    </div>
    <div className="p-4">
      <h3 className="font-bold text-zinc-900 capitalize text-sm mb-2 line-clamp-2">
        {exercise.name}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {exercise.bodyPart && <Badge variant="info">{exercise.bodyPart}</Badge>}
        {exercise.target && <Badge variant="success">{exercise.target}</Badge>}
        {exercise.equipment && <Badge variant="default">{exercise.equipment}</Badge>}
      </div>
    </div>
  </div>
);

// ─── Main Page ───────────────────────────────────────────────────────────────
const Exercises = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [exercises, setExercises] = useState([]);
  const [muscles, setMuscles] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [selectedMuscle, setSelectedMuscle] = useState("");
  const [selectedEquipment, setSelectedEquipment] = useState("");
  const [selectedBodyPart, setSelectedBodyPart] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const bodyParts = ["back", "cardio", "chest", "lower arms", "lower legs", "neck", "shoulders", "upper arms", "upper legs", "waist"];

  const handleExerciseClick = async (exercise) => {
    // If exercise already has full details, show it directly
    if (exercise.instructions || exercise.targetMuscles || exercise.equipments) {
      setSelectedExercise(exercise);
      return;
    }
    // Otherwise fetch full details by exerciseId
    if (exercise.exerciseId) {
      setLoadingDetail(true);
      setSelectedExercise({ ...exercise, _loading: true });
      try {
        const fullExercise = await getExerciseById(exercise.exerciseId);
        setSelectedExercise(fullExercise);
      } catch (err) {
        console.error("Failed to load exercise details:", err);
        setSelectedExercise(exercise); // Show what we have
      } finally {
        setLoadingDetail(false);
      }
    } else {
      setSelectedExercise(exercise);
    }
  };

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const [m, e] = await Promise.all([getEdbMuscles(), getEquipments()]);
        setMuscles(m || []);
        setEquipments(e || []);
        // Trigger initial search
        handleSearch();
      } catch (err) {
        console.error("Failed to load filters:", err);
        handleSearch(); // Still try to load exercises
      }
    };
    loadFilters();
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    setHasSearched(true);
    try {
      let data = [];
      if (searchQuery.trim()) {
        data = await getExercises(searchQuery.trim());
      } else {
        data = await getExercises();
      }

      if (selectedMuscle) {
        const targetMuscleLower = selectedMuscle.toLowerCase();
        data = data.filter((e) => {
          const targetMatch = e.target?.toLowerCase().includes(targetMuscleLower);
          const secondaryMatch = e.secondaryMuscles?.some(m => m.toLowerCase().includes(targetMuscleLower));
          return targetMatch || secondaryMatch;
        });
      }
      if (selectedEquipment) {
        const eqLower = selectedEquipment.toLowerCase();
        data = data.filter((e) =>
          e.equipment?.toLowerCase().includes(eqLower)
        );
      }
      if (selectedBodyPart) {
        const bpLower = selectedBodyPart.toLowerCase();
        data = data.filter((e) =>
          e.bodyPart?.toLowerCase().includes(bpLower)
        );
      }

      setExercises(data);
    } catch (err) {
      console.error("Search failed:", err);
      setExercises([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSearchQuery("");
    setSelectedMuscle("");
    setSelectedEquipment("");
    setSelectedBodyPart("");
    setExercises([]);
    setHasSearched(false);
  };

  return (
    <div className="space-y-8 pb-16">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-zinc-900">Exercise Search</h1>
        <p className="text-zinc-500 mt-1">Search and filter thousands of exercises</p>
      </div>

      {/* Search + Filters */}
      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 space-y-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search exercises (e.g. bench press, squat...)"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all"
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={loading}
            className="bg-zinc-900 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-zinc-700 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Search
          </button>
          {hasSearched && (
            <button
              onClick={handleClear}
              className="bg-zinc-100 text-zinc-700 px-4 py-3 rounded-xl font-semibold text-sm hover:bg-zinc-200 active:scale-95 transition-all"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            value={selectedMuscle}
            onChange={(e) => setSelectedMuscle(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-700 outline-none focus:ring-2 focus:ring-zinc-900 transition-all cursor-pointer capitalize"
          >
            <option value="">💪 All Muscles</option>
            {muscles.map((m, i) => (
              <option key={typeof m === "object" ? JSON.stringify(m) + i : m + i} value={typeof m === "object" ? m.name || m.id || i : m}>
                {typeof m === "object" ? m.name || m.id : m}
              </option>
            ))}
          </select>

          <select
            value={selectedEquipment}
            onChange={(e) => setSelectedEquipment(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-700 outline-none focus:ring-2 focus:ring-zinc-900 transition-all cursor-pointer"
          >
            <option value="">🏋️ All Equipment</option>
            {equipments.map((eq, i) => (
              <option key={typeof eq === "object" ? JSON.stringify(eq) + i : eq + i} value={typeof eq === "object" ? eq.name || eq.id || i : eq}>
                {typeof eq === "object" ? eq.name || eq.id : eq}
              </option>
            ))}
          </select>

          <select
            value={selectedBodyPart}
            onChange={(e) => setSelectedBodyPart(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-700 outline-none focus:ring-2 focus:ring-zinc-900 transition-all cursor-pointer capitalize"
          >
            <option value="">🫀 All Body Parts</option>
            {bodyParts.map((bp) => (
              <option key={bp} value={bp}>{bp}</option>
            ))}
          </select>
        </div>
      </div>

      {/* States */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <Spinner size="lg" />
          <p className="text-zinc-500 text-sm">Searching exercises...</p>
        </div>
      )}

      {!loading && hasSearched && exercises.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <span className="text-5xl">🤔</span>
          <p className="text-zinc-700 font-semibold">No exercises found</p>
          <p className="text-zinc-400 text-sm">Try a different search term or remove some filters</p>
        </div>
      )}

      {!loading && !hasSearched && (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <span className="text-5xl">🔍</span>
          <p className="text-zinc-700 font-semibold">Start searching!</p>
          <p className="text-zinc-400 text-sm">Enter a keyword or apply filters and hit Search</p>
        </div>
      )}

      {!loading && exercises.length > 0 && (
        <div>
          <p className="text-sm text-zinc-500 mb-4">
            Found <span className="font-bold text-zinc-900">{exercises.length}</span> exercises
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {exercises.map((exercise, index) => (
              <ExerciseCard
                key={exercise.exerciseId || exercise.id || exercise.name + index}
                exercise={exercise}
                onClick={handleExerciseClick}
              />
            ))}
          </div>
        </div>
      )}

      <ExerciseModal
        exercise={selectedExercise}
        onClose={() => setSelectedExercise(null)}
      />
    </div>
  );
};

export default Exercises;
