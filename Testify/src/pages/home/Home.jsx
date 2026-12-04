import { useState } from "react";
import Button from "../../components/button/Button";
const Home = () => {
  const [theme, setTheme] = useState("light");
  const handleClick = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };
  return (
    <main className="w-full h-full">
      <section className="bg-page flex items-center justify-between text-title p-1">
        <h1 className="font-medium italic ">Hello !!!</h1>
        <Button
          title="Theme"
          backgroundColor="var(--primary)"
          backgroundOnHover="var(--primary-hover)"
          onClick={handleClick}
        />
      </section>
    </main>
  );
};

export default Home;
