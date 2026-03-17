import { Brain, Eye, Server } from "lucide-react"

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    About <span className="text-primary">Me</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">AI Engineer &amp; Final-year AI Student</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            I am a creative and efficient AI Engineer specializing in building
                            multimodal AI agents and production-ready AI systems. I focus on
                            multimodal RAG, intent-routing, and local/edge deployment, with a
                            strong Computer Vision background for real-time, camera-based systems.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            My work includes two commercialized projects generating real revenue —
                            one with licensed source code — deployed into real traffic and retail
                            environments. I enjoy turning research ideas into reliable products with
                            measurable impact.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button">Get In Touch</a>
                            <a
                                href={`${import.meta.env.BASE_URL}Nguyen_Cong_Tuyen_CV.pdf`}
                                download
                                className="liquid-glass px-6 py-2"
                            >
                                Download CV
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-primary/60 shadow-lg">
                                <img
                                    src={`${import.meta.env.BASE_URL}avt.jpg`}
                                    alt="Nguyen Cong Tuyen"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="text-center text-sm text-muted-foreground">
                                <p className="font-semibold text-foreground">Nguyen Cong Tuyen</p>
                                <p>Final-year AI Student · Hanoi, Vietnam</p>
                                <p>Focus: AI Agents, Computer Vision, Deployment</p>
                            </div>
                        </div>

                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Brain className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">AI &amp; LLM Systems</h4>
                                    <p className="text-muted-foreground text-sm mt-1">
                                        Building multimodal AI agents with RAG, vLLM, and Qwen2-VL
                                        for real-world business automation.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Eye className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">Computer Vision</h4>
                                    <p className="text-muted-foreground text-sm mt-1">
                                        End-to-end pipelines with YOLOv8, OpenCV, and OCR engines
                                        achieving up to 99.4% mAP@0.5.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Server className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg">MLOps &amp; Deployment</h4>
                                    <p className="text-muted-foreground text-sm mt-1">
                                        Containerizing and shipping AI services with Docker, FastAPI,
                                        and cloud/on-prem GPU environments.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
