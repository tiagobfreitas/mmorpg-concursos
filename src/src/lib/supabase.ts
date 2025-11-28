import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

if (!supabaseUrl || !supabaseKey) {
  console.warn('⚠️ Supabase não configurado. Configure as variáveis VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no arquivo .env')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

// Tipos TypeScript
export type Usuario = {
  id: string
  email: string
  nome: string
  senha?: string
  role: 'aluno' | 'professor' | 'admin'
  status?: 'ativo' | 'bloqueado'
  avatar?: string
  vulgo?: string
  genero?: string
  moedas: number
  xp: number
  nivel?: number
  horas_estudo?: number
  permissoes?: any
  created_at: string
  updated_at?: string
}

export type Concurso = {
  id: string
  nome: string
  sigla: string
  descricao?: string
  logo_url?: string
  banner_url?: string
  ativo: boolean
  ordem: number
  created_at: string
}

export type Materia = {
  id: string
  nome: string
  descricao?: string
  icone?: string
  cor?: string
  concurso_id?: string
  ativo: boolean
  ordem: number
  created_at: string
}

export type Questao = {
  id: string
  enunciado: string
  alternativas: string[]
  resposta_correta: number
  explicacao?: string
  materia_id?: string
  concurso_id?: string
  dificuldade?: string
  imagem_url?: string
  ativo: boolean
  created_at: string
}

export type Video = {
  id: string
  titulo: string
  descricao?: string
  url: string
  thumbnail_url?: string
  materia_id?: string
  duracao?: number
  visualizacoes: number
  ativo: boolean
  created_at: string
}

export type Imagem = {
  id: string
  nome: string
  url: string
  categoria?: string
  tamanho?: number
  dimensoes?: string
  formato?: string
  usado_em?: string[]
  created_at: string
}
