import { supabase } from './supabase'
import type { Usuario, Concurso, Questao, Video, Imagem, Materia } from './supabase'

// ==================== AUTENTICAÇÃO ====================

/**
 * Realiza login do usuário
 */
export const login = async (email: string, senha: string): Promise<Usuario> => {
  const { data: usuario, error } = await supabase
    .from('usuarios')
    .select('*')
    .eq('email', email)
    .eq('senha', senha) // ⚠️ ATENÇÃO: Em produção, use hash bcrypt!
    .single()

  if (error || !usuario) {
    throw new Error('Email ou senha incorretos')
  }

  if (usuario.status === 'bloqueado') {
    throw new Error('Usuário bloqueado. Entre em contato com o administrador.')
  }

  // Salvar usuário no localStorage
  localStorage.setItem('usuario_logado', JSON.stringify(usuario))
  
  return usuario
}

/**
 * Realiza cadastro de novo usuário
 */
export const cadastrar = async (dados: {
  email: string
  nome: string
  senha: string
  vulgo?: string
  genero?: string
}): Promise<Usuario> => {
  // Verificar se email já existe
  const { data: existente } = await supabase
    .from('usuarios')
    .select('id')
    .eq('email', dados.email)
    .single()

  if (existente) {
    throw new Error('Este email já está cadastrado')
  }

  // Criar novo usuário
  const { data, error } = await supabase
    .from('usuarios')
    .insert([{
      email: dados.email,
      nome: dados.nome,
      senha: dados.senha, // ⚠️ ATENÇÃO: Em produção, use hash bcrypt!
      vulgo: dados.vulgo,
      genero: dados.genero,
      role: 'aluno',
      status: 'ativo',
      moedas: 0,
      xp: 0,
      nivel: 1,
      horas_estudo: 0
    }])
    .select()
    .single()

  if (error) {
    console.error('Erro ao cadastrar:', error)
    throw new Error('Erro ao criar conta. Tente novamente.')
  }
  
  return data
}

/**
 * Realiza logout do usuário
 */
export const logout = (): void => {
  localStorage.removeItem('usuario_logado')
}

/**
 * Retorna o usuário logado do localStorage
 */
export const getUsuarioLogado = (): Usuario | null => {
  const usuario = localStorage.getItem('usuario_logado')
  return usuario ? JSON.parse(usuario) : null
}

/**
 * Verifica se há usuário logado
 */
export const isAutenticado = (): boolean => {
  return getUsuarioLogado() !== null
}

/**
 * Verifica se usuário tem permissão (role)
 */
export const hasRole = (role: 'aluno' | 'professor' | 'admin'): boolean => {
  const usuario = getUsuarioLogado()
  return usuario?.role === role
}

// ==================== USUÁRIOS (ADMIN) ====================

/**
 * Lista todos os usuários (apenas admin)
 */
export const listarUsuarios = async (): Promise<Usuario[]> => {
  const { data, error } = await supabase
    .from('usuarios')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erro ao listar usuários:', error)
    throw new Error('Erro ao carregar usuários')
  }
  
  return data || []
}

/**
 * Atualiza dados de um usuário
 */
export const atualizarUsuario = async (id: string, dados: Partial<Usuario>): Promise<Usuario> => {
  const { data, error } = await supabase
    .from('usuarios')
    .update({
      ...dados,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Erro ao atualizar usuário:', error)
    throw new Error('Erro ao atualizar usuário')
  }
  
  return data
}

/**
 * Deleta um usuário
 */
export const deletarUsuario = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('usuarios')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Erro ao deletar usuário:', error)
    throw new Error('Erro ao deletar usuário')
  }
}

/**
 * Bloqueia/Desbloqueia um usuário
 */
export const toggleBloqueioUsuario = async (id: string, bloquear: boolean): Promise<Usuario> => {
  return atualizarUsuario(id, { status: bloquear ? 'bloqueado' : 'ativo' })
}

// ==================== CONCURSOS ====================

/**
 * Lista todos os concursos ativos
 */
export const listarConcursos = async (): Promise<Concurso[]> => {
  const { data, error } = await supabase
    .from('concursos')
    .select('*')
    .eq('ativo', true)
    .order('ordem', { ascending: true })

  if (error) {
    console.error('Erro ao listar concursos:', error)
    return []
  }
  
  return data || []
}

/**
 * Cria um novo concurso
 */
export const criarConcurso = async (dados: Partial<Concurso>): Promise<Concurso> => {
  const { data, error } = await supabase
    .from('concursos')
    .insert([dados])
    .select()
    .single()

  if (error) {
    console.error('Erro ao criar concurso:', error)
    throw new Error('Erro ao criar concurso')
  }
  
  return data
}

/**
 * Atualiza um concurso
 */
export const atualizarConcurso = async (id: string, dados: Partial<Concurso>): Promise<Concurso> => {
  const { data, error } = await supabase
    .from('concursos')
    .update(dados)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Erro ao atualizar concurso:', error)
    throw new Error('Erro ao atualizar concurso')
  }
  
  return data
}

// ==================== MATÉRIAS ====================

/**
 * Lista matérias de um concurso
 */
export const listarMaterias = async (concursoId?: string): Promise<Materia[]> => {
  let query = supabase
    .from('materias')
    .select('*')
    .eq('ativo', true)
    .order('ordem', { ascending: true })

  if (concursoId) {
    query = query.eq('concurso_id', concursoId)
  }

  const { data, error } = await query

  if (error) {
    console.error('Erro ao listar matérias:', error)
    return []
  }
  
  return data || []
}

// ==================== QUESTÕES ====================

/**
 * Lista questões com filtros opcionais
 */
export const listarQuestoes = async (filtros?: {
  concurso_id?: string
  materia_id?: string
  dificuldade?: string
}): Promise<Questao[]> => {
  let query = supabase
    .from('questoes')
    .select('*')
    .eq('ativo', true)

  if (filtros?.concurso_id) {
    query = query.eq('concurso_id', filtros.concurso_id)
  }
  
  if (filtros?.materia_id) {
    query = query.eq('materia_id', filtros.materia_id)
  }

  if (filtros?.dificuldade) {
    query = query.eq('dificuldade', filtros.dificuldade)
  }

  const { data, error } = await query

  if (error) {
    console.error('Erro ao listar questões:', error)
    return []
  }
  
  return data || []
}

/**
 * Cria uma nova questão
 */
export const criarQuestao = async (dados: Partial<Questao>): Promise<Questao> => {
  const { data, error } = await supabase
    .from('questoes')
    .insert([{
      ...dados,
      ativo: true
    }])
    .select()
    .single()

  if (error) {
    console.error('Erro ao criar questão:', error)
    throw new Error('Erro ao criar questão')
  }
  
  return data
}

/**
 * Atualiza uma questão
 */
export const atualizarQuestao = async (id: string, dados: Partial<Questao>): Promise<Questao> => {
  const { data, error } = await supabase
    .from('questoes')
    .update(dados)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Erro ao atualizar questão:', error)
    throw new Error('Erro ao atualizar questão')
  }
  
  return data
}

/**
 * Deleta uma questão
 */
export const deletarQuestao = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('questoes')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Erro ao deletar questão:', error)
    throw new Error('Erro ao deletar questão')
  }
}

// ==================== VÍDEOS ====================

/**
 * Lista vídeos de uma matéria
 */
export const listarVideos = async (materiaId?: string): Promise<Video[]> => {
  let query = supabase
    .from('videos')
    .select('*')
    .eq('ativo', true)
    .order('created_at', { ascending: false })

  if (materiaId) {
    query = query.eq('materia_id', materiaId)
  }

  const { data, error } = await query

  if (error) {
    console.error('Erro ao listar vídeos:', error)
    return []
  }
  
  return data || []
}

/**
 * Incrementa visualizações de um vídeo
 */
export const incrementarVisualizacoes = async (videoId: string): Promise<void> => {
  const { error } = await supabase.rpc('incrementar_visualizacoes', {
    video_id: videoId
  })

  if (error) {
    console.error('Erro ao incrementar visualizações:', error)
  }
}

// ==================== UPLOAD DE ARQUIVOS ====================

/**
 * Faz upload de uma imagem
 */
export const uploadImagem = async (file: File, categoria: string = 'geral'): Promise<Imagem> => {
  const fileName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`
  
  // Upload para Storage
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('imagens')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false
    })

  if (uploadError) {
    console.error('Erro no upload:', uploadError)
    throw new Error('Erro ao fazer upload da imagem')
  }

  // Pegar URL pública
  const { data: urlData } = supabase.storage
    .from('imagens')
    .getPublicUrl(fileName)

  const publicUrl = urlData.publicUrl

  // Salvar metadados no banco
  const { data, error } = await supabase
    .from('imagens')
    .insert([{
      nome: file.name,
      url: publicUrl,
      categoria,
      tamanho: file.size,
      formato: file.type,
      usado_em: []
    }])
    .select()
    .single()

  if (error) {
    console.error('Erro ao salvar metadados:', error)
    throw new Error('Erro ao salvar informações da imagem')
  }

  return data
}

/**
 * Lista todas as imagens
 */
export const listarImagens = async (categoria?: string): Promise<Imagem[]> => {
  let query = supabase
    .from('imagens')
    .select('*')
    .order('created_at', { ascending: false })

  if (categoria) {
    query = query.eq('categoria', categoria)
  }

  const { data, error } = await query
  
  if (error) {
    console.error('Erro ao listar imagens:', error)
    return []
  }
  
  return data || []
}

/**
 * Deleta uma imagem
 */
export const deletarImagem = async (id: string, url: string): Promise<void> => {
  // Extrair nome do arquivo da URL
  const fileName = url.split('/').pop()
  
  if (fileName) {
    // Deletar do storage
    const { error: storageError } = await supabase.storage
      .from('imagens')
      .remove([fileName])

    if (storageError) {
      console.error('Erro ao deletar do storage:', storageError)
    }
  }

  // Deletar do banco
  const { error } = await supabase
    .from('imagens')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Erro ao deletar imagem:', error)
    throw new Error('Erro ao deletar imagem')
  }
}

// ==================== PROGRESSO DO USUÁRIO ====================

/**
 * Salva progresso de uma questão respondida
 */
export const salvarProgresso = async (dados: {
  usuario_id: string
  questao_id: string
  acertou: boolean
  tempo_resposta: number
}): Promise<void> => {
  const { error } = await supabase
    .from('progresso_usuarios')
    .insert([dados])

  if (error) {
    console.error('Erro ao salvar progresso:', error)
    throw new Error('Erro ao salvar progresso')
  }

  // Se acertou, adicionar XP
  if (dados.acertou) {
    const usuario = getUsuarioLogado()
    if (usuario) {
      await atualizarUsuario(usuario.id, {
        xp: (usuario.xp || 0) + 10,
        moedas: (usuario.moedas || 0) + 5
      })
    }
  }
}

/**
 * Retorna progresso do usuário
 */
export const getProgresso = async (usuarioId: string): Promise<any[]> => {
  const { data, error } = await supabase
    .from('progresso_usuarios')
    .select('*')
    .eq('usuario_id', usuarioId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Erro ao buscar progresso:', error)
    return []
  }
  
  return data || []
}

// ==================== ESTATÍSTICAS ====================

/**
 * Retorna estatísticas do sistema (admin)
 */
export const getEstatisticas = async () => {
  const [usuarios, questoes, videos] = await Promise.all([
    supabase.from('usuarios').select('id', { count: 'exact', head: true }),
    supabase.from('questoes').select('id', { count: 'exact', head: true }),
    supabase.from('videos').select('id', { count: 'exact', head: true })
  ])

  return {
    totalUsuarios: usuarios.count || 0,
    totalQuestoes: questoes.count || 0,
    totalVideos: videos.count || 0
  }
}
