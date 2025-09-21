import { ChatThread, Note } from "@shared/schema";

// Mock AI responses for different verses
const verseExplanations: Record<string, string[]> = {
  // John 3 - Born Again conversation
  'John 3:16': [
    "The famous verse 'For God so loved the world' encapsulates the entire gospel message. God's love is universal, sacrificial, and redemptive. Through Christ's sacrifice, eternal life is offered freely to all who believe."
  ],
  'John 3': [
    "This passage reveals God's heart for humanity through the conversation between Jesus and Nicodemus. The concept of being 'born again' speaks to a spiritual transformation that goes beyond physical birth.",
    "In this dialogue, Jesus uses the metaphor of birth to explain salvation. Just as physical birth brings us into the physical world, spiritual birth through faith in Christ brings us into God's kingdom.",
    "Jesus distinguishes between earthly wisdom and heavenly truth. While Nicodemus, a learned teacher, struggles to understand spiritual concepts, Jesus reveals that divine understanding comes through faith and the work of the Holy Spirit."
  ],
  
  // Deuteronomy 28 - Blessings and Curses
  'Deuteronomy 28:13': [
    "This powerful verse speaks of God's promise to make His people 'the head and not the tail' - a metaphor for leadership, success, and blessing. It emphasizes that obedience to God's commands leads to being elevated above circumstances rather than being dragged down by them."
  ],
  'Deuteronomy 28': [
    "This chapter outlines the covenant blessings for obedience and consequences for disobedience. It shows God's desire to bless His people abundantly when they walk in His ways.",
    "The imagery of being 'the head and not the tail' represents divine favor, leadership, and prosperity that comes from following God's commandments faithfully.",
    "These verses demonstrate the principle of sowing and reaping - our choices have consequences, and God rewards faithfulness with blessing and provision."
  ],
  
  // Default explanations for other verses
  'default': [
    "This passage contains profound spiritual truths that speak to the human condition and our relationship with God. The wisdom found here has guided believers for generations.",
    "These words reveal important principles about faith, obedience, and God's character. They offer both comfort and challenge to those who study them carefully.",
    "This scripture demonstrates God's heart for His people and provides practical guidance for living according to His will."
  ]
};

const followUpResponses = [
  "That's an excellent question. The concept of spiritual rebirth has puzzled many throughout history. What Jesus is describing is a fundamental change in our relationship with God - moving from spiritual death to spiritual life.",
  "This touches on one of the core themes of John's Gospel. The tension between light and darkness represents the choice between accepting God's truth or rejecting it. Our response to Christ reveals the condition of our hearts.",
  "The role of faith is central here. Unlike physical birth which is passive, spiritual birth requires an active response of faith. It's both a gift from God and a choice we must make.",
  "This passage beautifully illustrates how God meets us in our questions and doubts. Nicodemus came seeking understanding, and Jesus patiently explained these profound truths to him.",
];

export function mockExplain(ref: string, text: string): string[] {
  // Try to find specific verse explanation first
  let possibleExplanations = verseExplanations[ref];
  
  // If no specific verse, try book + chapter
  if (!possibleExplanations) {
    const bookChapter = ref.split(':')[0]; // e.g., "John 3" from "John 3:16"
    possibleExplanations = verseExplanations[bookChapter];
  }
  
  // Fall back to default explanations
  if (!possibleExplanations) {
    possibleExplanations = verseExplanations['default'];
  }
  
  const explanation = possibleExplanations[Math.floor(Math.random() * possibleExplanations.length)];
  
  // Split into chunks for streaming effect
  const words = explanation.split(' ');
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += 3) {
    chunks.push(words.slice(i, i + 3).join(' ') + ' ');
  }
  return chunks;
}

export function mockAnswer(question: string, context: string): string {
  const responses = followUpResponses;
  return responses[Math.floor(Math.random() * responses.length)] + " " + 
         "This relates directly to the passage you've selected, showing how these timeless truths apply to our lives today.";
}

export function mockSummarize(thread: ChatThread): { title: string; body: string } {
  const assistantTurns = thread.turns.filter(turn => turn.role === 'assistant');
  const firstSentence = assistantTurns[0]?.content.split('.')[0] + '.';
  
  const bullets = [
    "• God's love is universal and sacrificial",
    "• Spiritual rebirth is necessary for entering God's kingdom", 
    "• Faith in Christ leads to eternal life",
    "• Divine understanding comes through the Holy Spirit"
  ];
  
  return {
    title: `Summary — ${thread.ref}`,
    body: firstSentence + "\n\n" + bullets.slice(0, 3).join('\n')
  };
}