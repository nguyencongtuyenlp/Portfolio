import { useState } from "react"
import cn from "@/lib/utils"

const skills = [
    // backend / AI
    { name: "Python", level: "90", category: "backend" },
    { name: "YOLOv8", level: "90", category: "backend" },
    { name: "OpenCV", level: "85", category: "backend" },
    { name: "PaddleOCR & VietOCR", level: "85", category: "backend" },
    { name: "PyTorch", level: "80", category: "backend" },
    { name: "vLLM & LLM (Qwen2-VL)", level: "80", category: "backend" },
    { name: "FastAPI", level: "75", category: "backend" },

    // SQL / DB
    { name: "ChromaDB (Vector DB)", level: "75", category: "SQL" },
    { name: "SQLite", level: "70", category: "SQL" },

    // tools / frontend
    { name: "Gradio", level: "70", category: "tools" },
    { name: "Git/GitHub", level: "80", category: "tools" },
    { name: "Docker", level: "75", category: "tools" },
    { name: "Linux/WSL", level: "75", category: "tools" },
]

const categories = ["all", "backend", "SQL", "tools"]

export const SkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState("all");
    const filteredSkills = skills.filter((skill) =>
        activeCategory === "all" || skill.category === activeCategory
    );

    return (
        <section id="skills" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    My <span className="text-primary">Skills</span>
                </h2>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveCategory(category)}
                            className={cn(
                                "liquid-glass px-5 py-2 capitalize transition-all duration-300",
                                activeCategory === category
                                    ? "!bg-[hsl(var(--primary))] !text-[hsl(var(--primary-foreground))] !border-transparent shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                                    : ""
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSkills.map((skill, index) => (
                        <div key={index} className="bg-card p-6 rounded-lg shadow-xs card-hover">
                            <div className="text-left mb-4">
                                <h3 className="font-semibold text-lg">{skill.name}</h3>
                            </div>
                            <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                                <div
                                    className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                                    style={{ width: skill.level + "%" }}
                                />
                            </div>
                            <div className="text-right mt-1">
                                <span className="text-sm text-muted-foreground">{skill.level}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
