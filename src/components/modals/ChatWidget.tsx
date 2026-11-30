import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useModals } from '../../context/ModalContext';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'rep' | 'user';
  text: string;
  time: string;
}

export const ChatWidget: React.FC = () => {
  const { chatWidgetOpen, toggleChatWidget } = useModals();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'rep',
      text: 'Hey there! 👋 I am Alex from Nexus Sales Engineering. Are you looking to migrate from another CRM or setting up your team for the first time?',
      time: 'Just now',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText.trim(),
      time: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Realistic smart instant sales response
    setTimeout(() => {
      setIsTyping(false);
      let reply = "Great question! Nexus CRM includes 1-click CSV/Excel import as well as automated sync with HubSpot, Salesforce, and Google Contacts. All your deals, contacts, and emails transfer over in under 15 minutes.";

      const lower = userMsg.text.toLowerCase();
      if (lower.includes('price') || lower.includes('cost') || lower.includes('plan')) {
        reply = "Our Starter plan begins at $22/user/mo and includes full pipeline tracking. Most fast-growing teams choose the Professional plan ($59/mo) because it includes the built-in phone dialer and automation sequences!";
      } else if (lower.includes('dialer') || lower.includes('call') || lower.includes('phone')) {
        reply = "Yes! The built-in VoIP dialer lets reps call directly from their browser with local presence numbers in 60+ countries. Every call is auto-recorded and summarized with AI.";
      } else if (lower.includes('demo') || lower.includes('talk') || lower.includes('trial')) {
        reply = "You can test everything risk-free for 14 days without a credit card. Or I can set you up with a 1-on-1 guided live demo with one of our lead solution architects!";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'rep',
          text: reply,
          time: 'Just now',
        },
      ]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Expanded Chat Drawer */}
      <AnimatePresence>
        {chatWidgetOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 450, damping: 30 }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[380px] max-w-[380px] bg-white rounded-2xl shadow-2xl border border-[#E2E8F0] overflow-hidden flex flex-col h-[460px]"
          >
          {/* Header */}
          <div className="bg-[#0A1F6B] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">
                  AS
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] border-2 border-[#0A1F6B] absolute bottom-0 right-0"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">Alex Sterling</h4>
                <p className="text-[11px] text-[#00B2FF] flex items-center gap-1">
                  Sales Engineering • Online
                </p>
              </div>
            </div>
            <button
              onClick={toggleChatWidget}
              className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#F8FAFC]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'rep' && (
                  <div className="w-6 h-6 rounded-full bg-[#0B5FFF] text-white flex items-center justify-center shrink-0 text-[10px] mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[78%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#0B5FFF] text-white rounded-br-none'
                      : 'bg-white text-[#0F172A] border border-[#E2E8F0] shadow-soft-sm rounded-bl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span
                    className={`text-[9px] block text-right mt-1 ${
                      msg.sender === 'user' ? 'text-white/70' : 'text-[#94A3B8]'
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-[#0A1F6B] text-white flex items-center justify-center shrink-0 text-[10px] mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-[#64748B] italic">
                <span className="w-2 h-2 rounded-full bg-[#0B5FFF] animate-bounce"></span>
                <span>Alex is typing...</span>
              </div>
            )}
          </div>

          {/* Footer Input */}
          <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#E2E8F0] flex gap-2">
            <input
              type="text"
              placeholder="Ask a question about Nexus CRM..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#0B5FFF] text-[#0F172A]"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="bg-[#0B5FFF] text-white p-2 rounded-xl hover:bg-[#0952DC] disabled:opacity-40 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        onClick={toggleChatWidget}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0B5FFF] text-white shadow-soft-xl hover:bg-[#0952DC] hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#0B5FFF]/30"
        aria-label="Open sales support chat"
      >
        <MessageSquare className="w-5 h-5 fill-white/20" />
        <span className="text-xs font-bold hidden sm:inline">Questions? Talk to Sales</span>
        <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] border-2 border-white animate-pulse" />
      </button>
    </div>
  );
};
