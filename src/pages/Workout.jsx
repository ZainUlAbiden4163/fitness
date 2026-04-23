import { useState, useEffect } from "react";
import { getMuscles, visualizeWorkout } from "../api/api";
import Spinner from "../ui/Spinner";

const PRESET_COLORS = [
  "#FF0000", "#FF6B00", "#FFCC00", "#00C853",
  "#2196F3", "#9C27B0", "#FF4081", "#00BCD4"
];

const MuscleSelector = ({ title, description, selectedMuscles, onToggle, onClear, availableMuscles, loadingMuscles, color, onColorChange, accentColor }) => (
  <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 space-y-4">
    {/* Header */}
    <div className="flex items-start justify-between">
      <div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
          <h2 className="text-sm font-bold text-zinc-900">{title}</h2>
          {selectedMuscles.length > 0 && (
            <span className="bg-zinc-900 text-white text-xs px-2 py-0.5 rounded-full">
              {selectedMuscles.length}
            </span>
          )}
        </div>
        <p className="text-xs text-zinc-400 mt-0.5 ml-5">{description}</p>
      </div>
      {selectedMuscles.length > 0 && (
        <button
          onClick={onClear}
          className="text-xs text-zinc-400 hover:text-zinc-700 transition-colors"
        >
          Clear
        </button>
      )}
    </div>

    {/* Color Picker */}
    <div className="flex items-center gap-3">
      <input
        type="color"
        value={color}
        onChange={(e) => onColorChange(e.target.value)}
        className="w-10 h-10 rounded-xl border border-zinc-200 cursor-pointer p-0.5"
      />
      <span className="text-xs text-zinc-500 font-medium">{color.toUpperCase()}</span>
      <div className="flex gap-1.5 ml-auto flex-wrap">
        {PRESET_COLORS.map((c) => (
          <button
            key={c}
            onClick={() => onColorChange(c)}
            style={{ backgroundColor: c }}
            className={`w-6 h-6 rounded-full border-2 transition-all ${
              color === c ? "border-zinc-900 scale-110" : "border-transparent"
            }`}
          />
        ))}
      </div>
    </div>

    {/* Muscles */}
    {loadingMuscles ? (
      <Spinner size="md" className="py-4" />
    ) : (
      <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1">
        {availableMuscles.map((muscle, i) => {
          const name = typeof muscle === "object" ? muscle.name || muscle : muscle;
          const isSelected = selectedMuscles.includes(name);
          return (
            <button
              key={name + i}
              onClick={() => onToggle(name)}
              style={isSelected ? { backgroundColor: color } : {}}
              className={`
                px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-150 capitalize
                ${isSelected
                  ? "text-white shadow-sm"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }
              `}
            >
              {name}
            </button>
          );
        })}
      </div>
    )}

    {/* Selected list */}
    {selectedMuscles.length > 0 && (
      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-zinc-100">
        {selectedMuscles.map((m) => (
          <span
            key={m}
            className="inline-flex items-center gap-1 bg-zinc-50 border border-zinc-200 text-zinc-600 text-xs px-2.5 py-1 rounded-full capitalize"
          >
            {m}
            <button
              onClick={() => onToggle(m)}
              className="text-zinc-400 hover:text-zinc-700"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    )}
  </div>
);

const Workout = () => {
  const [availableMuscles, setAvailableMuscles] = useState([]);
  const [loadingMuscles, setLoadingMuscles] = useState(true);
  const [targetMuscles, setTargetMuscles] = useState([]);
  const [targetColor, setTargetColor] = useState("#FF0000");
  const [secondaryMuscles, setSecondaryMuscles] = useState([]);
  const [secondaryColor, setSecondaryColor] = useState("#2196F3");
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMuscles = async () => {
      try {
        const data = await getMuscles();
        setAvailableMuscles(data || []);
      } catch (err) {
        console.error("Failed to load muscles:", err);
      } finally {
        setLoadingMuscles(false);
      }
    };
    fetchMuscles();
  }, []);

  const toggleTarget = (muscle) => {
    setTargetMuscles((prev) =>
      prev.includes(muscle) ? prev.filter((m) => m !== muscle) : [...prev, muscle]
    );
  };

  const toggleSecondary = (muscle) => {
    setSecondaryMuscles((prev) =>
      prev.includes(muscle) ? prev.filter((m) => m !== muscle) : [...prev, muscle]
    );
  };

  const handleVisualize = async () => {
    if (targetMuscles.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const url = await visualizeWorkout(
        targetMuscles.join(","),
        targetColor,
        secondaryMuscles.join(","),
        secondaryColor
      );
      setImageUrl(url);
    } catch (err) {
      setError("Failed to generate workout visualization. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setTargetMuscles([]);
    setSecondaryMuscles([]);
    setImageUrl(null);
    setError(null);
  };

  return (
    <div className="space-y-8 pb-16">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-zinc-900">Workout Visualizer</h1>
        <p className="text-zinc-500 mt-1">Visualize primary and secondary muscle activation for your workout</p>
      </div>

      {/* Info Banner */}
      <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 flex gap-3 items-start">
        <span className="text-xl">💡</span>
        <div>
          <p className="text-sm font-semibold text-zinc-700">How to use</p>
          <p className="text-sm text-zinc-500 mt-0.5">
            Select <span className="font-semibold text-red-500">Primary muscles</span> that are directly targeted, and <span className="font-semibold text-blue-500">Secondary muscles</span> that assist in the movement. Each group gets its own highlight color.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Left — Controls */}
        <div className="space-y-5">

          {/* Primary Muscles */}
          <MuscleSelector
            title="Primary Muscles"
            description="Main muscles being targeted"
            selectedMuscles={targetMuscles}
            onToggle={toggleTarget}
            onClear={() => setTargetMuscles([])}
            availableMuscles={availableMuscles}
            loadingMuscles={loadingMuscles}
            color={targetColor}
            onColorChange={setTargetColor}
            accentColor="red"
          />

          {/* Secondary Muscles */}
          <MuscleSelector
            title="Secondary Muscles"
            description="Supporting muscles (optional)"
            selectedMuscles={secondaryMuscles}
            onToggle={toggleSecondary}
            onClear={() => setSecondaryMuscles([])}
            availableMuscles={availableMuscles}
            loadingMuscles={loadingMuscles}
            color={secondaryColor}
            onColorChange={setSecondaryColor}
            accentColor="blue"
          />

          {/* Summary */}
          {(targetMuscles.length > 0 || secondaryMuscles.length > 0) && (
            <div className="bg-zinc-50 rounded-2xl border border-zinc-100 p-4 space-y-2">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Summary</p>
              {targetMuscles.length > 0 && (
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: targetColor }} />
                  <p className="text-xs text-zinc-600">
                    <span className="font-semibold">Primary:</span> {targetMuscles.join(", ")}
                  </p>
                </div>
              )}
              {secondaryMuscles.length > 0 && (
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: secondaryColor }} />
                  <p className="text-xs text-zinc-600">
                    <span className="font-semibold">Secondary:</span> {secondaryMuscles.join(", ")}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleVisualize}
              disabled={targetMuscles.length === 0 || loading}
              className="flex-1 bg-zinc-900 text-white py-3 rounded-xl font-semibold text-sm hover:bg-zinc-700 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Spinner size="sm" />
                  Generating...
                </>
              ) : (
                "🏋️ Visualize Workout"
              )}
            </button>
            {(imageUrl || targetMuscles.length > 0) && (
              <button
                onClick={handleClear}
                className="bg-zinc-100 text-zinc-700 px-5 py-3 rounded-xl font-semibold text-sm hover:bg-zinc-200 active:scale-95 transition-all"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Right — Result */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 flex flex-col items-center justify-center min-h-96">
          {loading && (
            <div className="flex flex-col items-center gap-4">
              <Spinner size="lg" />
              <p className="text-zinc-500 text-sm">Generating workout visualization...</p>
            </div>
          )}

          {error && !loading && (
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="text-4xl">⚠️</span>
              <p className="text-red-500 text-sm font-medium">{error}</p>
              <button
                onClick={handleVisualize}
                className="text-sm text-zinc-600 underline hover:text-zinc-900"
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !error && imageUrl && (
            <div className="w-full flex flex-col items-center gap-4">
              <img
                src={imageUrl}
                alt="Workout Visualization"
                className="rounded-2xl max-w-full object-contain shadow-sm"
              />
              <a
                href={imageUrl}
                download="workout-visualization.jpg"
                className="text-sm text-zinc-500 hover:text-zinc-900 underline transition-colors"
              >
                ⬇ Download Image
              </a>
            </div>
          )}

          {!loading && !error && !imageUrl && (
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="text-6xl">🏋️</span>
              <p className="text-zinc-700 font-semibold">No visualization yet</p>
              <p className="text-zinc-400 text-sm">Select primary muscles and click Visualize</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Workout;
