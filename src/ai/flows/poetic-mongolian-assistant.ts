'use server';
/**
 * @fileOverview A Genkit flow for an AI assistant that generates poetic and emotionally rich phrases in Mongolian.
 *
 * - generatePoeticMongolianPhrase - A function that generates a poetic Mongolian phrase based on a given idea.
 * - PoeticMongolianAssistantInput - The input type for the generatePoeticMongolianPhrase function.
 * - PoeticMongolianAssistantOutput - The return type for the generatePoeticMongolianPhrase function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PoeticMongolianAssistantInputSchema = z.object({
  idea: z.string().describe('An initial idea or concept (in Mongolian or English) to be transformed into a poetic and emotionally rich Mongolian phrase.'),
});
export type PoeticMongolianAssistantInput = z.infer<typeof PoeticMongolianAssistantInputSchema>;

const PoeticMongolianAssistantOutputSchema = z.object({
  poeticPhrase: z.string().describe('A poetic and emotionally rich phrase in Mongolian.'),
});
export type PoeticMongolianAssistantOutput = z.infer<typeof PoeticMongolianAssistantOutputSchema>;

const poeticMongolianPrompt = ai.definePrompt({
  name: 'poeticMongolianAssistantPrompt',
  input: { schema: PoeticMongolianAssistantInputSchema },
  output: { schema: PoeticMongolianAssistantOutputSchema },
  prompt: `You are an AI assistant specialized in crafting poetic and emotionally rich phrases in Mongolian, inspired by themes of love, affection, and beauty.
Your goal is to take a given idea and transform it into a beautiful, heartfelt, and poetic phrase in the Mongolian language.
Ensure the output is solely in Mongolian and captures a deep emotional sentiment suitable for a romantic greeting card.

Here is the idea to work with: "{{{idea}}}"

Please provide only the poetic Mongolian phrase.
`,
});

const poeticMongolianAssistantFlow = ai.defineFlow(
  {
    name: 'poeticMongolianAssistantFlow',
    inputSchema: PoeticMongolianAssistantInputSchema,
    outputSchema: PoeticMongolianAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await poeticMongolianPrompt(input);
    return output!;
  }
);

export async function generatePoeticMongolianPhrase(input: PoeticMongolianAssistantInput): Promise<PoeticMongolianAssistantOutput> {
  return poeticMongolianAssistantFlow(input);
}
