import { useState, useEffect } from "react";
import { getMuscles, visualizeMuscles } from "../api/api";
import Spinner from "../ui/Spinner";

const MuscleVisualizer = () => {
  const [availableMuscles, setAvailableMuscles] = useState([]);
  const [selectedMuscles, setSelectedMuscles] = useState([]);
  const [color, setColor] = useState("#FF0000");
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingMuscles, setLoadingMuscles] = useState(true);
  const [error, setError] = useState(null);

  // Load available muscles on mount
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

  const toggleMuscle = (muscle) => {
    setSelectedMuscles((prev) =>
      prev.includes(muscle)
        ? prev.filter((m) => m !== muscle)
        : [...prev, muscle]
    );
  };

  const handleVisualize = async () => {
    if (selectedMuscles.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const musclesParam = selectedMuscles.join(",");
      const hexColor = color.replace("#", "");
      const url = await visualizeMuscles(musclesParam, hexColor);
      setImageUrl(url);
    } catch (err) {
      setError("Failed to generate visualization. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedMuscles([]);
    setImageUrl(null);
    setError(null);
  };

  return (
    <div className="space-y-8 pb-16">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-zinc-900">Muscle Visualizer</h1>
        <p className="text-zinc-500 mt-1">Select muscles to highlight on an anatomical model</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Left — Controls */}
        <div className="space-y-6">

          {/* Color Picker */}
          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
            <h2 className="text-sm font-bold text-zinc-700 mb-4">Highlight Color</h2>
            <div className="flex items-center gap-4">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-14 h-14 rounded-xl border border-zinc-200 cursor-pointer p-1"
              />
              <div>
                <p className="text-sm font-semibold text-zinc-900">{color.toUpperCase()}</p>
                <p className="text-xs text-zinc-400 mt-0.5">Click to change color</p>
              </div>
              {/* Preset colors */}
              <div className="flex gap-2 ml-auto flex-wrap">
                {["#FF0000", "#FF6B00", "#00C853", "#2196F3", "#9C27B0"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    style={{ backgroundColor: c }}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${color === c ? "border-zinc-900 scale-110" : "border-transparent"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Muscle Selection */}
          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-zinc-700">
                Select Muscles
                {selectedMuscles.length > 0 && (
                  <span className="ml-2 bg-zinc-900 text-white text-xs px-2 py-0.5 rounded-full">
                    {selectedMuscles.length} selected
                  </span>
                )}
              </h2>
              {selectedMuscles.length > 0 && (
                <button
                  onClick={() => setSelectedMuscles([])}
                  className="text-xs text-zinc-400 hover:text-zinc-700 transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>

            {loadingMuscles ? (
              <Spinner size="md" className="py-8" />
            ) : (
              <div className="flex flex-wrap gap-2 max-h-72 overflow-y-auto pr-1">
                {availableMuscles.map((muscle, i) => {
                  const name = typeof muscle === "object" ? muscle.name || muscle : muscle;
                  const isSelected = selectedMuscles.includes(name);
                  return (
                    <button
                      key={name + i}
                      onClick={() => toggleMuscle(name)}
                      className={`
                        px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-150 capitalize
                        ${isSelected
                          ? "bg-zinc-900 text-white shadow-sm"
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
          </div>

          {/* Selected muscles list */}
          {selectedMuscles.length > 0 && (
            <div className="bg-zinc-50 rounded-2xl border border-zinc-100 p-4">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Selected</p>
              <div className="flex flex-wrap gap-2">
                {selectedMuscles.map((m) => (
                  <span
                    key={m}
                    className="inline-flex items-center gap-1.5 bg-white border border-zinc-200 text-zinc-700 text-xs font-medium px-3 py-1.5 rounded-full capitalize"
                  >
                    {m}
                    <button
                      onClick={() => toggleMuscle(m)}
                      className="text-zinc-400 hover:text-zinc-700 transition-colors"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleVisualize}
              disabled={selectedMuscles.length === 0 || loading}
              className="flex-1 bg-zinc-900 text-white py-3 rounded-xl font-semibold text-sm hover:bg-zinc-700 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Spinner size="sm" />
                  Generating...
                </>
              ) : (
                "💪 Visualize"
              )}
            </button>
            {imageUrl && (
              <button
                onClick={handleClear}
                className="bg-zinc-100 text-zinc-700 px-5 py-3 rounded-xl font-semibold text-sm hover:bg-zinc-200 active:scale-95 transition-all"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Right — Result Image */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 flex flex-col items-center justify-center min-h-96">
          {loading && (
            <div className="flex flex-col items-center gap-4">
              <Spinner size="lg" />
              <p className="text-zinc-500 text-sm">Generating visualization...</p>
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
                alt="Muscle Visualization"
                className="rounded-2xl max-w-full object-contain shadow-sm"
              />
              <a
                href={imageUrl}
                download="muscle-visualization.jpg"
                className="text-sm text-zinc-500 hover:text-zinc-900 underline transition-colors"
              >
                ⬇ Download Image
              </a>
            </div>
          )}

          {!loading && !error && !imageUrl && (
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="text-6xl">🫀</span>
              <p className="text-zinc-700 font-semibold">No visualization yet</p>
              <p className="text-zinc-400 text-sm">Select muscles and click Visualize</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MuscleVisualizer;
