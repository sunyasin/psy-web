import { useChatStore } from '@/store/chatStore';
import { useGoalsStore } from '@/store/goalsStore';
import { chatService } from '@/services/chat.service';
import type { CreateSessionData } from '@/types';

export function useChat() {
  const {
    currentSession,
    messages,
    isLoading,
    isSending,
    error,
    createSession,
    endSession,
    fetchMessages,
    addMessage,
    clearChat,
    setCurrentSession,
    clearError,
  } = useChatStore();

  const { currentGoal } = useGoalsStore();

  const startChat = async (sessionType?: CreateSessionData['sessionType']) => {
    const session = await createSession({
      goalId: currentGoal?.id,
      sessionType,
    });
    return session;
  };

  const sendMessage = async (content: string) => {
    if (!currentSession) return;

    // Add user message immediately
    const tempId = Date.now();
    addMessage({
      id: tempId,
      userId: '',
      sessionId: currentSession.id,
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    });

    try {
      const response = await chatService.sendMessage({
        content,
        sessionId: currentSession.id,
        goalId: currentGoal?.id,
      });

      // Replace temp message with real one
      addMessage(response);
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  return {
    currentSession,
    messages,
    isLoading,
    isSending,
    error,
    startChat,
    endSession,
    fetchMessages,
    sendMessage,
    clearChat,
    setCurrentSession,
    clearError,
  };
}
