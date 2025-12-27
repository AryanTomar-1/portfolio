import { useEffect, useState } from "react";

export const useTheme = () => {
  const [dark, setDark] = useState<boolean>(
    localStorage.theme === "dark"
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  }, [dark]);

  return { dark, setDark };
};
