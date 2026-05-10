export type QuestionType = 'choice' | 'text';

export interface Question {
  id: string;
  question: string;
  type: QuestionType;
  options?: string[];
  placeholder?: string;
}

export const ROAST_QUESTIONS: Question[] = [
  {
    id: 'desc',
    question: "Your friends would describe you as...",
    type: 'choice',
    options: ["The mom of the group", "The flaky one", "The funny one", "The overthinker"]
  },
  {
    id: 'party',
    question: "At a party you’re...",
    type: 'choice',
    options: ["On your phone", "Dancing", "Talking to one person all night", "Already left"]
  },
  {
    id: 'emoji',
    question: "Your most used emoji",
    type: 'text',
    placeholder: "e.g. 💀, 🤡, ✨"
  },
  {
    id: 'cancel',
    question: "Your go-to excuse for canceling plans",
    type: 'choice',
    options: ["'I'm not feeling well'", "'Work is crazy right now'", "'I forgot I had a thing'", "No excuse, just ghost"]
  },
  {
    id: 'spotify',
    question: "Pick your Spotify vibe",
    type: 'choice',
    options: ["Sad indie", "Hype rap", "Lo-fi chill", "Pop girlie"]
  },
  {
    id: 'insta',
    question: "How often do you post on Instagram?",
    type: 'choice',
    options: ["Multiple times a day", "Once a week", "Once a year", "I'm a silent lurker"]
  },
  {
    id: 'utility',
    question: "Your friends come to you for...",
    type: 'choice',
    options: ["Advice", "Gossip", "A good time", "Nothing, you’re useless"]
  },
  {
    id: 'toxic',
    question: "What's your toxic trait?",
    type: 'text',
    placeholder: "e.g. Thinking I can fix them"
  }
];
