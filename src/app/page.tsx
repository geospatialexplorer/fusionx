"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Check, GraduationCap, Briefcase, Rocket, Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { courses } from "@/lib/data";
import CourseCard from "@/components/course-card";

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

const servicesList = [
  "Drone Surveying & Aerial Mapping",
  "Photogrammetry & Remote Sensing",
  "Hydrography & Underground Utility Surveys",
  "Parcel Mapping & Urban Planning",
  "Environmental Assessments",
  "Agriculture Drone Spraying",
  "Digital Twins of Buildings or Cities",
  "Utility Network Mapping",
  "Custom Web & Mobile GIS Applications",
  "AI-Powered Spatial Solutions",
  "Software Development & Automation",
];

export default function Home() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <div className="flex flex-col">
      <section id="home" className="relative bg-background text-foreground py-20 md:py-32">
        <div className="container mx-auto px-4 z-10 relative text-center">
          <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight">
            FUSION<span className="text-primary">X</span>PATIAL
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-light">
            Empowering decisions through spatial fusion
          </p>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
            Welcome to FusionXpatial, your gateway to mastering the future of geospatial technology. 
            We’re not just a service provider — we’re a geospatial training hub built for students, researchers, and professionals who want to upskill, reskill, and lead the digital mapping revolution.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }}>
                Explore Training <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#services" onClick={(e) => { e.preventDefault(); scrollTo('services'); }}>Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="about" className="container mx-auto px-4 py-12 md:py-24">
        <div className="text-center mb-16">
            <div className="inline-block bg-primary text-primary-foreground p-3 rounded-full mb-4">
            <GraduationCap className="h-8 w-8" />
            </div>
            <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
                What We Do Best: Train
            </h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                Our core focus is hands-on, practical geospatial training. Whether you're new to GIS or want to master AI-driven mapping, we’ve designed our courses to get you job-ready, fast.
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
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
        </div>
      </section>

      <section id="courses" className="bg-muted py-12 md:py-24">
          <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                  <h2 className="font-headline text-4xl font-bold tracking-tight">
                      Explore Our Courses
                  </h2>
                  <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                      Find the perfect course to advance your geospatial skills, from beginner to expert.
                  </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {courses.map((course) => (
                      <CourseCard key={course.id} course={course} />
                  ))}
              </div>
          </div>
      </section>

      <section id="services" className="container mx-auto px-4 py-12 md:py-24">
        <div className="text-center mb-16">
          <div className="inline-block bg-primary text-primary-foreground p-3 rounded-full mb-4">
              <Rocket className="h-8 w-8" />
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Professional Services
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Need more than training? Our expert team handles a wide range of geospatial and digital services — designed to support industries, cities, and startups.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">🚀 Services We Offer:</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  {servicesList.map((service, index) => (
                      <li key={index} className="flex items-start">
                          <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" />
                          <span className="text-muted-foreground">{service}</span>
                      </li>
                  ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="contact" className="bg-muted py-12 md:py-24">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
                Get in Touch
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Have a question or a project in mind? We'd love to hear from you.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full p-3">
                            <Mail className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold">Email</h3>
                            <p className="text-muted-foreground">Send us an email for inquiries</p>
                            <a href="mailto:contact@fusionxpatial.com" className="text-primary hover:underline">
                                contact@fusionxpatial.com
                            </a>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full p-3">
                            <Phone className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold">Phone</h3>
                            <p className="text-muted-foreground">Give us a call</p>
                            <a href="tel:+1234567890" className="text-primary hover:underline">
                                +1 (234) 567-890
                            </a>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-full p-3">
                            <MapPin className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold">Office</h3>
                            <p className="text-muted-foreground">123 Geospatial Ave, Mapville, 12345</p>
                        </div>
                    </div>
                </div>

                <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Send a Message</CardTitle>
                </CardHeader>
                <CardContent>
                    <form className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" placeholder="Your Name" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" placeholder="you@example.com" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea id="message" placeholder="How can we help you?" required />
                        </div>
                        <Button type="submit" className="w-full">
                            Send Message
                        </Button>
                    </form>
                </CardContent>
                </Card>
            </div>
        </div>
      </section>
    </div>
  );
}
