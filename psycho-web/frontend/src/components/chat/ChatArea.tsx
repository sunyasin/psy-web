import { MessageList } from './MessageList';
import { InputArea } from '@/components/input/InputArea';
import { CommandButtons } from '@/components/input/CommandButtons';

export function ChatArea() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-hidden">
        <MessageList />
      </div>
      <div className="border-t bg-background p-4">
        <CommandButtons />
        <InputArea />
      </div>
    </div>
  );
}
