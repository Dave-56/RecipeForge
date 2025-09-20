import TopBar from '../TopBar';

export default function TopBarExample() {
  return <TopBar onNotesClick={() => console.log('Notes clicked')} />;
}