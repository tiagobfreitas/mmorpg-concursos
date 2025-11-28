/**
 * 🔐 SISTEMA DE AUTENTICAÇÃO INTEGRADO
 * 
 * Gerencia login de Aluno, Professor e Administrador
 */

import { useState } from 'react';
import SelecionarPerfil from './SelecionarPerfil';
import LoginAluno from './LoginAluno';
import LoginProfessor from './LoginProfessor';
import LoginAdministrador from './LoginAdministrador';

type Perfil = 'aluno' | 'professor' | 'admin' | null;

interface AuthExampleProps {
  onLoginSuccess?: (perfil: Perfil, dados: { email: string; senha: string }) => void;
}

export default function AuthExample({ onLoginSuccess }: AuthExampleProps) {
  const [perfilSelecionado, setPerfilSelecionado] = useState<Perfil>(null);

  const handleSelecionarPerfil = (perfil: Perfil) => {
    setPerfilSelecionado(perfil);
  };

  const handleLogin = (dados: { email: string; senha: string }) => {
    console.log('Login realizado:', dados, 'Perfil:', perfilSelecionado);
    
    // Chamar callback de sucesso se fornecido
    if (onLoginSuccess) {
      onLoginSuccess(perfilSelecionado, dados);
    }
  };

  const handleVoltar = () => {
    setPerfilSelecionado(null);
  };

  // Renderizar tela de login baseado no perfil selecionado
  if (perfilSelecionado === 'aluno') {
    return <LoginAluno onLogin={handleLogin} onVoltar={handleVoltar} />;
  }

  if (perfilSelecionado === 'professor') {
    return <LoginProfessor onLogin={handleLogin} onVoltar={handleVoltar} />;
  }

  if (perfilSelecionado === 'admin') {
    return <LoginAdministrador onLogin={handleLogin} onVoltar={handleVoltar} />;
  }

  // Tela de seleção de perfil (padrão)
  return <SelecionarPerfil onSelecionarPerfil={handleSelecionarPerfil} />;
}
