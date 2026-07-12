"use client";
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Send, X, Sprout, Sparkles } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState<ChatMessage[]>([
    { role: 'model', text: 'Xin chào anh/chị! 🌱 Tôi là Trợ lý AI của GreenSeed. Tôi có thể hỗ trợ gì cho bạn về thiệp gieo hạt, giấy bã mía hay cách ươm mầm cây hôm nay?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMsg = message;
    setMessage('');
    const newHistory: ChatMessage[] = [...history, { role: 'user', text: userMsg }];
    setHistory(newHistory);
    setIsTyping(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMsg,
          history: history
        })
      });

      const data = await res.json();
      if (res.ok) {
        setHistory([...newHistory, { role: 'model' as const, text: data.reply }]);
      } else {
        setHistory([...newHistory, { role: 'model' as const, text: 'Hệ thống đang gặp sự cố kết nối. Vui lòng thử lại sau!' }]);
      }
    } catch (err) {
      console.error(err);
      setHistory([...newHistory, { role: 'model' as const, text: 'Lỗi mạng, vui lòng kiểm tra kết nối.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 select-none font-sans">
      <AnimatePresence>
        {/* Chat Window Panel */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 50, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 50, x: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="w-[340px] sm:w-[360px] h-[480px] bg-white/90 backdrop-blur-md border border-warm-border/80 rounded-[28px] shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-brand-green p-4 flex items-center justify-between text-white shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                  <Sprout className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-black tracking-wide">GreenSeed AI Assistant</h4>
                  <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Online</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-full transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 bg-[#FAF7F0]/30">
              {history.map((msg, index) => {
                const isAI = msg.role === 'model';
                return (
                  <div
                    key={index}
                    className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[80%] p-3.5 rounded-[20px] text-xs text-left shadow-sm leading-relaxed ${isAI
                          ? 'bg-white text-dark-charcoal border border-warm-border rounded-tl-sm font-semibold'
                          : 'bg-brand-green text-white rounded-tr-sm font-bold'
                        }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-warm-border p-3.5 rounded-[20px] rounded-tl-sm flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-brand-green rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-brand-green rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-brand-green rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-warm-border/50 flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hỏi về gieo hạt, bã mía, ship hàng..."
                className="flex-1 px-4 py-2.5 bg-[#FAF7F0]/30 border border-warm-border rounded-2xl text-xs focus:outline-none focus:border-brand-green font-semibold"
              />
              <button
                type="submit"
                disabled={!message.trim()}
                className="p-2.5 bg-brand-green hover:bg-hover-green disabled:opacity-40 rounded-2xl text-white transition-all shadow-md cursor-pointer flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4 fill-white/10" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Bubble Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-brand-green hover:bg-hover-green text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl cursor-pointer relative border border-white/20 transition-colors"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-sky-500 rounded-full flex items-center justify-center border border-white">
          <Sparkles className="w-2 h-2 text-white animate-spin" />
        </span>
      </motion.button>
    </div>
  );
};
