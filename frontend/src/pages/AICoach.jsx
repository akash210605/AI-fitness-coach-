import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User as UserIcon, Activity } from 'lucide-react';
import axios from 'axios';
import useAuthStore from '../store/useAuthStore';

const AICoach = () => {
  const { user } = useAuthStore();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `Hi ${user?.name || 'there'}! I'm your AI Fitness Coach. How can I help you reach your goals today?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const fetchHistory = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/ai/history', {
        headers: { Authorization: `Bearer ${user?.token}` }
      });
      if (res.data && res.data.length > 0) {
        setMessages(res.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (user?.token) {
      fetchHistory();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await axios.post(
        'http://localhost:5000/api/ai/chat',
        { message: userMessage },
        { headers: { Authorization: `Bearer ${user?.token}` } }
      );
      
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I am having trouble connecting to my servers right now.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-[calc(100vh-8rem)] flex flex-col"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
          <Bot className="text-primary" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-text">AI Coach</h2>
          <p className="text-muted">Ask anything about diet, workouts, or your progress.</p>
        </div>
      </div>

      <div className="glass-card flex-1 flex flex-col relative overflow-hidden">
        {/* Background visual */}
        <div className="absolute top-[50%] left-[50%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none transform -translate-x-1/2 -translate-y-1/2"></div>
        
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-2 relative z-10 custom-scrollbar pb-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-1 ${msg.role === 'user' ? 'bg-primary ml-3' : 'bg-background border border-primary/30 mr-3'}`}>
                  {msg.role === 'user' ? <UserIcon size={16} className="text-white" /> : <Activity size={16} className="text-primary" />}
                </div>
                <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-primary text-white rounded-tr-sm' : 'bg-card/80 border border-white/5 text-text rounded-tl-sm'}`}>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex max-w-[80%] flex-row">
                <div className="w-8 h-8 rounded-full bg-background border border-primary/30 mr-3 flex-shrink-0 flex items-center justify-center mt-1">
                  <Activity size={16} className="text-primary" />
                </div>
                <div className="p-4 rounded-2xl bg-card/80 border border-white/5 rounded-tl-sm flex items-center space-x-2">
                  <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="mt-4 pt-4 border-t border-white/10 relative z-10">
          <form onSubmit={sendMessage} className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your diet or workout plan..."
              className="w-full bg-background border border-white/10 rounded-xl py-4 pl-4 pr-14 text-text placeholder-muted focus:outline-none focus:border-primary/50 transition-all shadow-inner"
              disabled={isLoading}
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-lg bg-primary hover:bg-blue-600 disabled:opacity-50 flex items-center justify-center text-white transition-all shadow-[0_0_10px_rgba(59,130,246,0.3)]"
            >
              <Send size={18} className={input.trim() ? "translate-x-[1px]" : ""} />
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default AICoach;
