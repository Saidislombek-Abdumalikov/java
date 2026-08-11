import React from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  HelpCircle, 
  Bot, 
  User, 
  Lightbulb,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui';
import { useWorkspaceStore } from '@/stores/useWorkspaceStore';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const MockAISidebar: React.FC = () => {
  const { isAiSidebarOpen, toggleAiSidebar, executionResult } = useWorkspaceStore();
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: "👋 Hi Alex! I'm your Java Socratic Tutor. I'm here to help you debug errors and understand concepts without giving away immediate solution codes. What are you working on?",
      timestamp: '12:00 PM',
    },
  ]);
  const [input, setInput] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);

  if (!isAiSidebarOpen) return null;

  const handleSendMessage = (customPrompt?: string) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInput('');
    setIsTyping(true);

    // Simulate Socratic AI Tutor response
    setTimeout(() => {
      let aiText = "Let's analyze your Java code together! Look closely at variable declarations in `Main.java`. What type is required for storing a person's name?";

      if (textToSend.toLowerCase().includes('error') || executionResult?.status === 'COMPILATION_ERROR') {
        aiText = "I see a Java compiler error! In Java, every statement must end with a specific punctuation mark. Can you inspect line 7 of your code and check if a semicolon `;` is missing?";
      } else if (textToSend.toLowerCase().includes('hint') || textToSend.toLowerCase().includes('help')) {
        aiText = "Here's a guiding question: How do we declare integer primitives vs text Strings in Java? Remember: `String` uses double quotes `\"Alex\"`, while `int` uses raw digits `22`.";
      }

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col animate-slide-left">
      {/* Header */}
      <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-1.5">
              Socratic AI Tutor
              <span className="text-[10px] bg-indigo-950 text-indigo-300 border border-indigo-800 px-1.5 py-0.2 rounded font-mono">Mock Engine</span>
            </h3>
            <p className="text-[11px] text-slate-400">Guiding hints & concept explanations</p>
          </div>
        </div>
        <button
          onClick={() => toggleAiSidebar(false)}
          className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Quick Action Suggestions */}
      <div className="p-3 bg-slate-950/60 border-b border-slate-800 flex gap-2 overflow-x-auto">
        <button
          onClick={() => handleSendMessage("Why am I getting a compiler error?")}
          className="text-xs bg-slate-800 hover:bg-slate-700 text-indigo-300 px-2.5 py-1 rounded-md border border-slate-700 shrink-0 cursor-pointer flex items-center gap-1"
        >
          <HelpCircle className="w-3 h-3" /> Explain Error
        </button>
        <button
          onClick={() => handleSendMessage("Give me a small hint for this exercise")}
          className="text-xs bg-slate-800 hover:bg-slate-700 text-amber-300 px-2.5 py-1 rounded-md border border-slate-700 shrink-0 cursor-pointer flex items-center gap-1"
        >
          <Lightbulb className="w-3 h-3" /> Get Nudge
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'ai' && (
              <div className="w-7 h-7 rounded-full bg-indigo-950 border border-indigo-700/60 flex items-center justify-center text-indigo-300 text-xs shrink-0 mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}
            <div
              className={`max-w-[82%] p-3.5 rounded-xl text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-emerald-600 text-white rounded-tr-none'
                  : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none shadow-sm'
              }`}
            >
              <p>{msg.text}</p>
              <span className={`text-[10px] block mt-1.5 font-mono ${msg.sender === 'user' ? 'text-emerald-200 text-right' : 'text-slate-500'}`}>
                {msg.timestamp}
              </span>
            </div>
            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-full bg-emerald-950 border border-emerald-700/60 flex items-center justify-center text-emerald-300 text-xs shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono animate-pulse">
            <Bot className="w-4 h-4" />
            <span>AI Tutor is thinking...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <div className="p-3 bg-slate-950 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI for a hint or explanation..."
            className="flex-1 bg-slate-900 border border-slate-800 text-xs text-slate-100 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500 placeholder:text-slate-500"
          />
          <Button
            type="submit"
            variant="accent"
            size="sm"
            disabled={!input.trim()}
            icon={<Send className="w-3.5 h-3.5" />}
          >
            Send
          </Button>
        </form>
      </div>
    </div>
  );
};
