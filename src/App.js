import { useState } from "react";
import SplashScreen from "./screens/SplashScreen";
import WelcomeScreen from "./screens/WelcomeScreen";
import MissionMarketplace from "./screens/MissionMarketplace";

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [accountType, setAccountType] = useState(null);

  return (
    <div className="app-shell">
      {screen === "splash" && (
        <SplashScreen onGetStarted={() => setScreen("welcome")} />
      )}
      {screen === "welcome" && (
        <WelcomeScreen
          onSelect={(type) => {
            setAccountType(type);
            setScreen("mission");
          }}
        />
      )}
      {screen === "mission" && (
        <MissionMarketplace
          accountType={accountType}
          onBack={() => setScreen("welcome")}
        />
      )}
    </div>
  );
}
