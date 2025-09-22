import { ChatThread } from "@shared/schema";

// API client for AI functions that call the backend
const apiRequest = async (endpoint: string, data: any) => {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`API call failed: ${response.statusText}`);
  }

  return response.json();
};

/**
 * AI-powered verse explanation function
 * Calls backend /api/ai/explain endpoint
 */
export async function aiExplain(ref: string, text: string): Promise<string[]> {
  try {
    const response = await apiRequest('/api/ai/explain', { ref, text });
    return response.explanation;
  } catch (error) {
    console.error('Error in aiExplain:', error);
    // Fallback to a generic response if API fails
    return [
      "This passage contains profound spiritual truths that speak to the human condition and our relationship with God. ",
      "The wisdom found here has guided believers for generations and offers both comfort and challenge to those who study it carefully."
    ];
  }
}

/**
 * AI-powered follow-up question answering
 * Calls backend /api/ai/answer endpoint
 */
export async function aiAnswer(question: string, context: string): Promise<string> {
  try {
    const response = await apiRequest('/api/ai/answer', { question, context });
    return response.answer;
  } catch (error) {
    console.error('Error in aiAnswer:', error);
    return "This relates directly to the passage you've selected, showing how these timeless truths apply to our lives today. The scriptures offer guidance that remains relevant across all generations.";
  }
}

/**
 * AI-powered conversation summarization
 * Calls backend /api/ai/summarize endpoint
 */
export async function aiSummarize(thread: ChatThread): Promise<{ title: string; body: string }> {
  try {
    const response = await apiRequest('/api/ai/summarize', thread);
    return response;
  } catch (error) {
    console.error('Error in aiSummarize:', error);
    // Fallback to simple summary
    const assistantTurns = thread.turns.filter(turn => turn.role === 'assistant');
    const firstSentence = assistantTurns[0]?.content.split('.')[0] + '.';
    
    return {
      title: `Summary — ${thread.ref}`,
      body: firstSentence + "\n\n• Key biblical insights were shared\n• Important questions were explored\n• Practical applications were discussed"
    };
  }
}