# **App Name**: RoastMe

## Core Features:

- Dynamic Questionnaire: Interactive, multi-step questionnaire for users to provide input about their personality and habits through multiple choice and text fields.
- AI Roast Generation Tool: Utilize a generative AI tool to create personalized, savage, and humorous 4-6 sentence roasts based on the user's questionnaire responses.
- Personalized Roast Display & Type Label: Present the AI-generated roast on a stylish card, complete with the user's name and an AI-assigned 'Personality Type' label.
- Unique Friend Roast Link Generation: Generate unique, shareable links that enable users to invite friends into the 'Roast a Friend' flow, teasing their own roast.
- Shareable Roast Card Image Export: Allow users to instantly generate and download their personalized roast card as an image for sharing on social media platforms.
- Friend Referral & Reveal Flow: When a friend opens a shared link, guide them through their own questionnaire and roast generation, then reveal both roasts side-by-side.
- Supabase Data Storage: Store user questionnaire responses, generated roasts, and share link data using Supabase (Postgres) for persistence and retrieval.

## Style Guidelines:

- Color scheme: Dark. Primary: A bold, fiery orange (#E66E19) to evoke a 'roasted' yet energetic and playful feel, standing out against a dark background. Background: A subtle, desaturated charcoal with an orange undertone (#2A2422) for depth and intensity. Accent: A vibrant, warm yellow (#FFDC4B) for highlights and calls to action, drawing attention and adding a touch of humor.
- Headline and body font: 'Space Grotesk' (sans-serif) for a modern, slightly techy, and sharp aesthetic that matches the AI-powered and witty nature of the app. This font works well for both headings and the relatively short text blocks of roasts and questions.
- Use clean, modern, and slightly bold line icons consistent with the shadcn/ui library, focusing on clarity for actions like sharing and navigation.
- A card-centric design for displaying roasts and questionnaire steps, emphasizing visual clarity and strong call-to-action buttons. Prioritize mobile-first responsiveness for seamless sharing and interaction on all devices.
- Subtle, fluid animations using Framer Motion for premium-feeling transitions, particularly for the roast reveal, questionnaire progression, and loading states like 'Analyzing your personality… this might hurt'.