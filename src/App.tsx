import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";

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
    <main className="min-h-screen space-y-3 bg-BG_LIGHT dark:bg-BG_DARK">
      <Navbar />
    </main>
  );
}

export default App;
