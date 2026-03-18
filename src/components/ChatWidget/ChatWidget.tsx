import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { messageService } from '@/services/messageService';
import type { Message } from '@/types';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { setChatOpen } from '@/redux/slices/uiSlice';
import { useAppSelector } from '@/hooks/useAppSelector';
import styles from './ChatWidget.module.scss';

const ChatWidget: React.FC = () => {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isChatOpen);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && user) {
      messageService.getConversation(user.id).then(setMessages);
    }
  }, [isOpen, user]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !user) return;
    const msg = await messageService.send({
      senderId: user.id,
      senderName: user.name,
      receiverId: '1',
      message: input.trim(),
      createdAt: new Date().toISOString(),
    });
    setMessages((prev) => [...prev, msg]);
    setInput('');
    // Simulate support reply
    setTimeout(async () => {
      const reply = await messageService.send({
        senderId: '1',
        senderName: 'Support',
        receiverId: user.id,
        message: 'Thanks for reaching out! Our team will assist you shortly.',
        createdAt: new Date().toISOString(),
      });
      setMessages((prev) => [...prev, reply]);
    }, 1500);
  };

  return (
    <>
      <button
        className={styles.chat__fab}
        onClick={() => dispatch(setChatOpen(!isOpen))}
        aria-label="Open chat"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {isOpen && (
        <div className={styles.chat}>
          <div className={styles.chat__header}>
            <div className={styles.chat__avatar}>S</div>
            <div>
              <p className={styles.chat__name}>Support Team</p>
              <p className={styles.chat__status}>● Online</p>
            </div>
            <button className={styles.chat__close} onClick={() => dispatch(setChatOpen(false))}>✕</button>
          </div>
          <div className={styles.chat__messages}>
            {messages.length === 0 && (
              <p className={styles.chat__empty}>Start a conversation with our support team!</p>
            )}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`${styles.chat__msg} ${msg.senderId === user?.id ? styles['chat__msg--own'] : ''}`}
              >
                <p className={styles.chat__bubble}>{msg.message}</p>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <form className={styles.chat__input} onSubmit={handleSend}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
            />
            <button type="submit" disabled={!input.trim()}>➤</button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
