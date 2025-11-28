/**
 * 💬 CHAT MULTIPLAYER
 * Sistema de chat em tempo real
 */

import { useState, useRef, useEffect } from 'react';
import { Send, X, Minimize2 } from 'lucide-react';
import { Button } from '../ui/button';

interface Message {
  playerName: string;
  message: string;
  timestamp: number;
}

interface ChatBoxProps {
  onClose: () => void;
  onSendMessage: (message: string) => void;
}

export default function ChatBox({ onClose, onSendMessage }: ChatBoxProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      playerName: 'Sistema',
      message: 'Bem-vindo ao chat! Digite /help para comandos.',
      timestamp: Date.now()
    }
  ]);
  const [minimized, setMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!minimized) {
      inputRef.current?.focus();
    }
  }, [minimized]);

  const handleSend = () => {
    if (message.trim()) {
      // Comandos especiais
      if (message.startsWith('/')) {
        handleCommand(message);
      } else {
        onSendMessage(message);
        // Adicionar localmente (servidor enviará de volta)
        setMessages([...messages, {
          playerName: 'Você',
          message: message,
          timestamp: Date.now()
        }]);
      }
      setMessage('');
    }
  };

  const handleCommand = (cmd: string) => {
    const [command, ...args] = cmd.split(' ');

    switch (command) {
      case '/help':
        setMessages([...messages, {
          playerName: 'Sistema',
          message: 'Comandos: /help, /clear, /online, /emote [emoji]',
          timestamp: Date.now()
        }]);
        break;
      case '/clear':
        setMessages([]);
        break;
      case '/online':
        setMessages([...messages, {
          playerName: 'Sistema',
          message: '5 jogadores online no servidor',
          timestamp: Date.now()
        }]);
        break;
      case '/emote':
        if (args.length > 0) {
          onSendMessage(`*${args.join(' ')}*`);
        }
        break;
      default:
        setMessages([...messages, {
          playerName: 'Sistema',
          message: `Comando desconhecido: ${command}`,
          timestamp: Date.now()
        }]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (minimized) {
    return (
      <button
        onClick={() => setMinimized(false)}
        className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-bold shadow-lg transition-colors"
      >
        💬 Chat ({messages.length})
      </button>
    );
  }

  return (
    <div className="bg-black/90 backdrop-blur-sm border-2 border-yellow-600/50 rounded-xl w-96 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-yellow-600/30">
        <h3 className="font-bold text-yellow-400 flex items-center gap-2">
          💬 Chat do Mundo
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setMinimized(true)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mensagens */}
      <div className="h-80 overflow-y-auto p-3 space-y-2">
        {messages.map((msg, idx) => (
          <div key={idx} className="text-sm">
            <span className={`font-bold ${
              msg.playerName === 'Sistema' ? 'text-yellow-400' :
              msg.playerName === 'Você' ? 'text-blue-400' :
              'text-green-400'
            }`}>
              {msg.playerName}:
            </span>
            <span className="text-gray-300 ml-2">{msg.message}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-yellow-600/30">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Digite sua mensagem..."
            maxLength={200}
            className="flex-1 bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-700 focus:border-yellow-600 focus:outline-none text-sm"
          />
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className="bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <div className="text-xs text-gray-500 mt-1">
          {message.length}/200 • Enter para enviar • ESC para fechar
        </div>
      </div>
    </div>
  );
}
