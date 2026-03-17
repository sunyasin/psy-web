import { useState, KeyboardEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send } from 'lucide-react';
import { useChat } from '@/hooks/useChat';

export function InputArea() {
  const [message, setMessage] = useState('');
  const { sendMessage, currentSession, isSending } = useChat();

  const handleSend = async () => {
    if (!message.trim() || !currentSession || isSending) return;

    await sendMessage(message.trim());
    setMessage('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="mt-2 flex gap-2">
      <Textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Введите сообщение..."
        className="min-h-[60px] resize-none"
        disabled={!currentSession || isSending}
      />
      <Button
        onClick={handleSend}
        disabled={!message.trim() || !currentSession || isSending}
        size="icon"
      >
        <Send className="h-5 w-5" />
      </Button>
    </div>
  );
}
