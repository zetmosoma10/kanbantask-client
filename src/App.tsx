import { useEffect, useState } from "react";
import Task from "./components/Task";
import Button from "./components/Button";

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
    <main className="bg-BG_LIGHT dark:bg-BG_DARK p-10  min-h-screen space-y-3">
      <Button
        onClick={() => console.log("btn click")}
        variant="primary"
        size="small"
      >
        Primary
      </Button>
      <Button
        onClick={() => console.log("btn click")}
        variant="secondary"
        size="small"
      >
        Secondary
      </Button>
      <Button
        onClick={() => console.log("btn click")}
        variant="danger"
        size="small"
      >
        Danger
      </Button>
      <Button
        onClick={() => console.log("btn click")}
        variant="danger"
        size="large"
      >
        Large
      </Button>
    </main>
  );
}

export default App;
