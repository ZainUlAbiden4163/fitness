import { useState, useEffect } from "react";
import { getMuscles, visualizeHeatmap } from "../api/api";
import Spinner from "../ui/Spinner";

const PRESET_COLORS = [
  "#FF0000", "#FF6B00", "#FFCC00", "#00C853",
  "#2196F3", "#9C27B0", "#FF4081", "#00BCD4"
];

const Heatmap = () => {
  const [availableMuscles, setAvailableMuscles] = useState([]);
  const [muscleColors, setMuscleColors] = useState({});
  const [globalColor, setGlobalColor] = useState("#FF0000");
  const [useGlobalColor, setUseGlobalColor] = useState(true);
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingMuscles, setLoadingMuscles] = useState(true);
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

  const selectedMuscles = Object.keys(muscleColors);

  const toggleMuscle = (muscle) => {
    setMuscleColors((prev) => {
      if (prev[muscle] !== undefined) {
        const updated = { ...prev };
        delete updated[muscle];
        return updated;
      }
      return { ...prev, [muscle]: globalColor };
    });
  };

  const updateMuscleColor = (muscle, color) => {
    setMuscleColors((prev) => ({ ...prev, [muscle]: color }));
  };

  const handleVisualize = async () => {
    if (selectedMuscles.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const musclesParam = selectedMuscles.join(",");
      const colorsParam = useGlobalColor
        ? globalColor
        : selectedMuscles.map((m) => muscleColors[m]).join(",");
      const url = await visualizeHeatmap(musclesParam, colorsParam);
      setImageUrl(url);
    } catch (err) {
      setError("Failed to generate heatmap. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMuscleColors({});
    setImageUrl(null);
    setError(null);
  };

  return (
    <div className="space-y-8 pb-16">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-zinc-900">Muscle Heatmap</h1>
        <p className="text-zinc-500 mt-1">Generate a color-coded heatmap across multiple muscle groups</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Left — Controls */}
        <div className="space-y-6">

          {/* Color Mode Toggle */}
          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
            <h2 className="text-sm font-bold text-zinc-700 mb-4">Color Mode</h2>
            <div className="flex gap-3">
              <button
                onClick={() => setUseGlobalColor(true)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  useGlobalColor
                    ? "bg-zinc-900 text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                🎨 Global Color
              </button>
              <button
                onClick={() => setUseGlobalColor(false)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  !useGlobalColor
                    ? "bg-zinc-900 text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                🌈 Per Muscle Color
              </button>
            </div>

            {/* Global Color Picker */}
            {useGlobalColor && (
              <div className="mt-4 flex items-center gap-4">
                <input
                  type="color"
                  value={globalColor}
                  onChange={(e) => setGlobalColor(e.target.value)}
                  className="w-12 h-12 rounded-xl border border-zinc-200 cursor-pointer p-1"
                />
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{globalColor.toUpperCase()}</p>
                  <p className="text-xs text-zinc-400">Applied to all muscles</p>
                </div>
                <div className="flex gap-2 ml-auto flex-wrap">
                  {PRESET_COLORS.map((c) => (
                    <button
                      key={c}
                      onClick={() => setGlobalColor(c)}
                      style={{ backgroundColor: c }}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${
                        globalColor === c ? "border-zinc-900 scale-110" : "border-transparent"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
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
                  onClick={() => setMuscleColors({})}
                  className="text-xs text-zinc-400 hover:text-zinc-700 transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>

            {loadingMuscles ? (
              <Spinner size="md" className="py-8" />
            ) : (
              <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto pr-1">
                {availableMuscles.map((muscle, i) => {
                  const name = typeof muscle === "object" ? muscle.name || muscle : muscle;
                  const isSelected = muscleColors[name] !== undefined;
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

          {/* Per Muscle Colors */}
          {!useGlobalColor && selectedMuscles.length > 0 && (
            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
              <h2 className="text-sm font-bold text-zinc-700 mb-4">Muscle Colors</h2>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {selectedMuscles.map((muscle) => (
                  <div key={muscle} className="flex items-center gap-3">
                    <input
                      type="color"
                      value={muscleColors[muscle]}
                      onChange={(e) => updateMuscleColor(muscle, e.target.value)}
                      className="w-9 h-9 rounded-lg border border-zinc-200 cursor-pointer p-0.5"
                    />
                    <span className="text-sm text-zinc-700 capitalize flex-1">{muscle}</span>
                    <span className="text-xs text-zinc-400">{muscleColors[muscle].toUpperCase()}</span>
                    <button
                      onClick={() => toggleMuscle(muscle)}
                      className="text-zinc-300 hover:text-zinc-700 transition-colors text-lg leading-none"
                    >
                      ×
                    </button>
                  </div>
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
                "🔥 Generate Heatmap"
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

        {/* Right — Result */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 flex flex-col items-center justify-center min-h-96">
          {loading && (
            <div className="flex flex-col items-center gap-4">
              <Spinner size="lg" />
              <p className="text-zinc-500 text-sm">Generating heatmap...</p>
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
                alt="Muscle Heatmap"
                className="rounded-2xl max-w-full object-contain shadow-sm"
              />
              <a
                href={imageUrl}
                download="muscle-heatmap.jpg"
                className="text-sm text-zinc-500 hover:text-zinc-900 underline transition-colors"
              >
                ⬇ Download Image
              </a>
            </div>
          )}

          {!loading && !error && !imageUrl && (
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="text-6xl">🔥</span>
              <p className="text-zinc-700 font-semibold">No heatmap yet</p>
              <p className="text-zinc-400 text-sm">Select muscles and click Generate Heatmap</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Heatmap;
