import OpenAI from "openai";
import { ChatThread, Note } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: import.meta.env.VITE_OPENAI_API_KEY });

/**
 * LLM-powered verse explanation function
 * Replaces mockExplain with real AI analysis
 */
export async function llmExplain(ref: string, text: string): Promise<string[]> {
  try {
    const prompt = `You are a biblical scholar and theologian. Please provide a thoughtful, insightful explanation of this scripture passage.

Reference: ${ref}
Text: ${text}

Please provide an explanation that:
- Explores the theological significance
- Considers historical and cultural context
- Offers practical application for modern readers
- Is approximately 2-3 sentences long
- Is respectful and reverent in tone

Please respond with just the explanation text, no additional formatting.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a knowledgeable biblical scholar who provides thoughtful, accurate, and reverent explanations of scripture."
        },
        {
          role: "user", 
          content: prompt
        }
      ],
    });

    const explanation = response.choices[0].message.content || "Unable to generate explanation.";
    
    // Split into chunks for streaming effect (similar to mock)
    const words = explanation.split(' ');
    const chunks: string[] = [];
    for (let i = 0; i < words.length; i += 3) {
      chunks.push(words.slice(i, i + 3).join(' ') + ' ');
    }
    return chunks;

  } catch (error) {
    console.error('Error in llmExplain:', error);
    // Fallback to a generic response if LLM fails
    return [
      "This passage contains profound spiritual truths that speak to the human condition and our relationship with God. ",
      "The wisdom found here has guided believers for generations and offers both comfort and challenge to those who study it carefully."
    ];
  }
}

/**
 * LLM-powered follow-up question answering
 * Replaces mockAnswer with real AI responses
 */
export async function llmAnswer(question: string, context: string): Promise<string> {
  try {
    const prompt = `You are a biblical scholar answering a question about scripture. 

Scripture Reference: ${context}
User Question: ${question}

Please provide a thoughtful, biblically grounded answer that:
- Directly addresses the question
- References relevant biblical concepts
- Is conversational but scholarly
- Is 2-3 sentences long
- Maintains a respectful, reverent tone

Please respond with just the answer, no additional formatting.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a knowledgeable biblical scholar who provides thoughtful, accurate answers to questions about scripture."
        },
        {
          role: "user",
          content: prompt
        }
      ],
    });

    return response.choices[0].message.content || "I apologize, but I'm unable to provide a response to that question at this time.";

  } catch (error) {
    console.error('Error in llmAnswer:', error);
    return "This relates directly to the passage you've selected, showing how these timeless truths apply to our lives today. The scriptures offer guidance that remains relevant across all generations.";
  }
}

/**
 * LLM-powered conversation summarization
 * Replaces mockSummarize with real AI summaries
 */
export async function llmSummarize(thread: ChatThread): Promise<{ title: string; body: string }> {
  try {
    // Extract conversation content
    const conversationText = thread.turns
      .map(turn => `${turn.role}: ${turn.content}`)
      .join('\n');

    const prompt = `Please summarize this Bible study conversation and create a note.

Scripture Reference: ${thread.ref}
Conversation:
${conversationText}

Please provide:
1. A concise title (max 50 characters) that captures the main topic
2. A summary with 3-4 bullet points highlighting key insights

Respond in JSON format:
{
  "title": "Summary title here",
  "body": "Brief intro sentence.\\n\\n• First key insight\\n• Second key insight\\n• Third key insight\\n• Fourth key insight (if applicable)"
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a biblical scholar who creates concise, insightful summaries of Bible study conversations."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    
    return {
      title: result.title || `Summary — ${thread.ref}`,
      body: result.body || "This conversation explored important biblical themes and their application to modern life."
    };

  } catch (error) {
    console.error('Error in llmSummarize:', error);
    // Fallback to simple summary
    const assistantTurns = thread.turns.filter(turn => turn.role === 'assistant');
    const firstSentence = assistantTurns[0]?.content.split('.')[0] + '.';
    
    return {
      title: `Summary — ${thread.ref}`,
      body: firstSentence + "\n\n• Key biblical insights were shared\n• Important questions were explored\n• Practical applications were discussed"
    };
  }
}

/**
 * Configuration to switch between mock and LLM modes
 * Set to true to use LLM, false to use mock
 */
export const USE_LLM = false; // Toggle this to switch modes

// Re-export functions based on configuration
export const aiExplain = USE_LLM ? llmExplain : async (ref: string, text: string) => {
  const { mockExplain } = await import('./mockAI');
  return mockExplain(ref, text);
};

export const aiAnswer = USE_LLM ? llmAnswer : async (question: string, context: string) => {
  const { mockAnswer } = await import('./mockAI');
  return mockAnswer(question, context);
};

export const aiSummarize = USE_LLM ? llmSummarize : async (thread: ChatThread) => {
  const { mockSummarize } = await import('./mockAI');
  return mockSummarize(thread);
};