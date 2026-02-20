import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Pages (banate jayenge ek ek kar ke)
import Home from "./pages/Home";
import Exercises from "./pages/Exercises";
import MuscleVisualizer from "./pages/MuscleVisualizer";
import Heatmap from "./pages/Heatmap";
import Workout from "./pages/Workout";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-zinc-50">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/muscle-visualizer" element={<MuscleVisualizer />} />
            <Route path="/heatmap" element={<Heatmap />} />
            <Route path="/workout" element={<Workout />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
