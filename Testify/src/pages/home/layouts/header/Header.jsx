import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import Button from "../../../../components/button/Button";
import IconButton from "../../../../components/icon-button/IconButton";

const Header = () => {
  const [theme, setTheme] = useState("light");

  const handleClick = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme == "dark");
  };

  return (
    <div className="h-[3 rem] w-full flex items-center justify-between border-b-2 border-border p-1">
      <p classname="m-0 text-title weight-title font-italic ">Testify</p>
      <IconButton
        icon={theme === "light" ? <Sun size={18} /> : <Moon size={18} />}
        title="Toggle theme"
        onClick={handleClick}
        color="var(--primary)"
        backgroundColor="transparent"
        backgroundOnHover="var(--border)"
        border="1px solid var(--border)"
      />
    </div>
  );
};

export default Header;
