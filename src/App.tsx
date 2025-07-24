import { useEffect, useState } from "react";
import Task from "./components/Task";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDarkMode]);
  return (
    <main className="bg-BG_LIGHT dark:bg-BG_DARK p-10  min-h-screen">
      <Task />
    </main>
  );
}

export default App;
