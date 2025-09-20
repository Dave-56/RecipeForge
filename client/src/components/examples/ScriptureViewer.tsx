import ScriptureViewer from '../ScriptureViewer';
import { johnChapter3 } from '@/lib/fixtures';

export default function ScriptureViewerExample() {
  return (
    <div className="h-96 border rounded-lg overflow-hidden">
      <ScriptureViewer chapter={johnChapter3} />
    </div>
  );
}