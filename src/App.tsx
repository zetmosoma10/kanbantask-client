import { useEffect, useState } from "react";
import ToggleTheme from "./components/ToggleTheme";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <main className="min-h-screen p-10 space-y-3 bg-BG_LIGHT dark:bg-BG_DARK">
      <ToggleTheme />
    </main>
  );
}

export default App;
