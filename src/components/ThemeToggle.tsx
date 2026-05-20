import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme } =
    useTheme();

  const toggleTheme = () => {
    setTheme(
      theme === "dark"
        ? "light"
        : "dark"
    );
  };

  return (
    <button
      data-testid="theme-toggle"
      onClick={toggleTheme}
      className="px-4 py-2 rounded-lg border border-gray-400"
    >
      Toggle Theme
    </button>
  );
}