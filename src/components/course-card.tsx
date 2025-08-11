import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Course } from "@/lib/types";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all group-hover:shadow-lg group-hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="aspect-video overflow-hidden">
            <Image
              src={course.image}
              alt={course.title}
              width={600}
              height={400}
              className="object-cover w-full h-full transition-transform group-hover:scale-105"
              data-ai-hint={course.dataAiHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">
            {course.title}
          </CardTitle>
          <p className="mt-2 text-muted-foreground">{course.description}</p>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex justify-between items-center">
          <Badge variant={course.category === 'Beginner' ? 'default' : course.category === 'Intermediate' ? 'secondary' : 'outline'}>{course.category}</Badge>
           <Button variant="link" className="p-0 h-auto">
            View Details &rarr;
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
