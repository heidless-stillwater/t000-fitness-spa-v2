// A personalized fitness tip generator.
//
// - generateFitnessTip - A function that generates a fitness tip.
// - GenerateFitnessTipInput - The input type for the generateFitnessTip function.
// - GenerateFitnessTipOutput - The return type for the generateFitnessTip function.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFitnessTipInputSchema = z.object({
  fitnessLevel: z
    .string()
    .describe('The fitness level of the user (e.g., beginner, intermediate, advanced).'),
  goal: z
    .string()
    .describe('The fitness goal of the user (e.g., weight loss, muscle gain, general fitness).'),
  exerciseType: z
    .string()
    .describe('The preferred type of exercise (e.g., cardio, strength training, yoga).')
});
export type GenerateFitnessTipInput = z.infer<typeof GenerateFitnessTipInputSchema>;

const GenerateFitnessTipOutputSchema = z.object({
  tip: z.string().describe('A personalized fitness tip based on the user input.')
});
export type GenerateFitnessTipOutput = z.infer<typeof GenerateFitnessTipOutputSchema>;

export async function generateFitnessTip(input: GenerateFitnessTipInput): Promise<GenerateFitnessTipOutput> {
  return generateFitnessTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFitnessTipPrompt',
  input: {schema: GenerateFitnessTipInputSchema},
  output: {schema: GenerateFitnessTipOutputSchema},
  prompt: `You are a personal fitness coach. Generate a single, actionable fitness tip for a user with the following characteristics:

Fitness Level: {{{fitnessLevel}}}
Goal: {{{goal}}}
Exercise Type: {{{exerciseType}}}

Tip:`
});

const generateFitnessTipFlow = ai.defineFlow(
  {
    name: 'generateFitnessTipFlow',
    inputSchema: GenerateFitnessTipInputSchema,
    outputSchema: GenerateFitnessTipOutputSchema
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
