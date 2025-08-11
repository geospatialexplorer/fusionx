import { courses } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export async function generateStaticParams() {
  return courses.map((course) => ({
    id: course.id,
  }));
}

export default function CoursePage({ params }: { params: { id: string } }) {
  const course = courses.find((c) => c.id === params.id);

  if (!course) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <div className="mb-4">
            <Badge variant="secondary">{course.category}</Badge>
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl mb-6">
            {course.title}
          </h1>
          <div className="relative aspect-video w-full mb-8 rounded-lg overflow-hidden">
            <Image
              src={course.image}
              alt={course.title}
              fill
              className="object-cover"
              data-ai-hint={course.dataAiHint}
            />
          </div>
          
          <div className="prose prose-lg max-w-none">
            <h2 className="font-headline text-2xl font-semibold mb-4">About this course</h2>
            <p className="text-muted-foreground">{course.longDescription}</p>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 p-6 bg-card border rounded-lg shadow-sm">
            <h3 className="font-headline text-xl font-semibold mb-4">What you'll learn</h3>
            <ul className="space-y-3 mb-6">
              {course.learningOutcomes.map((outcome, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" />
                  <span className="text-muted-foreground">{outcome}</span>
                </li>
              ))}
            </ul>

            <h3 className="font-headline text-xl font-semibold mb-4">Prerequisites</h3>
            <ul className="space-y-3 mb-8">
               {course.prerequisites.map((prereq, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-1" />
                  <span className="text-muted-foreground">{prereq}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Enroll Now</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
