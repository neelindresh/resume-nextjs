import { Briefcase, GraduationCap } from "lucide-react";
import { Badge } from "./ui/badge";
export default function Timeline() {
    const timeline = [
        {
            title: "Manager - PwC",
            date: "2025 - Present",
            description:
                "Building AI-driven platforms like Project IKEGAI, orchestrating multi-agent systems, and designing scalable data architectures.",
            skills: ["Generative AI", "Multi-Agent Systems", "LangGraph", "Python", "Data Architecture"],
            icon: Briefcase,
        },
        {
            title: "Assistant manager - KPMG",
            date: "2021 - 2025",
            description: "Implemented predictive maintenance solutions for clients and led the development of an Audit Finding Writing Tool using NLP and computer vision",
            skills: ["NLP", "GenAI", "Langchain", "Machine learning"],
            icon: Briefcase,
        },
        {
            title: "Data Scientist - PRM Fincon",
            date: "2020 - 2021",
            description: "Led financial process improvement projects by implementing machine learning techniques such as OCR and NLP for automated document processing.",
            skills: ["OCR", "NLP", "Named Entity Recognition", "Neo4j"],
            icon: Briefcase,
        },
        {
            title: "Machine Learning Engineer - Virtusa",
            date: "2018 - 2020",
            description: "Spearheaded the Agent-Atlas project and created a Data Lineage Utility alongside a Data Quality Platform to enhance decision-making and compliance",
            skills: ["Machine Learning", "Statistical solutions", "Computer Vision"],
            icon: Briefcase,
        },
        {
            title: "MCA, Data Science - VIT vellore",
            date: "2016 - 2018",
            description: "Studied advanced data science concepts and foundational algorithms.",
            skills: ["Data Science"],
            icon: GraduationCap,
        },
        {
            title: "B.Sc, Computer Science - WBSU",
            date: "2013 - 2016",
            description: "Built a strong foundation in computer science and software engineering principles.",
            skills: ["Computer Science"],
            icon: GraduationCap,
        }
    ]

    return (
        <section id="experience" className="py-28 px-6 bg-muted/30 border-b">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl font-bold mb-16">Experience</h2>

                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-5 top-0 h-full w-[2px] bg-border" />

                    {timeline.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div key={index} className="relative pl-16 pb-14">
                                {/* Icon */}
                                <div className="absolute left-0 flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white shadow">
                                    <Icon size={18} />
                                </div>

                                {/* Content */}
                                <div>
                                    <div className="flex justify-between pt-2">
                                        <h3 className="text-xl font-semibold text-blue-900">{item.title}</h3>
                                        <p className="text-sm text-muted-foreground border border-gray-200 rounded-full px-2 py-1">{item.date}</p>
                                    </div>

                                    <p className="mt-2 text-muted-foreground leading-relaxed">
                                        {item.description}
                                    </p>
                                    <div className="pt-2">
                                        {item.skills.map((skill, index) => (
                                            <Badge key={index} variant="outline" className="mr-2 bg-blue-200">{skill}</Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}