import { useRef } from "react";
import { Grid } from "./components/Grid";
import { PathfindingProvider } from "./context/PathfindingContext";
import { SpeedProvider } from "./context/SpeedContext";
import { TileProvider } from "./context/TileContext";
import { Nav } from "./components/Nav";
import { LandingAnimation } from "./components/LandingAnimation";
import { Footer } from "./components/Footer";

function App() {
  const isVisualizationRunningRef = useRef(false);

  return (
    <PathfindingProvider>
      <TileProvider>
        <SpeedProvider>
          <div className="min-h-screen w-screen flex flex-col bg-[#131416]">
            <LandingAnimation />
            <Nav isVisualizationRunningRef={isVisualizationRunningRef} />
            <div className="flex-1">
              <Grid isVisualizationRunningRef={isVisualizationRunningRef} />
            </div>
            <Footer />
          </div>
        </SpeedProvider>
      </TileProvider>
    </PathfindingProvider>
  );
}

export default App;
