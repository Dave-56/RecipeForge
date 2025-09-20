import StudyPanel from '../StudyPanel';
import { useAppStore } from '@/lib/store';
import { useEffect } from 'react';

export default function StudyPanelExample() {
  const { setSelection, addThread } = useAppStore();

  useEffect(() => {
    // Set up mock selection and thread for demo
    const mockSelection = {
      book: 'John',
      chapter: 3,
      start: 16,
      end: 16,
    };
    
    const mockThread = {
      id: 'demo-thread',
      ref: 'John 3:16',
      selectedVerses: mockSelection,
      turns: [
        {
          id: 'system-1',
          role: 'system' as const,
          content: 'Selected text: For God so loved the world...',
          createdAt: Date.now(),
        },
        {
          id: 'assistant-1',
          role: 'assistant' as const,
          content: 'This is perhaps the most famous verse in the Bible, encapsulating the entire gospel message. It reveals God\'s universal love, sacrificial giving, and the path to eternal life through faith in Christ.',
          createdAt: Date.now(),
        },
      ],
    };
    
    setSelection(mockSelection);
    addThread(mockThread);
  }, [setSelection, addThread]);

  return (
    <div className="h-96 w-96">
      <StudyPanel 
        isOpen={true} 
        onClose={() => console.log('Panel closed')} 
      />
    </div>
  );
}