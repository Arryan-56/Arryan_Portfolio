'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { MessageSquare, X, Send, Bot, AlertCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './Chatbot.module.css';
import ReactMarkdown from 'react-markdown';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [localInput, setLocalInput] = useState('');
  
  const initialMessages = [
    {
      id: 'welcome-message',
      role: 'assistant',
      content: "Hi there! I'm Arryan's portfolio assistant. Feel free to ask me anything about his background, skills, or projects!"
    }
  ];
  
  const [messages, setMessages] = useState<{id: string, role: string, content: string}[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!localInput.trim() || isLoading) return;

    const userMsg = { id: Date.now().toString(), role: 'user', content: localInput };
    setMessages(prev => [...prev, userMsg]);
    setLocalInput('');
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })) })
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || 'Failed to connect. Make sure your API key is configured.');
      }

      const assistantMsgId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { id: assistantMsgId, role: 'assistant', content: '' }]);

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        let text = '';
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          text += decoder.decode(value, { stream: true });
          
          setMessages(prev => {
            const newMsgs = [...prev];
            newMsgs[newMsgs.length - 1].content = text;
            return newMsgs;
          });
        }
      }
    } catch (err: any) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.chatbotContainer}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className={styles.chatWindow}
          >
            <div className={styles.header}>
              <div className={styles.headerTitle}>
                <Bot size={20} />
                <span>AI Assistant</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className={styles.closeButton}
                aria-label="Close chat"
              >
                <X size={20} />
              </button>
            </div>

            <div className={styles.messagesArea}>
              {messages.map((m) => (
                <div 
                  key={m.id} 
                  className={`${styles.message} ${
                    m.role === 'user' ? styles.userMessage : styles.botMessage
                  }`}
                >
                  {m.role === 'user' ? (
                    <p>{m.content}</p>
                  ) : (
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className={`${styles.message} ${styles.botMessage}`}>
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    Typing...
                  </motion.div>
                </div>
              )}
              {error && (
                <div className={`${styles.message} ${styles.botMessage}`} style={{ backgroundColor: '#fee2e2', color: '#991b1b', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <AlertCircle size={16} />
                    <strong>Error</strong>
                  </div>
                  <p style={{ fontSize: '0.85rem' }}>
                    {error.message || 'Failed to connect.'}
                  </p>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={onSubmit} className={styles.inputArea}>
              <div className={styles.form}>
                <input
                  className={styles.input}
                  value={localInput}
                  onChange={(e) => setLocalInput(e.target.value)}
                  placeholder="Ask me anything..."
                  disabled={isLoading}
                />
                <button 
                  type="submit" 
                  className={styles.sendButton}
                  disabled={isLoading || !localInput.trim()}
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className={styles.fab}
            aria-label="Open chat"
          >
            <MessageSquare size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
