'use client';

import { useChat } from 'ai/react';
import { ChatInterface } from './components/chat-interface';

export default function AIPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } =
    useChat({
      api: '/api/ai/chat',
    });

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <ChatInterface
        messages={messages}
        input={input}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </div>
  );
}
