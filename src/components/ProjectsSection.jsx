import { ArrowRight, ExternalLink, Github, Lock } from "lucide-react"

const withBase = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`

const projects = [
    {
        id: 1,
        title: "VIVOHOME AI Assistant",
        description: "Multimodal AI Agent for an electronics store — automates product consultation and pricing via RAG (specs/price lookup) and Vision (reading model codes from product labels). Deployed on internal server, actively generating revenue.",
        image: withBase("/projects/project1.png"),
        tags: ["Python", "vLLM", "Qwen2-VL", "ChromaDB", "RAG", "Gradio", "Docker"],
        demoUrl: null,
        githubUrl: "https://github.com/nguyencongtuyenlp/vivohome-ai-assistant-",
        isPrivate: false,
        badge: "Team Project · Generating Revenue",
        role: "Flow Architect & Backend Developer"
    },
    {
        id: 2,
        title: "RT-FRIS",
        description: "Built the main model for the RT-FRIS project, which has been commercialized and started generating revenue from early 2026. The source code was also developed and licensed/sold to the team.",
        image: withBase("/projects/project2.png"),
        tags: ["Python", "PyTorch", "YOLOv8", "OpenCV", "FastAPI", "Docker"],
        demoUrl: "https://rt-fris.vercel.app",
        githubUrl: null,
        isPrivate: true,
        badge: "Generating Revenue",
        role: "AI Model Developer"
    },
    {
        id: 3,
        title: "Offline Document OCR Extractor",
        description: "Intelligent Document Processing (IDP) system for scanned documents and images. Supports Vietnamese text, exports structured JSON. Combines CNN-based PaddleOCR for detection and Transformer-based VietOCR for recognition — runs fully offline.",
        image: withBase("/projects/project3.png"),
        tags: ["Python", "PaddleOCR", "VietOCR", "OpenCV", "Gradio", "Docker"],
        demoUrl: null,
        githubUrl: "https://github.com/nguyencongtuyenlp/IDP",
        isPrivate: false,
        badge: null,
        role: null
    },
    {
        id: 4,
        title: "Multi-Attribute Vehicle Recognition System",
        description: "Developed a vehicle detection system capable of detecting all types of license plates, performing license plate recognition, identifying 26 vehicle brands, detecting main vehicle colors, and integrating with traffic/security surveillance cameras; the project is currently being integrated into several camera locations.",
        image: withBase("/projects/project4.jpg"),
        tags: ["Python", "PyTorch", "YOLOv8", "EfficientNet-B1", "OpenCV", "GStreamer", "Computer Vision"],
        demoUrl: null,
        githubUrl: "https://github.com/nguyencongtuyenlp/DSP_Project",
        isPrivate: false,
        badge: null,
        role: "Core Architect & Model Developer"
    },
]

export const ProjectsSection = () => {
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Featured <span className="text-primary">Projects</span>
                </h2>
                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Research-driven engineering work — from real-time Computer Vision pipelines to
                    production-grade multimodal AI agents.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <div key={index} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col">
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                {project.badge && (
                                    <span className="absolute top-3 left-3 text-xs font-semibold bg-primary/90 text-primary-foreground px-3 py-1 rounded-full backdrop-blur-sm">
                                        {project.badge}
                                    </span>
                                )}
                            </div>

                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-foreground/80">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

                                {project.role && (
                                    <p className="text-xs text-primary font-medium mb-2">Role: {project.role}</p>
                                )}

                                <p className="text-muted-foreground text-sm mb-4 flex-1">{project.description}</p>

                                <div className="flex justify-between items-center mt-auto pt-2 border-t border-border">
                                    <div className="flex space-x-3">
                                        {project.demoUrl && (
                                            <a
                                                href={project.demoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-foreground/70 hover:text-primary transition-colors duration-300"
                                                title="Live Demo"
                                            >
                                                <ExternalLink size={18} />
                                            </a>
                                        )}
                                        {project.isPrivate ? (
                                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                                <Lock size={14} /> Private Repo
                                            </span>
                                        ) : project.githubUrl && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-foreground/70 hover:text-primary transition-colors duration-300"
                                                title="View on GitHub"
                                            >
                                                <Github size={18} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a
                        href="https://github.com/nguyencongtuyenlp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cosmic-button w-fit flex items-center mx-auto gap-2"
                    >
                        Check My GitHub <ArrowRight size={18} />
                    </a>
                </div>
            </div>
        </section>
    )
}
