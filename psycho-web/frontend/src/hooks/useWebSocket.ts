import { useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { useChatStore } from '@/store/chatStore';
import { useAuthStore } from '@/store/authStore';
import { WS_URL } from '@/utils/constants';

export function useWebSocket() {
  const socketRef = useRef<Socket | null>(null);
  const { token } = useAuthStore();
  const { addMessage, currentSession } = useChatStore();

  useEffect(() => {
    if (!token) return;

    socketRef.current = io(WS_URL || window.location.origin, {
      auth: { token },
      transports: ['websocket'],
    });

    const socket = socketRef.current;

    socket.on('connect', () => {
      console.log('WebSocket connected');
    });

    socket.on('message', (message) => {
      addMessage(message);
    });

    socket.on('typing', (data) => {
      console.log('User typing:', data);
    });

    socket.on('error', (error) => {
      console.error('WebSocket error:', error);
    });

    return () => {
      socket.disconnect();
    };
  }, [token, addMessage]);

  const sendMessage = useCallback(
    (content: string) => {
      if (!socketRef.current || !currentSession) return;

      socketRef.current.emit('send_message', {
        content,
        sessionId: currentSession.id,
      });
    },
    [currentSession]
  );

  const sendTyping = useCallback(
    (isTyping: boolean) => {
      if (!socketRef.current) return;

      socketRef.current.emit('typing', { isTyping });
    },
    []
  );

  return {
    socket: socketRef.current,
    sendMessage,
    sendTyping,
  };
}
