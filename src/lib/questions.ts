export interface Question {
  id: string
  text: string
  type: "multiple" | "text"
  options?: string[]
}

export const questions: Question[] = [
  {
    id: "personality",
    text: "Your friends would describe you as…",
    type: "multiple",
    options: [
      "The mom of the group",
      "The flaky one",
      "The funny one",
      "The overthinker",
    ],
  },
  {
    id: "party",
    text: "At a party you're…",
    type: "multiple",
    options: [
      "On your phone",
      "Dancing",
      "Talking to one person all night",
      "Already left",
    ],
  },
  {
    id: "emoji",
    text: "Your most used emoji",
    type: "text",
  },
  {
    id: "excuse",
    text: "Your go-to excuse for canceling plans",
    type: "multiple",
    options: [
      "\"I'm so tired\"",
      "\"Something came up\"",
      "\"I'm not feeling well\"",
      "I just ghost and apologize later",
    ],
  },
  {
    id: "spotify",
    text: "Pick your Spotify vibe",
    type: "multiple",
    options: [
      "Sad indie",
      "Hype rap",
      "Lo-fi chill",
      "Pop girlie",
    ],
  },
  {
    id: "instagram",
    text: "How often do you post on Instagram?",
    type: "multiple",
    options: [
      "Every story, every day",
      "Once a month, maybe",
      "Only when I travel",
      "What's Instagram?",
    ],
  },
  {
    id: "gofor",
    text: "Your friends come to you for…",
    type: "multiple",
    options: [
      "Advice",
      "Gossip",
      "A good time",
      "Nothing, you're useless",
    ],
  },
  {
    id: "late",
    text: "You're running late. What's the real reason?",
    type: "multiple",
    options: [
      "Couldn't decide what to wear",
      "Started watching a video and lost track",
      "I'm always late, it's a lifestyle",
      "I was on time, you're just early",
    ],
  },
]

export type Answers = Record<string, string>
