import { useState } from "react";
const Home = ()=>{
    const [theme,setTheme] = useState("light");
    const handleClick = ()=>{
        const nextTheme = theme ==="light" ? "dark" : "light"
        setTheme(nextTheme)
        document.documentElement.classList.toggle("dark",nextTheme==="dark");
    }
    return(
        <main className="w-full h-full">
            <section className="bg-page flex items-center justify-between text-title">
                <h1 className="font-medium italic ">Hello !!!</h1>
                <button className="bg-primary text-[#ffffff] rounded-[8px] outline-0 cursor-pointer h-full w-20 p-1" onClick={handleClick}>Theme</button>
            </section>
        </main>
    )
}

export default Home;