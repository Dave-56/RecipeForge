import OpenAI from "openai";
import { ChatThread } from "../shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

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
    const prompt = `You are having a thoughtful conversation about how the Bible applies to life. A user is studying this passage and has a question or insight they want to explore.

Scripture Reference: ${context}
User's Question/Thought: ${question}

Respond as a conversation partner who:
- First acknowledges what they're asking or thinking about
- Engages genuinely with their perspective and curiosity  
- Uses the biblical passage as your foundation for exploring their question
- Draws connections between the scripture and their context/insight
- Is conversational and exploratory rather than just instructional
- Stays grounded in biblical truth while being open to thoughtful application
- Encourages further dialogue and exploration

Be thorough enough to properly address their question - don't artificially limit your response length. Think of this as a meaningful Bible study conversation, not a brief Q&A.

Please respond with just your conversational response, no additional formatting.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a thoughtful conversation partner helping someone explore how biblical wisdom applies to their life and questions. You engage genuinely with their thoughts while staying grounded in scripture."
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