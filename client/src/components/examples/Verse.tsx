import Verse from '../Verse';

export default function VerseExample() {
  const sampleVerse = {
    n: 16,
    text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."
  };

  return (
    <div className="p-4 max-w-2xl">
      <Verse 
        verse={sampleVerse} 
        isSelected={true}
        onMouseDown={(verseNum: number) => console.log(`Mouse down on verse ${verseNum}`)}
        onMouseEnter={(verseNum: number) => console.log(`Mouse enter verse ${verseNum}`)}
        onMouseUp={(verseNum: number) => console.log(`Mouse up on verse ${verseNum}`)}
        onClick={(verseNum: number) => console.log(`Clicked verse ${verseNum}`)}
      />
    </div>
  );
}