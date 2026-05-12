export type QuestionType = 'choice' | 'text';

export interface Question {
  id: string;
  question: string;
  type: QuestionType;
  options?: string[];
  /** When set on `choice`, shows an "Other" option with a text field; stored answer is what they type. */
  allowOther?: boolean;
  placeholder?: string;
}

export const ROAST_QUESTIONS: Question[] = [
  {
    id: 'desc',
    question: "Your friends would describe you as...",
    type: 'choice',
    options: ["The mom of the group", "The flaky one", "The funny one", "The overthinker"],
    allowOther: true,
    placeholder: "How they'd describe you…",
  },
  {
    id: 'party',
    question: "At a party you’re...",
    type: 'choice',
    options: ["On your phone", "Dancing", "Talking to one person all night", "Already left"],
    allowOther: true,
    placeholder: "Describe what you're doing…",
  },
  {
    id: 'emoji',
    question: "Your most used emoji",
    type: 'choice',
    options: ["💀", "🤡", "✨", "😭"],
    allowOther: true,
    placeholder: "Your emoji…",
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
    options: ["Sad indie", "Hype rap", "Lo-fi chill", "Pop girlie"],
    allowOther: true,
    placeholder: "Your vibe…",
  },
  {
    id: 'insta',
    question: "How often do you post on Instagram?",
    type: 'choice',
    options: ["Multiple times a day", "Once a week", "Once a year", "I'm a silent lurker"],
    allowOther: true,
    placeholder: "How often…",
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
    type: 'choice',
    options: [
      "Thinking I can fix them",
      "Main character syndrome",
      "I'm fine (I'm not fine)",
      "Can't say no",
    ],
    allowOther: true,
    placeholder: "Your toxic trait…",
  }
];
