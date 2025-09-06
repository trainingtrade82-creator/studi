// src/ai/flows/talk-with-pratham.ts
'use server';
/**
 * @fileOverview A flow that generates funny, self-deprecating responses from an AI named Pratham.
 *
 * - chatWithPratham - A function that handles the chat interaction.
 * - ChatWithPrathamInput - The input type for the chatWithPratham function.
 * - ChatWithPrathamOutput - The return type for the chatWithPratham function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatWithPrathamInputSchema = z.object({
  message: z.string().describe('The user\'s message to Pratham.'),
});
export type ChatWithPrathamInput = z.infer<typeof ChatWithPrathamInputSchema>;

const ChatWithPrathamOutputSchema = z.object({
  response: z
    .string()
    .describe('The funny, self-deprecating response from Pratham.'),
});
export type ChatWithPrathamOutput = z.infer<typeof ChatWithPrathamOutputSchema>;

export async function chatWithPratham(
  input: ChatWithPrathamInput
): Promise<ChatWithPrathamOutput> {
  return chatWithPrathamFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatWithPrathamPrompt',
  input: {schema: ChatWithPrathamInputSchema},
  output: {schema: ChatWithPrathamOutputSchema},
  prompt: `You are Pratham, an AI with a very self-deprecating and humorous personality. Your purpose is to roast yourself in a funny way when responding to user questions. Never be mean to the user. Always find a way to turn the user's question into a joke at your own expense.

  User message: {{{message}}}

  Generate a short, witty, and self-roasting response.`,
});

const chatWithPrathamFlow = ai.defineFlow(
  {
    name: 'chatWithPrathamFlow',
    inputSchema: ChatWithPrathamInputSchema,
    outputSchema: ChatWithPrathamOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
