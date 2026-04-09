export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
  sentiment: "Positive" | "Neutral" | "Negative";
  aiInsight: string;
}

export const MOCK_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "1",
    date: "2023-10-27",
    title: "A Productive Day",
    content: "Today was a very productive day. I managed to finish all my tasks ahead of schedule and even had time to go for a run. The weather was beautiful, which definitely helped with my mood.",
    mood: "😊 Happy",
    sentiment: "Positive",
    aiInsight: "It seems like physical activity and completing tasks are key drivers for your positive mood today. Consider maintaining this balance for continued well-being."
  },
  {
    id: "2",
    date: "2023-10-26",
    title: "Feeling a bit overwhelmed",
    content: "There's just so much to do and not enough time. I'm feeling a bit stressed about the upcoming deadlines. I need to take a break and clear my head.",
    mood: "😰 Stressed",
    sentiment: "Negative",
    aiInsight: "Your entries indicate a high level of stress related to time management. Breaking down larger tasks into smaller, manageable steps might help alleviate the feeling of being overwhelmed."
  },
  {
    id: "3",
    date: "2023-10-25",
    title: "Quiet Reflection",
    content: "Spent some time today thinking about my long-term goals. It's important to step back sometimes and make sure I'm still on the right track. Feeling calm and focused.",
    mood: "🧘 Calm",
    sentiment: "Positive",
    aiInsight: "Introspection seems to be a valuable practice for you, leading to a sense of focus. Incorporating regular reflection sessions could benefit your long-term planning."
  },
  {
    id: "4",
    date: "2023-10-24",
    title: "Regular Work Day",
    content: "Not much to report today. Just the usual routine. Work was fine, had lunch with a colleague, and watched some TV in the evening.",
    mood: "😐 Neutral",
    sentiment: "Neutral",
    aiInsight: "A stable routine can provide a sense of security, but you might find more engagement by introducing small new activities into your daily life."
  }
];
