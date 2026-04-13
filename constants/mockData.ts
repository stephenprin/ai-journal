export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood: string;
}

export const mockEntries: JournalEntry[] = [
  {
    id: '1',
    title: 'A Productive Day',
    content: 'Today I managed to complete all my tasks. I felt very focused and energized. I started with a morning workout, which always helps me clear my head. Then I tackled my most difficult project first. By lunch, I was already ahead of schedule. In the afternoon, I had a great brainstorming session with the team. I feel very satisfied with what I accomplished today.',
    date: '2023-10-25',
    mood: 'Happy',
  },
  {
    id: '2',
    title: 'Walk in the Park',
    content: 'The weather was beautiful today, so I took a long walk in the park. The autumn leaves are starting to turn, and the colors are stunning. I saw a few squirrels gathering nuts, and the air was crisp and fresh. It was so peaceful to just be out in nature for a while. It really helped me relax after a busy week.',
    date: '2023-10-24',
    mood: 'Relaxed',
  },
  {
    id: '3',
    title: 'Thoughtful Evening',
    content: 'I spent the evening reading a new book and reflecting on the past month. It has been a period of a lot of change, but I think I am handling it well. I am looking forward to what the next few weeks will bring. I am feeling quite optimistic about my new goals.',
    date: '2023-10-23',
    mood: 'Thoughtful',
  },
  {
    id: '4',
    title: 'Rainy Day Blues',
    content: 'It rained all day today. I felt a bit sluggish and did not get much done. I spent most of the day indoors, listening to the rain against the window. Sometimes it is okay to have a slow day, but I hope tomorrow will be more energetic. I did manage to catch up on some movies I wanted to see.',
    date: '2023-10-22',
    mood: 'Melancholy',
  },
];
