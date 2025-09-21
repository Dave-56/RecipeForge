import { Chapter, Verse } from "@shared/schema";

const BIBLE_API_BASE = "https://bible-api.com";

interface BibleApiVerse {
  book_id: string;
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

interface BibleApiResponse {
  reference: string;
  verses: BibleApiVerse[];
  text: string;
  translation_id: string;
  translation_name: string;
  translation_note: string;
}

// Map of book names to API-compatible names
const BOOK_NAME_MAP: Record<string, string> = {
  "Genesis": "genesis",
  "Exodus": "exodus", 
  "Leviticus": "leviticus",
  "Numbers": "numbers",
  "Deuteronomy": "deuteronomy",
  "Joshua": "joshua",
  "Judges": "judges",
  "Ruth": "ruth",
  "1 Samuel": "1samuel",
  "2 Samuel": "2samuel", 
  "1 Kings": "1kings",
  "2 Kings": "2kings",
  "1 Chronicles": "1chronicles",
  "2 Chronicles": "2chronicles",
  "Ezra": "ezra",
  "Nehemiah": "nehemiah",
  "Esther": "esther",
  "Job": "job",
  "Psalms": "psalms",
  "Proverbs": "proverbs",
  "Ecclesiastes": "ecclesiastes",
  "Song of Solomon": "songofsolomon",
  "Isaiah": "isaiah",
  "Jeremiah": "jeremiah",
  "Lamentations": "lamentations",
  "Ezekiel": "ezekiel",
  "Daniel": "daniel",
  "Hosea": "hosea",
  "Joel": "joel",
  "Amos": "amos",
  "Obadiah": "obadiah",
  "Jonah": "jonah",
  "Micah": "micah",
  "Nahum": "nahum",
  "Habakkuk": "habakkuk",
  "Zephaniah": "zephaniah",
  "Haggai": "haggai",
  "Zechariah": "zechariah",
  "Malachi": "malachi",
  "Matthew": "matthew",
  "Mark": "mark",
  "Luke": "luke",
  "John": "john",
  "Acts": "acts",
  "Romans": "romans",
  "1 Corinthians": "1corinthians",
  "2 Corinthians": "2corinthians",
  "Galatians": "galatians",
  "Ephesians": "ephesians",
  "Philippians": "philippians",
  "Colossians": "colossians",
  "1 Thessalonians": "1thessalonians",
  "2 Thessalonians": "2thessalonians",
  "1 Timothy": "1timothy",
  "2 Timothy": "2timothy",
  "Titus": "titus",
  "Philemon": "philemon",
  "Hebrews": "hebrews",
  "James": "james",
  "1 Peter": "1peter",
  "2 Peter": "2peter",
  "1 John": "1john",
  "2 John": "2john",
  "3 John": "3john",
  "Jude": "jude",
  "Revelation": "revelation"
};

export class BibleService {
  private cache: Map<string, Chapter> = new Map();

  private getCacheKey(book: string, chapter: number): string {
    return `${book.toLowerCase()}-${chapter}`;
  }

  private getApiBookName(book: string): string {
    return BOOK_NAME_MAP[book] || book.toLowerCase();
  }

  async fetchChapter(book: string, chapter: number, signal?: AbortSignal): Promise<Chapter> {
    // Input validation
    if (!book || chapter < 1) {
      throw new Error('Invalid book or chapter number');
    }

    const cacheKey = this.getCacheKey(book, chapter);
    
    // Check cache first
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    // Retry logic
    const maxAttempts = 2;
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const apiBookName = this.getApiBookName(book);
        // Fix URL construction with proper spacing and encoding
        const passage = `${apiBookName} ${chapter}`;
        const url = `${BIBLE_API_BASE}/${encodeURIComponent(passage)}?translation=kjv`;
        
        const response = await fetch(url, { signal });
        
        if (!response.ok) {
          // Don't retry for 4xx errors
          if (response.status >= 400 && response.status < 500) {
            throw new Error(`Chapter not found: ${book} ${chapter}`);
          }
          throw new Error(`Failed to fetch ${book} ${chapter}: ${response.statusText}`);
        }

        const data: BibleApiResponse = await response.json();
        
        // Transform API response to our Chapter format
        const verses: Verse[] = data.verses.map(verse => ({
          n: verse.verse,
          text: verse.text.trim()
        }));

        const chapterData: Chapter = {
          book,
          chapter,
          verses
        };

        // Cache the result (with basic bounds - keep last 50 chapters)
        if (this.cache.size >= 50) {
          const firstKey = this.cache.keys().next().value;
          if (firstKey) {
            this.cache.delete(firstKey);
          }
        }
        this.cache.set(cacheKey, chapterData);
        
        return chapterData;
      } catch (error) {
        lastError = error as Error;
        
        // Don't retry on abort or 4xx errors
        if (error instanceof Error && 
            (error.name === 'AbortError' || error.message.includes('Chapter not found'))) {
          throw error;
        }

        // Exponential backoff for retries
        if (attempt < maxAttempts) {
          const delay = Math.min(1000 * Math.pow(2, attempt - 1), 3000);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }

    console.error(`Error fetching ${book} ${chapter} after ${maxAttempts} attempts:`, lastError);
    throw lastError || new Error(`Failed to fetch ${book} ${chapter}`);
  }

  async fetchVerses(book: string, chapter: number, startVerse: number, endVerse?: number): Promise<Verse[]> {
    const chapterData = await this.fetchChapter(book, chapter);
    const end = endVerse || startVerse;
    
    return chapterData.verses.filter(verse => 
      verse.n >= startVerse && verse.n <= end
    );
  }

  // Clear cache if needed
  clearCache(): void {
    this.cache.clear();
  }
}

// Export a singleton instance
export const bibleService = new BibleService();