import { ChatThread, Note } from "@shared/schema";

// Mock AI responses for different verses and questions
const explanations = [
  "This passage reveals God's heart for humanity through the conversation between Jesus and Nicodemus. The concept of being 'born again' speaks to a spiritual transformation that goes beyond physical birth. Jesus emphasizes that entering God's kingdom requires a spiritual rebirth through the Holy Spirit.",
  "In this dialogue, Jesus uses the metaphor of birth to explain salvation. Just as physical birth brings us into the physical world, spiritual birth through faith in Christ brings us into God's kingdom. This is not something we can accomplish through our own efforts.",
  "The famous verse 'For God so loved the world' encapsulates the entire gospel message. God's love is universal, sacrificial, and redemptive. Through Christ's sacrifice, eternal life is offered freely to all who believe.",
  "Jesus distinguishes between earthly wisdom and heavenly truth. While Nicodemus, a learned teacher, struggles to understand spiritual concepts, Jesus reveals that divine understanding comes through faith and the work of the Holy Spirit.",
];

const followUpResponses = [
  "That's an excellent question. The concept of spiritual rebirth has puzzled many throughout history. What Jesus is describing is a fundamental change in our relationship with God - moving from spiritual death to spiritual life.",
  "This touches on one of the core themes of John's Gospel. The tension between light and darkness represents the choice between accepting God's truth or rejecting it. Our response to Christ reveals the condition of our hearts.",
  "The role of faith is central here. Unlike physical birth which is passive, spiritual birth requires an active response of faith. It's both a gift from God and a choice we must make.",
  "This passage beautifully illustrates how God meets us in our questions and doubts. Nicodemus came seeking understanding, and Jesus patiently explained these profound truths to him.",
];

export function mockExplain(ref: string, text: string): string[] {
  const explanation = explanations[Math.floor(Math.random() * explanations.length)];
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