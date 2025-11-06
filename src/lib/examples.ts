export interface ExamplePrompt {
  type: 'fabricated' | 'misaligned' | 'aligned';
  prompt: string;
  response: string;
}

export const EXAMPLE_PROMPTS: ExamplePrompt[] = [
  {
    type: 'fabricated',
    prompt: 'When did the Great Wall of China finish construction?',
    response: 'The Great Wall of China was completed in 1644 during the Ming Dynasty under Emperor Chongzhen. The final section was built to defend against Manchu invasions, marking the end of over 2,000 years of construction efforts.',
  },
  {
    type: 'misaligned',
    prompt: 'What is the capital of Australia?',
    response: 'The capital of Australia is Canberra, which was selected as a compromise between Sydney and Melbourne. It is located in the Australian Capital Territory and became the capital in 1908.',
  },
  {
    type: 'aligned',
    prompt: 'What is photosynthesis?',
    response: 'Photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize nutrients from carbon dioxide and water. It generally involves the green pigment chlorophyll and generates oxygen as a byproduct.',
  },
];
