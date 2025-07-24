import { useEffect, useState } from "react";
import Login from "./pages/Login";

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
    <main className="bg-BG_LIGHT dark:bg-BG_DARK   min-h-screen space-y-3">
      <Login />
    </main>
  );
}

export default App;
