
'use server';
/**
 * @fileOverview A Genkit flow for generating a personalized roast and personality type based on user answers to a questionnaire.
 *
 * - generatePersonalRoast - A function that orchestrates the roast generation process.
 * - GeneratePersonalRoastInput - The input type for the generatePersonalRoast function.
 * - GeneratePersonalRoastOutput - The return type for the generatePersonalRoast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalRoastInputSchema = z.object({
  userName: z.string().describe('The name of the user to be roasted.'),
  answers:
    z.array(
      z.object({
        question: z.string().describe('The question asked.'),
        answer: z.string().describe("The user's answer to the question."),
      })
    )
    .describe('An array of questions and their corresponding answers from the user questionnaire.'),
  additionalNotes: z.string().optional().describe('Optional extra details the user wrote about themselves.'),
});
export type GeneratePersonalRoastInput = z.infer<typeof GeneratePersonalRoastInputSchema>;

const GeneratePersonalRoastOutputSchema = z.object({
  roast:
    z.string()
    .describe('A 4-6 sentence personalized, savage, and humorous roast of the user.'),
  personalityType:
    z.string()
    .describe('A funny personality type label that fits the user based on their answers.'),
});
export type GeneratePersonalRoastOutput = z.infer<typeof GeneratePersonalRoastOutputSchema>;

export async function generatePersonalRoast(
  input: GeneratePersonalRoastInput
): Promise<GeneratePersonalRoastOutput> {
  return generatePersonalRoastFlow(input);
}

const roastPrompt = ai.definePrompt({
  name: 'generatePersonalRoastPrompt',
  input: {schema: GeneratePersonalRoastInputSchema},
  output: {schema: GeneratePersonalRoastOutputSchema},
  prompt: `You are the world's most feared celebrity roast comedian. Your wit is surgical, your observations are devastating, and you have zero filter. 

Your mission: Generate a personalized, bone-deep roast for {{{userName}}} based on their questionnaire answers. 

Rules of Engagement:
1. BE MERCILESS. This isn't a "light ribbing". This is a character assassination.
2. BE SPECIFIC. Use their answers as a weapon. If they said they are "the funny one," mock their desperate need for validation. 
3. BE LITERARY. Use sharp metaphors, clever insults, and rhythmic delivery. The roast must be 4-6 sentences long.
4. THE PERSONALITY TYPE: Create a label that is both a diagnosis and an insult. It should make them rethink their life choices.

User's Questionnaire Data:
{{#each answers}}
- {{question}}: {{answer}}
{{/each}}
{{#if additionalNotes}}
Optional extra context from the user:
{{{additionalNotes}}}
{{/if}}`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const generatePersonalRoastFlow = ai.defineFlow(
  {
    name: 'generatePersonalRoastFlow',
    inputSchema: GeneratePersonalRoastInputSchema,
    outputSchema: GeneratePersonalRoastOutputSchema,
  },
  async input => {
    const {output} = await roastPrompt(input);
    if (!output) {
      throw new Error('The AI was too stunned by your fucking mediocrity to generate a roast.');
    }
    return output;
  }
);
