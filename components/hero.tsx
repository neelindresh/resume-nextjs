
import { BadgeCheck } from "lucide-react";
import { Badge } from "./ui/badge";
import { ArrowRight } from "lucide-react";
import { Download } from "lucide-react";
import { Button } from "./ui/button";

export default function HeroSection() {
    return (
        <section className="min-h-[90vh] flex items-center px-6 bg-linear-to-b from-white to-gray-50 border-b border-gray-200">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                {/* Left Side */}
                <div>
                    <Badge variant="ghost" className="bg-blue-100  text-blue-700">
                        <BadgeCheck data-icon="" />
                        Available for Work
                    </Badge>
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                        Hi, I’m Indresh — Building <span className="text-blue-700">Scalable AI</span> & Software Systems
                    </h1>

                    <p className="mt-6 text-lg text-gray-600 max-w-lg">
                        Focused on building intelligent platforms, automation frameworks, and high-performance applications.

                    </p>

                    <div className="mt-8 flex gap-4">
                        <Button className="px-6 py-3 bg-blue-700 text-white rounded-lg hover:scale-105 hover:bg-gray-100 hover:text-black transition" size="lg">
                            <ArrowRight />
                            View Resume
                        </Button>

                        <Button className="px-6 py-3 border rounded-lg hover:scale-105 hover:bg-gray-100 hover:text-black transition" size="lg">
                            <Download />
                            <a href="/files/Indresh Bhattacharya 2025.pdf" download="Indresh_Bhattacharya_Resume.pdf">Download Resume</a>
                        </Button>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex justify-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full"></div>

                        <img
                            src="images/hero.jpg"
                            alt="Profile"
                            className="relative w-[380px] rounded-2xl shadow-2xl"
                        />
                    </div>
                </div>

            </div>
        </section >
    );
}