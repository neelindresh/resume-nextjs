import Image from "next/image";
import { FileTerminal } from "lucide-react";
import { Button } from "./ui/button";
export default function NavBar() {
    return (
        <nav className="flex justify-between border-b border-gray-200 shadow-sm p-3">
            <div className="flex items-center gap-2">
                <FileTerminal className="rounded m-2" />
                <h1 className="font-bold text-xl">Indresh Bhattacharya</h1>
            </div>

            <div className="flex items-center gap-10 ml-2">
                <a href="#home">Home</a>
                <a href="#about">About Me</a>
                <a href="#experience">Experience</a>
                <a href="#experience">Projects</a>
                <a href="#skills">Skills</a>
                <Button variant="ghost" className="bg-blue-700 text-white font-semibold hover:bg-blue-500 hover:text-white"><a href="#contact">Contact Me</a></Button>
            </div>
        </nav>
    );
}
