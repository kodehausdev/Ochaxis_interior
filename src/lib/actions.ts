"use server";

import { z } from "zod";
import { getStyleQuizRecommendation } from "@/ai/flows/style-quiz-recommendation";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors below.",
    };
  }

  // In a real application, you would send this data to your backend, email service, or CRM.
  console.log("Contact Form Submitted:", validatedFields.data);

  return {
    message: "Thank you for your message! We will get back to you shortly.",
    errors: {},
  };
}


export async function getQuizRecommendationsAction(answers: string) {
  try {
    const result = await getStyleQuizRecommendation({ answers });
    if (result && result.recommendations) {
      return { success: true, data: result.recommendations };
    }
    return { success: false, error: "Could not generate recommendations from the provided answers." };
  } catch (error) {
    console.error("AI recommendation error:", error);
    return { success: false, error: "An unexpected error occurred while generating recommendations." };
  }
}
