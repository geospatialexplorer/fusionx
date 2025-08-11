"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { courses } from "@/lib/data";
import { getCourseRecommendations } from "./actions";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  userInterests: z
    .string()
    .min(10, { message: "Please describe your interests in at least 10 characters." })
    .max(500, { message: "Please keep your interests under 500 characters." }),
  completedCourses: z.array(z.string()).optional(),
});

export default function RecommendationsPage() {
  const [recommendation, setRecommendation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userInterests: "",
      completedCourses: [],
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendation("");
    const result = await getCourseRecommendations(values);
    setIsLoading(false);

    if (result.success && result.data?.recommendedCourses) {
      setRecommendation(result.data.recommendedCourses);
    } else {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: result.error || "There was a problem with your request.",
      });
    }
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          Personalized Course Recommendations
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Let our AI guide you to the perfect next step in your learning journey.
        </p>
      </div>

      <Card>
        <CardContent className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="userInterests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Your Interests</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., environmental science, urban planning, web development, data analysis"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe your interests and what you hope to learn.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="completedCourses"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-lg">Completed Courses</FormLabel>
                      <FormDescription>
                        Select any courses you have already completed.
                      </FormDescription>
                    </div>
                    {courses.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="completedCourses"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.title)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...(field.value || []), item.title])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.title
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.title}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Getting Recommendations...
                  </>
                ) : (
                  "Find My Next Course"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {(isLoading || recommendation) && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Your AI-Powered Suggestions</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
               <div className="space-y-2">
                <p className="text-muted-foreground">Analyzing your profile...</p>
              </div>
            ) : (
              <div className="prose prose-sm max-w-none text-foreground">
                <p>{recommendation}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
