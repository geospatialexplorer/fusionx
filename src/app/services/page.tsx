import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Rocket } from "lucide-react";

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

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <section className="text-center mb-16">
        <div className="inline-block bg-primary text-primary-foreground p-3 rounded-full mb-4">
            <Rocket className="h-8 w-8" />
        </div>
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          Professional Services
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Need more than training? Our expert team handles a wide range of geospatial and digital services — designed to support industries, cities, and startups.
        </p>
      </section>

      <section className="max-w-4xl mx-auto">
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
      </section>
    </div>
  );
}
