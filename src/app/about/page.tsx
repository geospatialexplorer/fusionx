import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, GraduationCap, Briefcase } from "lucide-react";

const trainingPrograms = [
    "Web GIS (Frontend + Backend with real-time mapping)",
    "Drone Photogrammetry (Flying + Processing + Outputs)",
    "GeoAI (AI + Machine Learning for spatial problems)",
    "Python for GIS (Automation, analysis, scripting)",
    "Open Source GIS (QGIS, PostGIS, GeoServer & more)",
];

const whyChooseUs = [
    "Skill-based learning with real project exposure",
    "Certified trainers & GIS experts",
    "Industry collaborations and project support",
    "Custom training modules for institutions & firms",
];

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:py-24">
            <section className="text-center mb-16">
                 <div className="inline-block bg-primary text-primary-foreground p-3 rounded-full mb-4">
                    <GraduationCap className="h-8 w-8" />
                </div>
                <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
                    What We Do Best: Train
                </h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                    Our core focus is hands-on, practical geospatial training. Whether you're new to GIS or want to master AI-driven mapping, we’ve designed our courses to get you job-ready, fast.
                </p>
            </section>

            <section className="grid md:grid-cols-2 gap-12 items-center mb-24">
                <div>
                    <h2 className="font-headline text-3xl font-semibold mb-6">
                        💡 Our Signature Training Programs
                    </h2>
                    <ul className="space-y-4">
                        {trainingPrograms.map((program, index) => (
                            <li key={index} className="flex items-start">
                                <div className="bg-primary/20 text-primary rounded-full p-1.5 mr-4 mt-1">
                                    <Check className="h-4 w-4" />
                                </div>
                                <span className="text-muted-foreground text-lg">{program}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex justify-center">
                    <Card className="w-full max-w-md shadow-lg">
                         <CardHeader>
                            <div className="mx-auto bg-secondary text-secondary-foreground p-3 rounded-full mb-2">
                               <Briefcase className="h-8 w-8" />
                            </div>
                            <CardTitle className="text-center font-headline text-2xl">Why FusionXpatial?</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <ul className="space-y-4">
                                {whyChooseUs.map((reason, index) => (
                                    <li key={index} className="flex items-start">
                                        <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" />
                                        <span className="text-muted-foreground">{reason}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </div>
    );
}
