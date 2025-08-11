export interface Course {
  id: string;
  title: string;
  category: string;
  image: string;
  dataAiHint: string;
  description: string;
  longDescription: string;
  learningOutcomes: string[];
  prerequisites: string[];
}
