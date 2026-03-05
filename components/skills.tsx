"use client"

import { useState } from "react"
import { Code, Brain, Server, Database, Wrench, Cpu } from "lucide-react"
import {
    Item,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item"

const skills = [
    {
        title: "Programming",
        icon: Code,
        items: [
            { name: "Python", score: 95 },
            { name: "SQL", score: 90 },
            { name: "Pandas", score: 85 },
            { name: "Pydantic", score: 80 },
            { name: "asyncio", score: 75 },
            { name: "C", score: 70 },
            { name: "C++", score: 60 },
            { name: "Java", score: 50 }
        ],
    },
    {
        title: "Data Science & Machine Learning",
        icon: Brain,
        items: [
            { name: "Natural Language Processing (NLP)", score: 95 },
            { name: "Deep Learning", score: 90 },
            { name: "Machine Learning", score: 90 },
            { name: "Computer Vision", score: 85 },
            { name: "PyTorch", score: 80 },

        ],
    },
    {
        title: "AI Systems Engineering",
        icon: Cpu,
        items: [
            { name: "Generative AI", score: 90 },
            { name: "LangChain & LangGraph", score: 90 },
            { name: "Multi-Agent Systems", score: 85 },
            { name: "RAG & ReAct Frameworks", score: 85 },
            { name: "Agent Orchestration", score: 80 },
            { name: "AI Agent Observability", score: 75 },
            { name: "Agentic AI", score: 75 }

        ],
    },
    {
        title: "Data Engineering",
        icon: Server,
        items: [
            { name: "Data Architecture", score: 85 },
            { name: "Apache Spark", score: 80 },
            { name: "Apache Airflow", score: 75 },
            { name: "Hadoop", score: 70 }
        ],
    },
    {
        title: "Databases",
        icon: Database,
        items: [
            { name: "Relational Databases", score: 90 },
            { name: "Neo4j (Graph)", score: 85 },
            { name: "Vector Databases", score: 80 },
            { name: "Chroma (Vector)", score: 80 }
        ],
    },
    {
        title: "Cloud & Tools",
        icon: Wrench,
        items: [
            { name: "Docker", score: 85 },
            { name: "Azure Ecosystem", score: 80 },
            { name: "MkDocs", score: 75 },
            { name: "uv", score: 70 },
            { name: "GCP & AWS", score: 65 }
        ],
    },
]

export default function Skills() {
    const [activeSkill, setActiveSkill] = useState(skills[0])

    return (
        <section id="skills" className="py-28 px-6 bg-muted/30 border-b">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold mb-2">Skills</h2>
                <p className="text-lg text-muted-foreground mb-10">
                    Continually innovating and staying updated with the latest trends
                    and technologies in AI, agentic workflows, and scalable data systems.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* LEFT — Core Skills */}
                    <div className="col-span-1 space-y-3">
                        {skills.map((skill) => {
                            const Icon = skill.icon
                            const active = activeSkill.title === skill.title

                            return (
                                <div
                                    key={skill.title}
                                    onClick={() => setActiveSkill(skill)}
                                    className={`cursor-pointer transition ${active ? "scale-[1.02] bg-blue-200 rounded-lg" : "opacity-80 hover:opacity-100"
                                        }`}
                                >
                                    <Item variant={active ? "outline" : "muted"}>
                                        <ItemMedia variant="icon">
                                            <Icon />
                                        </ItemMedia>
                                        <ItemContent>
                                            <ItemTitle>{skill.title}</ItemTitle>
                                            <ItemDescription>
                                                Core expertise
                                            </ItemDescription>
                                        </ItemContent>
                                    </Item>
                                </div>
                            )
                        })}
                    </div>

                    {/* RIGHT — Sub Skills (Chart Structure) */}
                    <div className="col-span-1 md:col-span-2 bg-background border rounded-xl p-8 shadow-sm h-fit">
                        <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                            <activeSkill.icon className="w-6 h-6 text-primary" />
                            {activeSkill.title} Proficiency
                        </h3>

                        <div className="space-y-6">
                            {activeSkill.items.map((item) => (
                                <div key={item.name} className="space-y-2">
                                    <div className="flex justify-between items-end text-sm font-medium">
                                        <span className="text-foreground">{item.name}</span>
                                        <span className="text-muted-foreground">{item.score}%</span>
                                    </div>
                                    <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-600 transition-all duration-700 ease-out rounded-full "
                                            style={{ width: `${item.score}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}