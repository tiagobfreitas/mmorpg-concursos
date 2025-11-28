import { useState } from 'react';
import { User, Calendar, Heart, Baby, Users, Home, Cake, Gift, X, Edit2, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';
import AvatarDisplay from './AvatarDisplay';

interface PerfilUsuarioProps {
  onClose: () => void;
}

export default function PerfilUsuario({ onClose }: PerfilUsuarioProps) {
  const { user, updateUser } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    bio: user.bio || '',
    temBebe: user.temBebe || false,
    temFilhos: user.temFilhos || false,
    estadoCivil: user.estadoCivil || 'solteiro',
    idade: user.idade || 0,
    dataAniversario: user.dataAniversario || '',
    hobby: user.hobby || ''
  });

  const handleSave = () => {
    updateUser(formData);
    setIsEditing(false);
  };

  const accuracy = user.totalQuestions > 0 
    ? ((user.correctAnswers / user.totalQuestions) * 100).toFixed(1)
    : '0.0';

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-[#1B2838] to-[#0D1B2A] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#E63946]/30">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#E63946] to-[#3A86FF] p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <AvatarDisplay avatar={user.avatar} size="lg" online={user.online} />
            <div>
              <h2 className="text-2xl font-bold text-white">{user.name}</h2>
              <p className="text-white/80">{user.vulgo}</p>
            </div>
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <button
                onClick={handleSave}
                className="p-2 bg-green-500 hover:bg-green-600 rounded-lg transition-colors"
              >
                <Save className="w-5 h-5 text-white" />
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
              >
                <Edit2 className="w-5 h-5 text-white" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Bio */}
          <div className="bg-[#0D1B2A] rounded-xl p-4">
            <label className="text-sm text-gray-400 mb-2 block">📝 Bio</label>
            {isEditing ? (
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full bg-[#1B2838] text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                rows={3}
                placeholder="Conte um pouco sobre você..."
              />
            ) : (
              <p className="text-white">{user.bio || 'Sem bio ainda...'}</p>
            )}
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-[#E63946]/20 to-[#E63946]/5 rounded-xl p-4 border border-[#E63946]/30">
              <p className="text-gray-400 text-sm mb-1">Precisão</p>
              <p className="text-2xl font-bold text-[#FFBE0B]">{accuracy}%</p>
            </div>
            <div className="bg-gradient-to-br from-[#3A86FF]/20 to-[#3A86FF]/5 rounded-xl p-4 border border-[#3A86FF]/30">
              <p className="text-gray-400 text-sm mb-1">Questões</p>
              <p className="text-2xl font-bold text-white">{user.totalQuestions}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500/20 to-green-500/5 rounded-xl p-4 border border-green-500/30">
              <p className="text-gray-400 text-sm mb-1">Acertos</p>
              <p className="text-2xl font-bold text-green-400">{user.correctAnswers}</p>
            </div>
            <div className="bg-gradient-to-br from-[#FFBE0B]/20 to-[#FFBE0B]/5 rounded-xl p-4 border border-[#FFBE0B]/30">
              <p className="text-gray-400 text-sm mb-1">Moedas</p>
              <p className="text-2xl font-bold text-[#FFBE0B]">🪙 {user.coins}</p>
            </div>
          </div>

          {/* Informações Pessoais */}
          <div className="bg-[#0D1B2A] rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <User className="w-6 h-6 text-[#E63946]" />
              Informações Pessoais
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Idade */}
              <div className="bg-[#1B2838] rounded-lg p-4">
                <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Idade
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={formData.idade}
                    onChange={(e) => setFormData({ ...formData, idade: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[#0D1B2A] text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                    placeholder="Sua idade"
                  />
                ) : (
                  <p className="text-white text-lg">{user.idade ? `${user.idade} anos` : 'Não informado'}</p>
                )}
              </div>

              {/* Data de Aniversário */}
              <div className="bg-[#1B2838] rounded-lg p-4">
                <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
                  <Cake className="w-4 h-4" />
                  Aniversário
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.dataAniversario}
                    onChange={(e) => setFormData({ ...formData, dataAniversario: e.target.value })}
                    className="w-full bg-[#0D1B2A] text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                    placeholder="DD/MM"
                    maxLength={5}
                  />
                ) : (
                  <p className="text-white text-lg">{user.dataAniversario || 'Não informado'}</p>
                )}
              </div>

              {/* Estado Civil */}
              <div className="bg-[#1B2838] rounded-lg p-4">
                <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  Estado Civil
                </label>
                {isEditing ? (
                  <select
                    value={formData.estadoCivil}
                    onChange={(e) => setFormData({ ...formData, estadoCivil: e.target.value as any })}
                    className="w-full bg-[#0D1B2A] text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                  >
                    <option value="solteiro">Solteiro</option>
                    <option value="solteira">Solteira</option>
                    <option value="casado">Casado</option>
                    <option value="casada">Casada</option>
                    <option value="divorciado">Divorciado</option>
                    <option value="divorciada">Divorciada</option>
                    <option value="viuvo">Viúvo</option>
                    <option value="viuva">Viúva</option>
                  </select>
                ) : (
                  <p className="text-white text-lg capitalize">{user.estadoCivil || 'Não informado'}</p>
                )}
              </div>

              {/* Hobby */}
              <div className="bg-[#1B2838] rounded-lg p-4">
                <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
                  <Gift className="w-4 h-4" />
                  Hobby
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.hobby}
                    onChange={(e) => setFormData({ ...formData, hobby: e.target.value })}
                    className="w-full bg-[#0D1B2A] text-white rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                    placeholder="Seu hobby favorito"
                  />
                ) : (
                  <p className="text-white text-lg">{user.hobby || 'Não informado'}</p>
                )}
              </div>
            </div>
          </div>

          {/* Informações Familiares */}
          <div className="bg-[#0D1B2A] rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Home className="w-6 h-6 text-[#3A86FF]" />
              Informações Familiares
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Tem Bebê */}
              <div className="bg-[#1B2838] rounded-lg p-4">
                <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
                  <Baby className="w-4 h-4" />
                  Tem bebê?
                </label>
                {isEditing ? (
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="temBebe"
                        checked={formData.temBebe === true}
                        onChange={() => setFormData({ ...formData, temBebe: true })}
                        className="w-4 h-4 text-[#E63946]"
                      />
                      <span className="text-white">Sim</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="temBebe"
                        checked={formData.temBebe === false}
                        onChange={() => setFormData({ ...formData, temBebe: false })}
                        className="w-4 h-4 text-[#E63946]"
                      />
                      <span className="text-white">Não</span>
                    </label>
                  </div>
                ) : (
                  <p className="text-white text-lg">{user.temBebe ? '✅ Sim' : user.temBebe === false ? '❌ Não' : 'Não informado'}</p>
                )}
              </div>

              {/* Tem Filhos */}
              <div className="bg-[#1B2838] rounded-lg p-4">
                <label className="text-sm text-gray-400 mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Tem filhos?
                </label>
                {isEditing ? (
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="temFilhos"
                        checked={formData.temFilhos === true}
                        onChange={() => setFormData({ ...formData, temFilhos: true })}
                        className="w-4 h-4 text-[#E63946]"
                      />
                      <span className="text-white">Sim</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="temFilhos"
                        checked={formData.temFilhos === false}
                        onChange={() => setFormData({ ...formData, temFilhos: false })}
                        className="w-4 h-4 text-[#E63946]"
                      />
                      <span className="text-white">Não</span>
                    </label>
                  </div>
                ) : (
                  <p className="text-white text-lg">{user.temFilhos ? '✅ Sim' : user.temFilhos === false ? '❌ Não' : 'Não informado'}</p>
                )}
              </div>
            </div>
          </div>

          {/* Concurso Foco */}
          {user.concursoFoco && (
            <div className="bg-gradient-to-r from-[#E63946]/20 to-[#3A86FF]/20 rounded-xl p-4 border-2 border-[#E63946]/30">
              <p className="text-gray-400 text-sm mb-1">🎯 Concurso em Foco</p>
              <p className="text-2xl font-bold text-white">{user.concursoFoco}</p>
            </div>
          )}

          {/* Conquistas */}
          {user.conquistas && user.conquistas.length > 0 && (
            <div className="bg-[#0D1B2A] rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                🏆 Conquistas
              </h3>
              <div className="flex flex-wrap gap-2">
                {user.conquistas.map((conquista, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-[#FFBE0B]/20 to-[#FFBE0B]/10 border border-[#FFBE0B]/30 rounded-lg px-4 py-2 text-[#FFBE0B] capitalize"
                  >
                    {conquista.replace('-', ' ')}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
