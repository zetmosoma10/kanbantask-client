import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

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
      <Sidebar />
    </main>
  );
}

export default App;
