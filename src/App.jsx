import { useEffect, useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";

function App() {
  const [isAuth, setIsAuth] = useState(localStorage.getItem("auth"));
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  if (!isAuth) {
    return <Login onLogin={() => setIsAuth(localStorage.getItem("auth"))} />;
  }

  return (
    <Home
      theme={theme}
      toggleTheme={() => setTheme(t => t === "light" ? "dark" : "light")}
      onLogout={() => {
        localStorage.removeItem("auth");
        setIsAuth(null);
      }}
    />
  );
}

export default App;