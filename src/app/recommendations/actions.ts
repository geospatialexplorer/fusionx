"use server";

import { personalizedCourseRecommendations, PersonalizedCourseRecommendationsOutput } from "@/ai/flows/course-recommendation";
import { z } from "zod";

const formSchema = z.object({
  userInterests: z.string().min(10, "Please describe your interests in a bit more detail."),
  completedCourses: z.array(z.string()).optional(),
});

type RecommendationResult = {
    success: boolean;
    data?: PersonalizedCourseRecommendationsOutput;
    error?: string;
}

export async function getCourseRecommendations(values: z.infer<typeof formSchema>): Promise<RecommendationResult> {
  try {
    const validatedValues = formSchema.parse(values);
    const result = await personalizedCourseRecommendations({
      userInterests: validatedValues.userInterests,
      completedCourses: validatedValues.completedCourses?.join(', ') || 'None',
    });
    return { success: true, data: result };
  } catch (error) {
    if (error instanceof z.ZodError) {
        return { success: false, error: error.errors.map(e => e.message).join(', ') };
    }
    console.error("Error getting course recommendations:", error);
    return { success: false, error: "An unexpected error occurred. Please try again later." };
  }
}
