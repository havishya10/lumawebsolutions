'use server';

/**
 * @fileOverview A personalized greetings AI agent.
 *
 * - personalizedGreetings - A function that handles the personalized greetings process.
 * - PersonalizedGreetingsInput - The input type for the personalizedGreetings function.
 * - PersonalizedGreetingsOutput - The return type for the personalizedGreetings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedGreetingsInputSchema = z.object({
  isReturningVisitor: z
    .boolean()
    .describe('Whether the visitor is a returning visitor or not.'),
  referralSource: z
    .string()
    .optional()
    .describe('The source from which the visitor was referred, if any.'),
});
export type PersonalizedGreetingsInput = z.infer<
  typeof PersonalizedGreetingsInputSchema
>;

const PersonalizedGreetingsOutputSchema = z.object({
  greeting: z.string().describe('The personalized greeting message.'),
});
export type PersonalizedGreetingsOutput = z.infer<
  typeof PersonalizedGreetingsOutputSchema
>;

export async function personalizedGreetings(
  input: PersonalizedGreetingsInput
): Promise<PersonalizedGreetingsOutput> {
  return personalizedGreetingsFlow(input);
}

const personalizedGreetingsPrompt = ai.definePrompt({
  name: 'personalizedGreetingsPrompt',
  input: {schema: PersonalizedGreetingsInputSchema},
  output: {schema: PersonalizedGreetingsOutputSchema},
  prompt: `You are a website assistant that personalizes greetings for visitors.

  Based on the following information, generate a personalized greeting message:

  {{#if isReturningVisitor}}
  The visitor is a returning visitor.
  {{else}}
  The visitor is a new visitor.
  {{/if}}

  {{#if referralSource}}
  The visitor was referred from: {{{referralSource}}}.
  {{/if}}

  Keep the greeting concise and friendly.
  `,
});

const personalizedGreetingsFlow = ai.defineFlow(
  {
    name: 'personalizedGreetingsFlow',
    inputSchema: PersonalizedGreetingsInputSchema,
    outputSchema: PersonalizedGreetingsOutputSchema,
  },
  async input => {
    const {output} = await personalizedGreetingsPrompt(input);
    return output!;
  }
);
