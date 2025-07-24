import { useEffect, useState } from "react";
import Board from "./components/Board";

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
    <main className="bg-BG_LIGHT dark:bg-BG_DARK p-10  min-h-screen space-y-3">
      <Board type="button" onClick={() => console.log("Clicked")}>
        + Create New Board
      </Board>
      <Board type="link">React Road Map </Board>
    </main>
  );
}

export default App;
