

const aboutme = {
    about_me: "I am a seasoned AI and Machine Learning professional with over 7+ years of experience driving business transformation through advanced analytics and intelligent solutions. Currently serving as a Manager at PwC, I specialize in architecting scalable data ecosystems and orchestrating complex, multi-agent Generative AI frameworks like Project IKEGAI. My technical expertise spans Natural Language Processing, predictive analytics, and LLM orchestration, with a proven track record of delivering high-impact enterprise tools—from automated audit reporting systems to predictive maintenance models that have generated significant cost savings. I am deeply passionate about data science and dedicated to leveraging cutting-edge AI technologies to optimize processes, solve complex challenges, and drive strategic growth.",
    some_metrics: {
        no_of_projects: {
            title: "No. of Projects",
            value: "15+",
            icon: ""
        },
        years_of_experience: {
            title: "Years of Experience",
            value: "7+",
            icon: ""
        },
        industry_awards: {
            title: "Industry Awards",
            value: "9+",
            icon: ""
        }
    }
}

export default function AboutMe() {
    return (
        <section id="experience" className="py-28 px-6 bg-muted/30 border-b">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl font-bold mb-10">About Me</h2>
                <p className="text-lg text-gray-600 mb-10">{aboutme.about_me}</p>
                <div className="flex justify-between">
                    {Object.entries(aboutme.some_metrics).map(([key, value]) => (
                        <div key={key}>
                            <p className="text-2xl font-bold">{value.value}</p>
                            <p className="text-lg text-gray-600">{value.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}