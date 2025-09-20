import { useState } from "react";
import TopBar from "@/components/TopBar";
import ScriptureViewer from "@/components/ScriptureViewer";
import StudyPanel from "@/components/StudyPanel";
import { useAppStore } from "@/lib/store";
import { johnChapter3 } from "@/lib/fixtures";
import { cn } from "@/lib/utils";

export default function Home() {
  const { studyPanelOpen, setStudyPanelOpen } = useAppStore();
  const [showNotes, setShowNotes] = useState(false);

  const handleNotesClick = () => {
    window.location.href = '/notes';
  };

  const handleCloseStudy = () => {
    setStudyPanelOpen(false);
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <TopBar onNotesClick={handleNotesClick} />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Scripture Viewer */}
        <div className={cn(
          "transition-all duration-300",
          studyPanelOpen ? "w-1/2" : "w-full"
        )}>
          <ScriptureViewer chapter={johnChapter3} />
        </div>
        
        {/* Study Panel */}
        {studyPanelOpen && (
          <div className="w-1/2 border-l">
            <StudyPanel 
              isOpen={studyPanelOpen} 
              onClose={handleCloseStudy}
            />
          </div>
        )}
      </div>
    </div>
  );
}