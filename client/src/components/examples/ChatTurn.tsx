import ChatTurn from '../ChatTurn';

export default function ChatTurnExample() {
  const userTurn = {
    id: '1',
    role: 'user' as const,
    content: 'What does it mean to be born again?',
    createdAt: Date.now(),
  };

  const assistantTurn = {
    id: '2',
    role: 'assistant' as const,
    content: 'Being "born again" refers to a spiritual transformation that Jesus describes to Nicodemus. It represents the moment when someone accepts Christ and experiences a fundamental change in their relationship with God.',
    createdAt: Date.now(),
  };

  return (
    <div className="max-w-lg border rounded-lg">
      <ChatTurn turn={assistantTurn} />
      <ChatTurn turn={userTurn} />
      <ChatTurn turn={assistantTurn} isStreaming={true} />
    </div>
  );
}