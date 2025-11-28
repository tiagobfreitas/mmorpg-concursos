import { useState } from 'react';
import { motion } from 'motion/react';
import DoorPortal from '../../components/DoorPortal';
import NPCCharacter from '../../components/NPCCharacter';
import OnlineAvatar from '../../components/OnlineAvatar';
import { ArrowLeft, Users, Map } from 'lucide-react';
import { Button } from '../../components/ui/button';

interface HallPrincipalProps {
  navigate: (screen: string) => void;
  userName: string;
}

export default function HallPrincipal({ navigate, userName }: HallPrincipalProps) {
  const [showMiniMap, setShowMiniMap] = useState(false);
  
  // Alunos online (mockado)
  const onlineStudents = [
    { id: 1, name: 'Ana Silva', gender: 'female' as const, level: 12, position: { x: 15, y: 45 } },
    { id: 2, name: 'Carlos Costa', gender: 'male' as const, level: 8, position: { x: 70, y: 50 } },
    { id: 3, name: 'Maria Souza', gender: 'female' as const, level: 15, position: { x: 25, y: 65 } },
    { id: 4, name: 'Pedro Alves', gender: 'male' as const, level: 10, position: { x: 80, y: 40 } },
    { id: 5, name: 'Julia Santos', gender: 'female' as const, level: 20, position: { x: 50, y: 70 } },
  ];

  const handleDoorClick = (destination: string) => {
    // Animação de transição
    navigate(destination);
  };

  const handleNPCClick = (npcType: string) => {
    if (npcType === 'sensei') {
      // Abrir diálogo do Sensei
      alert('🥋 Sensei Ninja: "Bem-vindo ao dojo, jovem aprendiz! Treinar a mente é tão importante quanto treinar o corpo."');
    } else if (npcType === 'ninjacat') {
      // Abrir diálogo do NinjaCat
      alert('😺 NinjaCat: "Miau! Não esqueça de completar suas missões diárias! 🎯"');
    }
  };

  const handleAvatarClick = (student: any) => {
    // Abrir perfil do aluno ou menu de interação
    alert(`Ver perfil de ${student.name} (Nível ${student.level})`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1042] via-[#2d1b69] to-[#1a1042] relative overflow-hidden">
      {/* Estrelas de fundo */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 p-4 md:p-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Button
            onClick={() => navigate('home')}
            variant="outline"
            size="sm"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
              🏛️ Hall da Academia Ninja
            </h1>
            <p className="text-yellow-300 text-sm md:text-base">
              Bem-vindo, {userName}! ✨
            </p>
          </div>

          <Button
            onClick={() => setShowMiniMap(!showMiniMap)}
            variant="outline"
            size="sm"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <Map className="w-4 h-4 mr-2" />
            Mapa
          </Button>
        </div>
      </div>

      {/* Contador de online */}
      <motion.div
        className="absolute top-20 md:top-24 left-4 md:left-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2 z-20"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-green-400" />
          <div>
            <div className="text-white font-bold">{onlineStudents.length} Online</div>
            <div className="text-xs text-gray-300">Alunos na academia</div>
          </div>
        </div>
      </motion.div>

      {/* Mini Mapa */}
      {showMiniMap && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-20 md:top-24 right-4 md:right-6 bg-white rounded-xl shadow-2xl p-4 z-50 w-64"
        >
          <h3 className="font-bold text-gray-800 mb-3">🗺️ Mapa da Academia</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
              <span className="text-xl">📚</span>
              <span>Biblioteca de Estudos</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-purple-50 rounded-lg">
              <span className="text-xl">🎮</span>
              <span>Sala de Jogos</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-green-50 rounded-lg">
              <span className="text-xl">💬</span>
              <span>Sala Social</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded-lg">
              <span className="text-xl">🏆</span>
              <span>Hall da Fama</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-gray-200 rounded-lg opacity-50">
              <span className="text-xl">🔒</span>
              <span>Minha Casa (Em breve)</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Piso do Hall */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#2d1b69]/80 to-transparent" />
      
      {/* Piso com textura */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1a1042] to-transparent">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255,255,255,0.1) 50px, rgba(255,255,255,0.1) 51px)',
        }} />
      </div>

      {/* Container principal do Hall */}
      <div className="relative z-10 h-[calc(100vh-120px)] flex items-center justify-center px-4">
        <div className="relative w-full max-w-6xl h-full">
          
          {/* Portas (Fila Superior) */}
          <DoorPortal
            title="Biblioteca"
            icon="📚"
            description="Editais & Matérias"
            position={{ x: 10, y: 15 }}
            onClick={() => handleDoorClick('home')}
          />
          
          <DoorPortal
            title="Sala de Jogos"
            icon="🎮"
            description="Avatar & Loja"
            position={{ x: 35, y: 10 }}
            onClick={() => handleDoorClick('personalizar-avatar')}
          />
          
          <DoorPortal
            title="Sala Social"
            icon="💬"
            description="Chat & Ranking"
            position={{ x: 60, y: 10 }}
            onClick={() => handleDoorClick('comunidade')}
            badge="3"
          />
          
          <DoorPortal
            title="Hall da Fama"
            icon="🏆"
            description="TOP 100 Ninjas"
            position={{ x: 85, y: 15 }}
            onClick={() => handleDoorClick('comunidade')}
          />

          {/* Porta Albert Einstein - Investidores */}
          <DoorPortal
            title="Albert Einstein"
            icon="💡"
            description="Ideias de Negócio"
            position={{ x: 15, y: 35 }}
            onClick={() => handleDoorClick('albert-einstein-hub')}
            special={true}
          />

          {/* Porta Papai Noel - Social */}
          <DoorPortal
            title="Papai Noel"
            icon="🎅"
            description="Doações Sociais"
            position={{ x: 85, y: 35 }}
            onClick={() => handleDoorClick('papai-noel-hub')}
            special={true}
          />

          {/* Porta Bloqueada (Minha Casa) */}
          <DoorPortal
            title="Minha Casa"
            icon="🏠"
            description="Em breve"
            position={{ x: 47.5, y: 30 }}
            locked={true}
            onClick={() => {}}
          />

          {/* NPCs */}
          <NPCCharacter
            name="Sensei Ninja"
            type="sensei"
            position={{ x: 20, y: 55 }}
            message="Clique para conversar"
            onClick={() => handleNPCClick('sensei')}
          />

          <NPCCharacter
            name="NinjaCat"
            type="ninjacat"
            position={{ x: 75, y: 58 }}
            message="Missões diárias!"
            onClick={() => handleNPCClick('ninjacat')}
          />

          {/* Outros alunos online */}
          {onlineStudents.map((student) => (
            <OnlineAvatar
              key={student.id}
              name={student.name}
              gender={student.gender}
              position={student.position}
              level={student.level}
              onClick={() => handleAvatarClick(student)}
            />
          ))}
        </div>
      </div>

      {/* Dica na primeira visita */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#E63946] to-[#DC143C] text-white px-6 py-3 rounded-full shadow-2xl border-2 border-yellow-400 z-20"
      >
        <p className="text-sm md:text-base font-semibold text-center">
          👆 Clique nas portas para explorar a academia!
        </p>
      </motion.div>
    </div>
  );
}