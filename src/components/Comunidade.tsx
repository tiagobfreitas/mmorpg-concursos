import { useState, useRef, useEffect } from 'react';
import { Search, Send, Medal, Trophy, Crown, MessageCircle, X, Users, TrendingUp, ArrowLeft, Eye, Filter, Swords } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockUsers, mockMessages, getRanking, searchUsers, getConversationMessages, getUserConversations, type MockUser, type Message } from '../data/mockCommunityData';
import AvatarDisplay from './AvatarDisplay';
import PerfilUsuario from './PerfilUsuario';
import Resta1 from './Resta1';

export default function Comunidade() {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState<'chat' | 'ranking' | 'search'>('chat');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<MockUser[]>([]);
  const [activeChat, setActiveChat] = useState<MockUser | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [conversations, setConversations] = useState(getUserConversations(user.id));
  const [showProfile, setShowProfile] = useState(false);
  const [showResta1, setShowResta1] = useState(false);
  const [filterOnline, setFilterOnline] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const ranking = getRanking();
  const onlineUsers = mockUsers.filter(u => u.online);
  const onlineCount = onlineUsers.length;

  useEffect(() => {
    if (activeChat) {
      const chatMessages = getConversationMessages(user.id, activeChat.id);
      setMessages(chatMessages);
    }
  }, [activeChat, user.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim().length > 0) {
      setSearchResults(searchUsers(query));
    } else {
      setSearchResults([]);
    }
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !activeChat) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: user.id,
      receiverId: activeChat.id,
      content: messageInput,
      timestamp: new Date(),
      read: false
    };

    setMessages([...messages, newMessage]);
    setMessageInput('');
    
    // Atualizar conversas
    setConversations(prev => {
      const filtered = prev.filter(c => c.user.id !== activeChat.id);
      return [{ user: activeChat, lastMessage: newMessage }, ...filtered];
    });
  };

  const startChat = (selectedUser: MockUser) => {
    setActiveChat(selectedUser);
    setActiveTab('chat');
    
    // Adicionar à lista de conversas se não existir
    const existingConv = conversations.find(c => c.user.id === selectedUser.id);
    if (!existingConv) {
      const dummyMessage: Message = {
        id: Date.now().toString(),
        senderId: user.id,
        receiverId: selectedUser.id,
        content: 'Nova conversa iniciada',
        timestamp: new Date(),
        read: true
      };
      setConversations([{ user: selectedUser, lastMessage: dummyMessage }, ...conversations]);
    }
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-6 h-6 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
    if (rank === 3) return <Medal className="w-6 h-6 text-amber-600" />;
    return <span className="text-sm text-gray-400">#{rank}</span>;
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (hours < 1) return 'Agora';
    if (hours < 24) return `${hours}h atrás`;
    if (days === 1) return 'Ontem';
    return `${days}d atrás`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D1B2A] via-[#1B2838] to-[#0D1B2A] p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#E63946] to-[#3A86FF] bg-clip-text text-transparent mb-2">
                Comunidade Ninja
              </h1>
              <p className="text-gray-400">Conecte-se, compartilhe e cresça junto com outros concurseiros!</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2 bg-green-500/20 border border-green-500/30 rounded-lg px-4 py-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 font-semibold">{onlineCount} online</span>
              </div>
              <button
                onClick={() => setShowProfile(true)}
                className="flex items-center gap-2 bg-[#E63946] hover:bg-[#C1121F] text-white rounded-lg px-4 py-2 transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span className="text-sm">Meu Perfil</span>
              </button>
            </div>
          </div>

          {/* Banner RESTA 1 */}
          <div 
            onClick={() => setShowResta1(true)}
            className="bg-gradient-to-r from-[#E63946] via-[#FFBE0B] to-[#3A86FF] p-1 rounded-xl cursor-pointer hover:scale-105 transition-all animate-pulse"
          >
            <div className="bg-[#0D1B2A] rounded-lg p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-[#E63946] to-[#FFBE0B] p-3 rounded-xl">
                  <Swords className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">🔥 RESTA 1 - Battle Royale</h3>
                  <p className="text-gray-400">1000 perguntas • {onlineCount} jogadores prontos • Prêmio: 5000 🪙</p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-2 bg-[#FFBE0B] text-[#0D1B2A] px-6 py-3 rounded-lg font-bold">
                <Swords className="w-5 h-5" />
                ENTRAR NA BATALHA
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-[#1B2838] p-2 rounded-lg">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all ${
              activeTab === 'chat'
                ? 'bg-[#E63946] text-white'
                : 'text-gray-400 hover:text-white hover:bg-[#0D1B2A]'
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden sm:inline">Chat</span>
          </button>
          <button
            onClick={() => setActiveTab('ranking')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all ${
              activeTab === 'ranking'
                ? 'bg-[#E63946] text-white'
                : 'text-gray-400 hover:text-white hover:bg-[#0D1B2A]'
            }`}
          >
            <Trophy className="w-5 h-5" />
            <span className="hidden sm:inline">TOP 100</span>
          </button>
          <button
            onClick={() => setActiveTab('search')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all ${
              activeTab === 'search'
                ? 'bg-[#E63946] text-white'
                : 'text-gray-400 hover:text-white hover:bg-[#0D1B2A]'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="hidden sm:inline">Buscar</span>
          </button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* CHAT TAB */}
          {activeTab === 'chat' && (
            <>
              {/* Lista de Conversas */}
              <div className="lg:col-span-1 bg-[#1B2838] rounded-xl p-4 h-[600px] overflow-y-auto">
                <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-[#E63946]" />
                  Mensagens
                </h3>
                
                {conversations.length === 0 ? (
                  <div className="text-center text-gray-400 mt-8">
                    <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Nenhuma conversa ainda</p>
                    <p className="text-sm mt-1">Busque usuários para começar</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {conversations.map(({ user: chatUser, lastMessage }) => (
                      <button
                        key={chatUser.id}
                        onClick={() => startChat(chatUser)}
                        className={`w-full text-left p-3 rounded-lg transition-all ${
                          activeChat?.id === chatUser.id
                            ? 'bg-[#E63946] text-white'
                            : 'bg-[#0D1B2A] text-gray-300 hover:bg-[#2A3F54]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <AvatarDisplay avatar={chatUser.avatar} size="sm" online={chatUser.online} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-semibold truncate">{chatUser.name}</p>
                              <span className="text-xs opacity-75">{formatTime(lastMessage.timestamp)}</span>
                            </div>
                            <p className="text-xs opacity-75 truncate">{chatUser.vulgo}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Área de Chat */}
              <div className="lg:col-span-2 bg-[#1B2838] rounded-xl flex flex-col h-[600px]">
                {activeChat ? (
                  <>
                    {/* Header do Chat */}
                    <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <AvatarDisplay avatar={activeChat.avatar} size="md" online={activeChat.online} />
                        <div>
                          <p className="font-semibold text-white">{activeChat.name}</p>
                          <p className="text-sm text-gray-400">{activeChat.vulgo}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setActiveChat(null)}
                        className="p-2 hover:bg-[#0D1B2A] rounded-lg transition-colors"
                      >
                        <X className="w-5 h-5 text-gray-400" />
                      </button>
                    </div>

                    {/* Mensagens */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                      {messages.length === 0 ? (
                        <div className="flex items-center justify-center h-full text-gray-400">
                          <p>Envie a primeira mensagem!</p>
                        </div>
                      ) : (
                        messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[70%] p-3 rounded-lg ${
                                msg.senderId === user.id
                                  ? 'bg-[#E63946] text-white'
                                  : 'bg-[#0D1B2A] text-gray-200'
                              }`}
                            >
                              <p className="text-sm">{msg.content}</p>
                              <span className="text-xs opacity-75 mt-1 block">
                                {formatTime(msg.timestamp)}
                              </span>
                            </div>
                          </div>
                        ))
                      )}
                      <div ref={messagesEndRef} />
                    </div>

                    {/* Input de Mensagem */}
                    <div className="p-4 border-t border-gray-700">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={messageInput}
                          onChange={(e) => setMessageInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          placeholder="Digite sua mensagem..."
                          className="flex-1 bg-[#0D1B2A] text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                        />
                        <button
                          onClick={handleSendMessage}
                          disabled={!messageInput.trim()}
                          className="px-6 py-3 bg-[#E63946] text-white rounded-lg hover:bg-[#C1121F] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <MessageCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">Selecione uma conversa</p>
                      <p className="text-sm mt-2">Ou busque novos usuários para começar a conversar</p>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* RANKING TAB */}
          {activeTab === 'ranking' && (
            <div className="lg:col-span-3 bg-[#1B2838] rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Trophy className="w-7 h-7 text-[#FFBE0B]" />
                  TOP 100 Ninjas
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <TrendingUp className="w-4 h-4" />
                  Atualizado agora
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto pr-2">
                {ranking.map((rankedUser, index) => (
                  <div
                    key={rankedUser.id}
                    className={`p-4 rounded-lg border-2 transition-all hover:scale-105 cursor-pointer ${
                      index < 3
                        ? 'bg-gradient-to-br from-[#E63946]/20 to-[#3A86FF]/20 border-[#FFBE0B]'
                        : 'bg-[#0D1B2A] border-gray-700 hover:border-[#E63946]'
                    }`}
                    onClick={() => startChat(rankedUser)}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex-shrink-0">
                        {getRankIcon(index + 1)}
                      </div>
                      <AvatarDisplay avatar={rankedUser.avatar} size="md" online={rankedUser.online} />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white truncate">{rankedUser.name}</p>
                        <p className="text-xs text-gray-400 truncate">{rankedUser.vulgo}</p>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Precisão:</span>
                        <span className="font-semibold text-[#FFBE0B]">{rankedUser.accuracy.toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Acertos:</span>
                        <span className="text-green-400">{rankedUser.correctAnswers}/{rankedUser.totalQuestions}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">Moedas:</span>
                        <span className="text-[#FFBE0B]">🪙 {rankedUser.coins}</span>
                      </div>
                      {rankedUser.concursoFoco && (
                        <div className="mt-2 pt-2 border-t border-gray-700">
                          <span className="text-xs text-gray-400">Foco: </span>
                          <span className="text-xs text-[#3A86FF] font-semibold">{rankedUser.concursoFoco}</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        startChat(rankedUser);
                      }}
                      className="w-full mt-4 py-2 bg-[#E63946] text-white rounded-lg hover:bg-[#C1121F] transition-all flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Enviar Mensagem
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SEARCH TAB */}
          {activeTab === 'search' && (
            <div className="lg:col-span-3 bg-[#1B2838] rounded-xl p-6">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Users className="w-7 h-7 text-[#3A86FF]" />
                Buscar Usuários
              </h3>

              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Busque por #vulgo, nome ou ID..."
                  className="w-full bg-[#0D1B2A] text-white pl-12 pr-4 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A86FF]"
                />
              </div>

              {searchQuery.trim() === '' ? (
                <div className="text-center text-gray-400 mt-12">
                  <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Digite para buscar</p>
                  <p className="text-sm mt-2">Procure por vulgo, nome ou ID</p>
                </div>
              ) : searchResults.length === 0 ? (
                <div className="text-center text-gray-400 mt-12">
                  <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Nenhum usuário encontrado</p>
                  <p className="text-sm mt-2">Tente buscar por outro termo</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-2">
                  {searchResults.map((foundUser) => (
                    <div
                      key={foundUser.id}
                      className="p-4 bg-[#0D1B2A] rounded-lg border-2 border-gray-700 hover:border-[#3A86FF] transition-all cursor-pointer"
                      onClick={() => startChat(foundUser)}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <AvatarDisplay avatar={foundUser.avatar} size="md" online={foundUser.online} />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-white truncate">{foundUser.name}</p>
                          <p className="text-xs text-gray-400 truncate">{foundUser.vulgo}</p>
                        </div>
                      </div>

                      {foundUser.bio && (
                        <p className="text-sm text-gray-400 mb-3 line-clamp-2">{foundUser.bio}</p>
                      )}

                      <div className="space-y-1 text-xs text-gray-400 mb-3">
                        <div className="flex justify-between">
                          <span>Precisão:</span>
                          <span className="text-[#FFBE0B]">{foundUser.accuracy.toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Moedas:</span>
                          <span className="text-[#FFBE0B]">🪙 {foundUser.coins}</span>
                        </div>
                        {foundUser.concursoFoco && (
                          <div className="flex justify-between">
                            <span>Foco:</span>
                            <span className="text-[#3A86FF]">{foundUser.concursoFoco}</span>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          startChat(foundUser);
                        }}
                        className="w-full py-2 bg-[#3A86FF] text-white rounded-lg hover:bg-[#0466C8] transition-all flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Iniciar Conversa
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Modal de Perfil */}
      {showProfile && <PerfilUsuario onClose={() => setShowProfile(false)} />}
      {/* Modal de Resta1 */}
      {showResta1 && <Resta1 onClose={() => setShowResta1(false)} />}
    </div>
  );
}