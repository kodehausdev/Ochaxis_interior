'use server';

/**
 * @fileOverview A style quiz recommendation AI agent.
 *
 * - getStyleQuizRecommendation - A function that takes style quiz answers and returns personalized interior design recommendations.
 * - StyleQuizInput - The input type for the getStyleQuizRecommendation function.
 * - StyleQuizOutput - The return type for the getStyleQuizRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StyleQuizInputSchema = z.object({
  answers: z
    .string()
    .describe(
      'A string containing the answers to the style quiz questions.'
    ),
});
export type StyleQuizInput = z.infer<typeof StyleQuizInputSchema>;

const StyleQuizOutputSchema = z.object({
  recommendations: z
    .string()
    .describe(
      'Personalized interior design recommendations based on the quiz answers.'
    ),
});
export type StyleQuizOutput = z.infer<typeof StyleQuizOutputSchema>;

export async function getStyleQuizRecommendation(
  input: StyleQuizInput
): Promise<StyleQuizOutput> {
  return styleQuizRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'styleQuizRecommendationPrompt',
  input: {schema: StyleQuizInputSchema},
  output: {schema: StyleQuizOutputSchema},
  prompt: `You are an expert interior design consultant at Ochaxis Interiors.

  Based on the user's answers to the style quiz, provide personalized interior design recommendations.
  Consider the user's preferences and suggest specific styles, furniture, and decor elements that align with their taste.

  Answers: {{{answers}}}
  `,
});

const styleQuizRecommendationFlow = ai.defineFlow(
  {
    name: 'styleQuizRecommendationFlow',
    inputSchema: StyleQuizInputSchema,
    outputSchema: StyleQuizOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
