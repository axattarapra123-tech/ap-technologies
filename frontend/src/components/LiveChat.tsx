'use client';

import { useState, useEffect, useRef } from 'react';
import { api } from '@/lib/api';

interface Message {
  sender: 'user' | 'agent';
  text: string;
  time: string;
}

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'agent', text: 'Hi! Welcome to AP Technologies. How can we help you today?', time: 'Just now' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Ask Name, 2: Ask Email, 3: Chatting
  const [userData, setUserData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = { sender: 'user', text: inputVal, time: timeString };
    
    setMessages(prev => [...prev, userMsg]);
    const currentInput = inputVal;
    setInputVal('');

    if (step === 1) {
      setUserData(prev => ({ ...prev, name: currentInput }));
      setMessages(prev => [...prev, {
        sender: 'agent',
        text: `Nice to meet you, ${currentInput}! What is your email address so we can stay in touch?`,
        time: timeString
      }]);
      setStep(2);
    } else if (step === 2) {
      setUserData(prev => ({ ...prev, email: currentInput }));
      setMessages(prev => [...prev, {
        sender: 'agent',
        text: `Thanks! What project features or development services are you looking for?`,
        time: timeString
      }]);
      setStep(3);
    } else {
      // Step 3: Message is sent to database as a contact lead
      setLoading(true);
      try {
        await api.post('/public/contact', {
          name: userData.name || 'Anonymous User',
          email: userData.email || 'anonymous@livechat.com',
          message: `[Live Chat Log] ${currentInput}`,
          service: 'Live Chat Support',
          budget: 'Not Specified'
        });
        
        setTimeout(() => {
          setMessages(prev => [...prev, {
            sender: 'agent',
            text: 'Thank you! Your message has been saved in our system. A project architect will contact you shortly via email.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setMessages(prev => [...prev, {
          sender: 'agent',
          text: 'Message received. We will look into it. Thank you!',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        setLoading(false);
      }
    }
  };

  return (
    <div className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-[99]">
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-[#0052ff] to-[#00f0ff] text-white p-3.5 rounded-full shadow-[0_0_20px_rgba(0,82,255,0.4)] transition-all duration-300 hover:scale-110 hover:-translate-y-1 active:scale-95 flex items-center justify-center cursor-pointer"
          aria-label="Open Live Chat"
        >
          {/* Chat Icon SVG */}
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="glass w-[calc(100vw-2rem)] max-w-[330px] h-[420px] max-h-[75dvh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-white/10 animate-in fade-in-50 zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0052ff]/80 to-[#00f0ff]/80 p-4 flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
              <div>
                <h4 className="text-xs font-bold tracking-wider font-display uppercase text-white">AP Assistant</h4>
                <p className="text-[9px] text-white/70">Online • Typically replies instantly</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-black/40 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] p-2.5 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-[#0052ff] text-white rounded-br-none'
                      : 'bg-white/5 text-white/95 border border-white/5 rounded-bl-none'
                  }`}
                >
                  <p>{m.text}</p>
                </div>
                <span className="text-[8px] text-white/40 mt-1 px-1">{m.time}</span>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-1.5 text-white/50 text-[10px] mt-1 pl-1">
                <span className="animate-bounce">●</span>
                <span className="animate-bounce [animation-delay:0.2s]">●</span>
                <span className="animate-bounce [animation-delay:0.4s]">●</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form Input */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-white/5 bg-black/20 flex gap-2">
            <input
              type={step === 2 ? 'email' : 'text'}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={
                step === 1
                  ? 'Enter your name...'
                  : step === 2
                  ? 'Enter your email...'
                  : 'Type a message...'
              }
              className="flex-1 bg-white/5 rounded-xl border border-white/5 px-3 py-2 text-white placeholder-white/30 focus:outline-none focus:border-[#00f0ff]/50 text-xs transition-colors"
              required
            />
            <button
              type="submit"
              className="bg-[#0052ff] hover:bg-[#0047dd] text-white px-3.5 py-1.5 rounded-xl flex items-center justify-center cursor-pointer transition-colors"
            >
              <svg className="w-4 h-4 fill-current transform rotate-90" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
