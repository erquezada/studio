"use server";

import { suggestContent } from "@/ai/flows/ai-suggested-content";
import { allContent } from "@/lib/data";
import type { ContentItem } from "@/lib/types";
import { unstable_noStore as noStore } from 'next/cache';


export async function getAiSuggestions(
  currentContentId: string
): Promise<{ suggestions: ContentItem[]; reasoning: string }> {
  noStore();
  // Mock history for demonstration purposes
  const viewingHistory = ["the-adventures-of-tom-sawyer", "maple-leaf-rag"];
  const searchHistory = ["civil war", "scott joplin", "chaplin"];

  try {
    const aiResult = await suggestContent({
      currentContentId,
      viewingHistory,
      searchHistory,
    });

    if (!aiResult || !aiResult.suggestions) {
      return { suggestions: [], reasoning: 'No suggestions available.' };
    }

    const suggestedItems = allContent.filter((item) =>
      aiResult.suggestions.includes(item.id)
    );
    
    // Ensure we don't suggest the current item
    const finalSuggestions = suggestedItems.filter(item => item.id !== currentContentId);

    return {
      suggestions: finalSuggestions,
      reasoning: aiResult.reasoning,
    };
  } catch (error) {
    console.error("Error fetching AI suggestions:", error);
    return { suggestions: [], reasoning: 'Could not fetch suggestions at this time.' };
  }
}
