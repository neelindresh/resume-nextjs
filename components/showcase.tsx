"use client"

import { useState } from "react"
import { FolderGit2, ExternalLink } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const categories = ["All", "GenAI", "NLP", "Machine Learning", "Data & Infrastructure"]

const projects = [
    {
        title: "Telecom AI Workflow Automation",
        description: "Implemented Agentic AI for automated workflows, Text2SQL for Agentic BI, and a custom simulator to model Radio swap conditions and their impact on network KPIs.",
        tags: ["Agentic AI", "Text2SQL", "Simulation", "Telecom", "Python"],
        category: "GenAI",
    },
    {
        title: "Project IKEGAI",
        description: "No-code GenAI platform for workflow orchestration utilizing multi-agent systems and various LLMs.",
        tags: ["LangChain", "Neo4j", "Chroma", "Python", "Agents"],
        category: "GenAI",
    },
    {
        title: "DocumentGPT",
        description: "Intelligent question-answering system designed for querying and extracting insights from SQL databases and complex PDF documents.",
        tags: ["GenAI", "NLP", "LLMs", "Python"],
        category: "GenAI",
    },
    {
        title: "Audit Finding Writing Tool",
        description: "Automated audit report generation tool that categories findings, corrects grammar, and scores text.",
        tags: ["NLP", "Computer Vision", "GenAI", "Python"],
        category: "NLP",
    },
    {
        title: "TenderMiner & BidEvaluation",
        description: "GenAI-based tools for navigating complex tenders, tracking regulations, and evaluating financial bids.",
        tags: ["LLMs", "NLP", "Machine Learning", "Python"],
        category: "GenAI",
    },
    {
        title: "Agent-Atlas",
        description: "Led a team of engineers to deliver machine learning and statistical solutions, improving quarterly report accuracy by 7%.",
        tags: ["Machine Learning", "Statistical Analysis", "Python"],
        category: "Machine Learning",
    },
    {
        title: "Predictive Maintenance Engine",
        description: "AI-driven solution for the metal and mining industry to predict equipment failures and optimize schedules.",
        tags: ["Time Series", "PyTorch", "Machine Learning"],
        category: "Machine Learning",
    },
    {
        title: "Financial Document Automation",
        description: "Automated extraction and classification of complex financial forms like 10-K and 10-Q documents.",
        tags: ["OCR", "Neo4j", "Computer Vision", "Spark"],
        category: "Data & Infrastructure",
    },
    {
        title: "AI Ad Copy & Grammar Engine",
        description: "Built a deep learning tool to automatically correct grammatical errors and generate compelling ad copy.",
        tags: ["Deep Learning", "NLP", "Machine Learning"],
        category: "NLP",
    },
    {
        title: "HR Analytics Platform",
        description: "Revolutionized recruitment processes with AI-powered job description creation and resume matching.",
        tags: ["GenAI", "NLP", "Machine Learning"],
        category: "NLP",
    },
    {
        title: "LegalAI",
        description: "Intelligent QA system designed to improve navigation and querying of the Indian Tax System.",
        tags: ["GenAI", "NLP", "Python"],
        category: "GenAI",
    },
    {
        title: "Data Lineage Utility",
        description: "Developed a comprehensive data tracking utility that enhanced decision-making processes and data visibility by 35%.",
        tags: ["Data Architecture", "Python", "Data Engineering"],
        category: "Data & Infrastructure",
    },
    {
        title: "Credit Card Hyper-Personalization",
        description: "Personalization engine to tailor credit card offers and experiences based on dynamic customer profiles.",
        tags: ["Recommendation Systems", "Machine Learning"],
        category: "Machine Learning",
    },
    {
        title: "WorkPaper Automation",
        description: "Automated generation of test steps directly from control statements to streamline workflows.",
        tags: ["GenAI", "Machine Learning", "Python"],
        category: "GenAI",
    },
    {
        title: "AI-Celerate",
        description: "No-code AI platform enabling users to build and deploy models without deep technical expertise.",
        tags: ["AutoML", "Machine Learning", "Platform Engineering"],
        category: "Machine Learning",
    },
    {
        title: "Data Quality & Ads Validation",
        description: "Frameworks to maintain data accuracy through rigorous checks and ensure Google Ads compliance.",
        tags: ["Computer Vision", "Data Quality Tools", "Python"],
        category: "Data & Infrastructure",
    }
]

export default function ProjectShowcase() {
    const [activeFilter, setActiveFilter] = useState("All")

    const filteredProjects = projects.filter(project =>
        activeFilter === "All" ? true : project.category === activeFilter
    )

    return (
        <section id="projects" className="py-28 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="mb-10">
                    <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl">
                        A comprehensive look at the enterprise-grade AI platforms, multi-agent systems, and scalable data architectures I have architected and deployed.
                    </p>
                </div>

                {/* Filter Buttons Navigation */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={activeFilter === category ? "default" : "outline"}
                            onClick={() => setActiveFilter(category)}
                            className="rounded-full px-6"
                        >
                            {category}
                        </Button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project) => (
                        <Card
                            key={project.title}
                            className="group hover:border-primary/50 transition-all duration-300 flex flex-col h-full bg-muted/20 animate-in fade-in slide-in-from-bottom-4"
                        >
                            <CardHeader>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                        <FolderGit2 className="w-6 h-6" />
                                    </div>
                                    <ExternalLink className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:text-primary" />
                                </div>
                                <CardTitle className="text-xl">{project.title}</CardTitle>
                                <CardDescription className="text-base mt-2 line-clamp-3">
                                    {project.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="mt-auto pt-4">
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <Badge key={tag} variant="secondary" className="font-normal bg-background/50 hover:bg-background">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Empty State */}
                {filteredProjects.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground">
                        No projects found for this category.
                    </div>
                )}
            </div>
        </section>
    )
}