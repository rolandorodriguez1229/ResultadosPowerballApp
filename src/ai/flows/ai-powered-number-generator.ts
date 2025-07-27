'use server';

/**
 * @fileOverview An AI-powered lottery number generator.
 *
 * - generateLuckyNumbers - A function that generates lottery number suggestions.
 * - GenerateLuckyNumbersInput - The input type for the generateLuckyNumbers function.
 * - GenerateLuckyNumbersOutput - The return type for the generateLuckyNumbers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLuckyNumbersInputSchema = z.object({
  lotteryType: z
    .enum(['Powerball', 'Mega Millions'])
    .describe('The type of lottery for which to generate numbers.'),
  numberOfSets: z
    .number()
    .int()
    .min(1)
    .max(5)
    .default(1)
    .describe('The number of sets of lucky numbers to generate.'),
});
export type GenerateLuckyNumbersInput = z.infer<typeof GenerateLuckyNumbersInputSchema>;

const GenerateLuckyNumbersOutputSchema = z.object({
  luckyNumbers: z
    .array(z.array(z.number().int()))
    .describe('An array of sets of lucky numbers for the specified lottery.'),
});
export type GenerateLuckyNumbersOutput = z.infer<typeof GenerateLuckyNumbersOutputSchema>;

export async function generateLuckyNumbers(input: GenerateLuckyNumbersInput): Promise<GenerateLuckyNumbersOutput> {
  return generateLuckyNumbersFlow(input);
}

const analyzeHistoricalData = ai.defineTool(
  {
    name: 'analyzeHistoricalData',
    description: 'Analyzes historical lottery data to identify potentially lucky numbers.',
    inputSchema: z.object({
      lotteryType: z
        .enum(['Powerball', 'Mega Millions'])
        .describe('The type of lottery to analyze.'),
    }),
    outputSchema: z.array(z.number().int()),
  },
  async input => {
    // Placeholder implementation - replace with actual analysis logic
    // In a real application, this would fetch historical data from a database
    // and perform statistical analysis to identify frequently drawn numbers.
    const luckyNumbers = Array.from({length: 5}, () => Math.floor(Math.random() * 69) + 1);

    // Ensure numbers are unique
    return [...new Set(luckyNumbers)].slice(0, 5);
  }
);

const generateLuckyNumbersPrompt = ai.definePrompt({
  name: 'generateLuckyNumbersPrompt',
  tools: [analyzeHistoricalData],
  input: {schema: GenerateLuckyNumbersInputSchema},
  output: {schema: GenerateLuckyNumbersOutputSchema},
  prompt: `You are a lottery number generator. You will analyze historical lottery data and generate potentially lucky numbers for the user, using the analyzeHistoricalData tool.

The user is playing {{{lotteryType}}}. Generate {{{numberOfSets}}} sets of numbers.

Return a JSON object with a "luckyNumbers" field containing an array of number sets. Each number set should be an array of integers. Do not repeat numbers in a given set.
`,
});

const generateLuckyNumbersFlow = ai.defineFlow(
  {
    name: 'generateLuckyNumbersFlow',
    inputSchema: GenerateLuckyNumbersInputSchema,
    outputSchema: GenerateLuckyNumbersOutputSchema,
  },
  async input => {
    const numberOfSets = input.numberOfSets;
    const luckyNumbersSets: number[][] = [];

    for (let i = 0; i < numberOfSets; i++) {
      const {luckyNumbers} = await generateLuckyNumbersPrompt(input);
      luckyNumbersSets.push(luckyNumbers![0]);
    }

    return {luckyNumbers: [].concat([luckyNumbersSets])};
  }
);
