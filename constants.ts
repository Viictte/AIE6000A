import { StoryOption } from './types';

export const HERO_STORIES: StoryOption[] = [
  {
    id: 'odyssey',
    title: 'The Little Odyssey',
    description: 'Sail the seas as a brave Greek hero.',
    scriptContext: "A reimagining of Homer's The Odyssey. Key events: Sailing a wooden Greek ship across the blue ocean, outsmarting a silly (friendly) Cyclops, and navigating past the singing Sirens. The child wears ancient Greek armor and a helmet.",
    imagePrompt: 'A digital illustration of a brave child wearing ancient Greek armor standing on the deck of a wooden ship, blue ocean background, bright sunny day, cartoon style storybook art.',
  },
  {
    id: 'space',
    title: 'Galactic Explorer',
    description: 'Travel to the moon and beyond!',
    scriptContext: "A sci-fi adventure. Key events: Launching a red rocket ship into space, walking on the cratered surface of the Moon, and having a picnic with friendly green aliens. The child wears a white astronaut suit with a bubble helmet.",
    imagePrompt: 'A digital illustration of a child wearing a white astronaut suit standing on the surface of the moon, starry galaxy background, earth in the distance, colorful cartoon style.',
  },
  {
    id: 'jungle',
    title: 'Jungle Adventure',
    description: 'Swing through the trees with animal friends.',
    scriptContext: "A jungle exploration adventure. Key events: Hacking through tall grass with a stick, swinging on vines like Tarzan, and discovering a hidden ancient stone temple filled with friendly monkeys. The child wears safari explorer gear.",
    imagePrompt: 'A digital illustration of a child explorer wearing safari gear in a lush green jungle, surrounded by friendly colorful parrots and monkeys, soft lighting, detailed storybook art.',
  },
  {
    id: 'wizard',
    title: 'The Magic School',
    description: 'Cast spells and brew potions.',
    scriptContext: "A magical adventure at a wizard academy. Key events: Receiving a magic wand, learning a levitation spell to make a feather float, and flying on a broomstick around a castle tower. The child wears a wizard robe and a pointed hat.",
    imagePrompt: 'A digital illustration of a child wizard wearing a robe and holding a glowing wand inside a magical stone castle library, floating books, magical sparkles, warm atmosphere.',
  }
];

export const PLACEHOLDER_IMAGE = "https://picsum.photos/400/400";