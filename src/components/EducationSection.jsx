import { GraduationCap, BookOpen, Calendar, BadgeCheck } from "lucide-react"

export const EducationSection = () => {
    return (
        <section id="education" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    Education <span className="text-primary">&amp; Coursework</span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <GraduationCap className="h-6 w-6 text-primary" />
                            </div>
                            <div className="text-left">
                                <h3 className="text-xl font-semibold">FPT University Hanoi, Vietnam</h3>
                                <p className="text-muted-foreground mt-1">
                                    B.Sc. in Artificial Intelligence · Final-year Student (Year 4)
                                </p>
                                <div className="flex flex-wrap gap-3 mt-4 text-sm text-muted-foreground">
                                    <span className="inline-flex items-center gap-2">
                                        <Calendar className="h-4 w-4" />
                                        2022 – Aug 2026
                                    </span>
                                    <span className="inline-flex items-center gap-2">
                                        <BadgeCheck className="h-4 w-4" />
                                        GPA: 3.5/4.0
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <BookOpen className="h-6 w-6 text-primary" />
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Relevant Coursework</h4>
                                <ul className="mt-3 space-y-2 text-sm text-muted-foreground list-disc pl-4">
                                    <li>Deep Learning (CNN, RNN, Transformer)</li>
                                    <li>Computer Vision</li>
                                    <li>NLP &amp; Machine Learning</li>
                                    <li>Data Structures &amp; Algorithms</li>
                                    <li>Calculus, Linear Algebra, Probability &amp; Statistics</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

