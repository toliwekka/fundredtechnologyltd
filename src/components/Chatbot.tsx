import React, { useState, useEffect, useRef } from 'react';
import { 
  Brain, 
  X, 
  ArrowRight, 
  MessageCircle, 
  Send, 
  Bot, 
  User,
  Sparkles,
  Zap,
  Shield,
  Clock,
  CheckCircle,
  Code,
  Award,
  Rocket
} from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'quick-reply' | 'card';
}

interface ChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      text: "👋 Hello! I'm FundBot, your AI-powered assistant from FundRed Technology. I'm here to help you discover how we can transform your business with cutting-edge solutions. What would you like to know?", 
      sender: 'bot', 
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickReplies = [
    { text: "Tell me about your services", icon: Code },
    { text: "How secure are your solutions?", icon: Shield },
    { text: "I want to start a project", icon: Rocket },
    { text: "Show me case studies", icon: Award }
  ];

  const botResponses = {
    services: "🚀 We offer technology solutions for Ugandan businesses:\n\n• Web & Mobile Development\n• Digital Marketing\n• Solar Energy Systems\n• IoT Solutions\n• Business Automation\n\nWhich service interests you most?",
    security: "🔒 We prioritize security in all our solutions:\n\n• Secure coding practices\n• Data encryption\n• Regular backups\n• Compliance standards\n• Ongoing monitoring\n\nYour business data is safe with us.",
    project: "✨ Great! Let's discuss your project. Our process:\n\n1. Free Consultation\n2. Project Planning\n3. Development & Testing\n4. Launch & Training\n\nWould you like to schedule a meeting at our Ntinda office?",
    cases: "🏆 We've helped local businesses grow:\n\n• 150% online sales increase for retail client\n• 80% cost reduction with solar installation\n• 35% efficiency gain with IoT systems\n• 25+ successful projects completed\n\nWant to see specific case studies?",
    default: "That's a great question! Our team of experts can provide detailed information about that. Would you like me to connect you with a specialist via WhatsApp for a personalized consultation?"
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setShowQuickReplies(false);

    // Simulate AI processing time
    setTimeout(() => {
      let response = botResponses.default;
      
      if (messageText.toLowerCase().includes('service') || messageText.toLowerCase().includes('development')) {
        response = botResponses.services;
      } else if (messageText.toLowerCase().includes('security') || messageText.toLowerCase().includes('secure')) {
        response = botResponses.security;
      } else if (messageText.toLowerCase().includes('project') || messageText.toLowerCase().includes('start')) {
        response = botResponses.project;
      } else if (messageText.toLowerCase().includes('case') || messageText.toLowerCase().includes('study')) {
        response = botResponses.cases;
      }

      const botMessage: Message = {
        id: Date.now() + 1,
        text: response,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleWhatsAppRedirect = () => {
    window.open('https://wa.me/256700123456?text=Hello%20FundRed%20Technology!%20I%27m%20interested%20in%20your%20services.%20I%20was%20chatting%20with%20FundBot%20and%20would%20like%20to%20continue%20our%20conversation.', '_blank');
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] h-[600px] glass-morphism-modal border border-white/30 rounded-3xl shadow-2xl z-40 overflow-hidden animate-slide-up">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-orange-500/90 via-red-500/90 to-pink-500/90 backdrop-blur-xl p-6 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 via-red-400/20 to-pink-400/20 animate-pulse"></div>
        
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center border border-white/30">
                <Brain size={24} className="text-white animate-pulse" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            <div>
              <h3 className="font-bold text-lg">FundBot AI</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm opacity-90">Online • Instant responses</span>
              </div>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="p-2 hover:bg-white/20 rounded-xl transition-all duration-300 hover:scale-110"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-2 right-20 w-8 h-8 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute bottom-2 left-20 w-6 h-6 bg-white/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 p-6 h-96 overflow-y-auto space-y-4 bg-gradient-to-b from-gray-50/30 to-white/50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
          >
            <div className={`flex items-start gap-3 max-w-xs ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.sender === 'user' 
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600' 
                  : 'bg-gradient-to-br from-orange-500 to-red-500'
              }`}>
                {message.sender === 'user' ? (
                  <User size={16} className="text-white" />
                ) : (
                  <Bot size={16} className="text-white" />
                )}
              </div>
              
              {/* Message Bubble */}
              <div
                className={`px-4 py-3 rounded-2xl shadow-lg backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white border-blue-400/30'
                    : 'glass-morphism text-gray-800 border-white/30 hover:bg-white/60'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                <p className={`text-xs mt-2 ${
                  message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start animate-slide-up">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div className="glass-morphism px-4 py-3 rounded-2xl border border-white/30 shadow-glass">
                <div className="flex items-center gap-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-xs text-gray-500 ml-2">FundBot is thinking...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Quick Replies */}
        {showQuickReplies && !isTyping && (
          <div className="space-y-2 animate-fade-in">
            <p className="text-xs text-gray-500 text-center">Quick questions:</p>
            <div className="grid grid-cols-1 gap-2">
              {quickReplies.map((reply, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickReply(reply.text)}
                  className="group flex items-center gap-3 p-3 glass-morphism border border-white/30 rounded-xl hover:bg-white/60 hover:border-orange-200/50 transition-all duration-300 hover:scale-105 text-left shadow-sm hover:shadow-md"
                >
                  <div className="bg-gradient-to-br from-orange-500 to-red-500 w-8 h-8 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <reply.icon size={16} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-orange-600 transition-colors duration-300">
                    {reply.text}
                  </span>
                  <ArrowRight size={14} className="text-gray-400 group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-300 ml-auto" />
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-gray-200/30 glass-morphism">
        {/* Features Bar */}
        <div className="flex items-center justify-center gap-4 mb-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Zap size={12} className="text-orange-500" />
            <span>Instant AI</span>
          </div>
          <div className="flex items-center gap-1">
            <Shield size={12} className="text-blue-500" />
            <span>Secure</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={12} className="text-purple-500" />
            <span>24/7 Available</span>
          </div>
        </div>
        
        {/* Input Field */}
        <div className="flex gap-3 mb-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
              placeholder="Ask me anything about FundRed..."
              className="w-full px-4 py-3 glass-morphism border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 pr-12"
              disabled={isTyping}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <Sparkles size={16} className="text-gray-400" />
            </div>
          </div>
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputValue.trim() || isTyping}
            className="px-4 py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          >
            <Send size={16} />
          </button>
        </div>
        
        {/* WhatsApp Integration */}
        <div className="space-y-3">
          <button
            onClick={handleWhatsAppRedirect}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl group"
          >
            <MessageCircle size={18} className="group-hover:scale-110 transition-transform duration-300" />
            <span className="font-semibold">Continue on WhatsApp</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          
          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <CheckCircle size={12} className="text-green-500" />
              <span>Encrypted</span>
            </div>
            <div className="flex items-center gap-1">
              <Shield size={12} className="text-blue-500" />
              <span>Private</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap size={12} className="text-purple-500" />
              <span>Instant</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-orange-400/50 rounded-full animate-float pointer-events-none"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  );
};

export default Chatbot;