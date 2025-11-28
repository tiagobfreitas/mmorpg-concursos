/**
 * 📜 LINHA DO TEMPO COMPLETA - PARTE 2
 * 
 * Primeiro Reinado, Regência, Segundo Reinado
 */

import { PeriodoHistorico } from './linhaTempoCompletaBrasil';

// ========================================
// 4. PRIMEIRO REINADO (1822-1831)
// ========================================

export const primeiroReinado: PeriodoHistorico = {
  id: 'primeiro-reinado',
  nome: '👑 Primeiro Reinado',
  anos: '1822-1831',
  cor: '#10b981',
  icone: '🇧🇷',
  resumo: 'Independência, D. Pedro I imperador, constituição autoritária, abdicação.',
  eventos: [
    {
      ano: '1822 (9 de janeiro)',
      titulo: 'Dia do Fico',
      descricao: 'D. Pedro recusa voltar a Portugal: "Como é para o bem de todos... EU FICO!"',
      importancia: 'alta',
      categoria: 'Independência',
      personagens: ['D. Pedro I', 'José Bonifácio', 'Princesa Leopoldina'],
      consequencias: ['Ruptura com Portugal', 'Caminho para independência'],
      jaTemMissao: true
    },
    {
      ano: '1822 (7 de setembro)',
      titulo: 'Independência do Brasil',
      descricao: 'Grito do Ipiranga: "Independência ou Morte!". Brasil se torna independente.',
      importancia: 'alta',
      categoria: 'Independência',
      personagens: ['D. Pedro I', 'José Bonifácio'],
      consequencias: ['Brasil independente', 'Império do Brasil'],
      jaTemMissao: true
    },
    {
      ano: '1822 (1º de dezembro)',
      titulo: 'Coroação de D. Pedro I',
      descricao: 'D. Pedro I sagrado Imperador do Brasil.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['D. Pedro I'],
      consequencias: ['Império consolidado', 'Monarquia brasileira'],
      jaTemMissao: true
    },
    {
      ano: '1823',
      titulo: 'Assembleia Constituinte',
      descricao: 'Convocada para criar constituição. D. Pedro dissolve à força ("Noite da Agonia").',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['José Bonifácio', 'Andradas'],
      consequencias: ['Autoritarismo de Pedro I', 'Constituição outorgada'],
      jaTemMissao: false
    },
    {
      ano: '1824',
      titulo: 'Constituição de 1824 (Outorgada)',
      descricao: 'D. Pedro impõe constituição. Cria Poder Moderador (só do imperador).',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['D. Pedro I'],
      consequencias: ['Centralização', 'Poder absoluto do imperador'],
      jaTemMissao: true
    },
    {
      ano: '1824',
      titulo: 'Confederação do Equador',
      descricao: 'Revolta republicana em PE, CE, RN e PB. Reação à Constituição autoritária.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Frei Caneca', 'Cipriano Barata'],
      consequencias: ['Reprimida violentamente', 'Frei Caneca fuzilado'],
      jaTemMissao: false
    },
    {
      ano: '1825',
      titulo: 'Reconhecimento da Independência',
      descricao: 'Portugal reconhece independência mediante pagamento de 2 milhões de libras.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['D. João VI', 'D. Pedro I'],
      consequencias: ['Independência reconhecida', 'Dívida externa'],
      jaTemMissao: false
    },
    {
      ano: '1825-1828',
      titulo: 'Guerra da Cisplatina',
      descricao: 'Conflito com Argentina pela Província Cisplatina (atual Uruguai).',
      importancia: 'alta',
      categoria: 'Guerras',
      personagens: ['Marquês de Barbacena'],
      consequencias: ['Brasil perde', 'Uruguai independente', 'Crise econômica'],
      jaTemMissao: true
    },
    {
      ano: '1826',
      titulo: 'Morte de D. João VI',
      descricao: 'D. Pedro I herda trono português. Tensão: ser rei de Portugal E imperador do Brasil?',
      importancia: 'média',
      categoria: 'Política',
      personagens: ['D. João VI', 'D. Pedro I'],
      consequencias: ['Conflito de interesses', 'Desconfiança brasileira'],
      jaTemMissao: false
    },
    {
      ano: '1827',
      titulo: 'Criação dos Cursos Jurídicos',
      descricao: 'Faculdades de Direito em São Paulo e Olinda. Formação da elite intelectual.',
      importancia: 'média',
      categoria: 'Educação',
      personagens: ['D. Pedro I'],
      consequencias: ['Elite jurídica brasileira', 'Pensamento político'],
      jaTemMissao: false
    },
    {
      ano: '1831',
      titulo: 'Abdicação de D. Pedro I',
      descricao: 'Pressionado por crises, Pedro I abdica em favor do filho (5 anos) e volta a Portugal.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['D. Pedro I', 'D. Pedro II'],
      consequencias: ['Fim do 1º Reinado', 'Início do Período Regencial'],
      jaTemMissao: true
    }
  ]
};

// ========================================
// 5. PERÍODO REGENCIAL (1831-1840)
// ========================================

export const periodoRegencial: PeriodoHistorico = {
  id: 'periodo-regencial',
  nome: '⚖️ Período Regencial',
  anos: '1831-1840',
  cor: '#ef4444',
  icone: '🔥',
  resumo: 'D. Pedro II criança. Regentes governam. Período mais conturbado: revoltas em todo país.',
  eventos: [
    {
      ano: '1831-1834',
      titulo: 'Regência Trina Provisória',
      descricao: 'Três regentes provisórios governam até eleição.',
      importancia: 'média',
      categoria: 'Política',
      personagens: ['José Joaquim Carneiro de Campos', 'Francisco de Lima e Silva', 'João Bráulio Muniz'],
      consequencias: ['Transição de poder', 'Instabilidade'],
      jaTemMissao: false
    },
    {
      ano: '1834',
      titulo: 'Ato Adicional de 1834',
      descricao: 'Reforma constitucional. Criação de Assembleias Provinciais. Descentralização.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Padre Diogo Antônio Feijó'],
      consequencias: ['Mais poder às províncias', 'Enfraquecimento central'],
      jaTemMissao: false
    },
    {
      ano: '1834-1838',
      titulo: 'Guerra dos Farrapos (Revolução Farroupilha)',
      descricao: 'Guerra civil mais longa (10 anos). RS e SC contra impostos.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Bento Gonçalves', 'Anita Garibaldi', 'Giuseppe Garibaldi'],
      consequencias: ['República Rio-Grandense (temporária)', 'Paz em 1845'],
      jaTemMissao: true
    },
    {
      ano: '1835',
      titulo: 'Revolta dos Malês',
      descricao: 'Revolta de escravos muçulmanos em Salvador. Luta por liberdade.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Escravos africanos muçulmanos'],
      consequencias: ['Reprimida', 'Medo de revoltas escravas'],
      jaTemMissao: false
    },
    {
      ano: '1835-1840',
      titulo: 'Cabanagem (Pará)',
      descricao: 'Revolta popular no Pará. Pobres (cabanos) tomam poder por 10 meses. 30 mil mortos.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Eduardo Angelim', 'Félix Malcher'],
      consequencias: ['Única revolta popular vitoriosa', 'Repressão sangrenta'],
      jaTemMissao: false
    },
    {
      ano: '1837-1838',
      titulo: 'Sabinada (Bahia)',
      descricao: 'Revolta republicana em Salvador. República Bahiense por 4 meses.',
      importancia: 'média',
      categoria: 'Revoltas',
      personagens: ['Francisco Sabino Álvares da Rocha Vieira'],
      consequencias: ['Reprimida', 'Milhares de mortos'],
      jaTemMissao: false
    },
    {
      ano: '1838-1841',
      titulo: 'Balaiada (Maranhão)',
      descricao: 'Revolta popular com sertanejos, vaqueiros e escravos.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Balaio', 'Negro Cosme', 'Raimundo Gomes'],
      consequencias: ['Reprimida por Caxias', 'Violência extrema'],
      jaTemMissao: true
    },
    {
      ano: '1840',
      titulo: 'Golpe da Maioridade',
      descricao: 'D. Pedro II declarado maior com 14 anos para acabar com revoltas.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['D. Pedro II', 'Partido Liberal'],
      consequencias: ['Fim do Período Regencial', 'Início do 2º Reinado'],
      jaTemMissao: true
    }
  ]
};

// ========================================
// 6. SEGUNDO REINADO (1840-1889)
// ========================================

export const segundoReinado: PeriodoHistorico = {
  id: 'segundo-reinado',
  nome: '🎩 Segundo Reinado',
  anos: '1840-1889',
  cor: '#8b5cf6',
  icone: '👑',
  resumo: 'Governo de D. Pedro II (49 anos). Estabilidade, progresso, abolição, queda.',
  eventos: [
    {
      ano: '1840',
      titulo: 'Coroação de D. Pedro II',
      descricao: 'Aos 15 anos é coroado imperador. Início do reinado mais longo e estável.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['D. Pedro II'],
      consequencias: ['Estabilidade política', '49 anos de reinado'],
      jaTemMissao: false
    },
    {
      ano: '1842',
      titulo: 'Revoltas Liberais',
      descricao: 'Rebeliões liberais em SP e MG contra centralização conservadora.',
      importancia: 'média',
      categoria: 'Revoltas',
      personagens: ['Padre Feijó', 'Rafael Tobias'],
      consequencias: ['Reprimidas', 'Tensão política'],
      jaTemMissao: false
    },
    {
      ano: '1845',
      titulo: 'Fim da Revolução Farroupilha',
      descricao: 'Duque de Caxias negocia paz. Anistia aos revoltosos.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Duque de Caxias', 'Bento Gonçalves'],
      consequencias: ['Paz no Sul', 'Unificação do país'],
      jaTemMissao: false
    },
    {
      ano: '1850',
      titulo: 'Lei Eusébio de Queiroz',
      descricao: 'Proíbe tráfico negreiro. Pressão inglesa (Bill Aberdeen).',
      importancia: 'alta',
      categoria: 'Social',
      personagens: ['Eusébio de Queiroz', 'D. Pedro II'],
      consequencias: ['Fim do tráfico', 'Caminho para abolição'],
      jaTemMissao: true
    },
    {
      ano: '1850',
      titulo: 'Lei de Terras',
      descricao: 'Terras só por compra. Dificulta acesso de pobres e ex-escravos.',
      importancia: 'alta',
      categoria: 'Social',
      personagens: ['Senado Imperial'],
      consequencias: ['Concentração fundiária', 'Exclusão social'],
      jaTemMissao: false
    },
    {
      ano: '1851-1852',
      titulo: 'Guerra contra Rosas (Argentina)',
      descricao: 'Brasil intervém no Uruguai e Argentina. Vitória brasileira.',
      importancia: 'média',
      categoria: 'Guerras',
      personagens: ['Juan Manuel de Rosas', 'Duque de Caxias'],
      consequencias: ['Hegemonia brasileira no Prata', 'Prestígio militar'],
      jaTemMissao: false
    },
    {
      ano: '1854',
      titulo: 'Primeira Ferrovia (Barão de Mauá)',
      descricao: 'Irineu Evangelista de Sousa constrói ferrovia RJ-Petrópolis.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['Barão de Mauá'],
      consequencias: ['Modernização', 'Era ferroviária'],
      jaTemMissao: false
    },
    {
      ano: '1864-1870',
      titulo: 'Guerra do Paraguai',
      descricao: 'Brasil, Argentina e Uruguai vs Paraguai. Guerra mais sangrenta da América do Sul.',
      importancia: 'alta',
      categoria: 'Guerras',
      personagens: ['Solano López', 'Duque de Caxias', 'Conde d\'Eu'],
      consequencias: ['Vitória da Tríplice Aliança', 'Paraguai destruído', 'Brasil endividado'],
      jaTemMissao: false
    },
    {
      ano: '1871',
      titulo: 'Lei do Ventre Livre',
      descricao: 'Filhos de escravas nascidos após 28/09/1871 são livres.',
      importancia: 'alta',
      categoria: 'Social',
      personagens: ['Visconde do Rio Branco'],
      consequencias: ['Abolição gradual', 'Pressão abolicionista cresce'],
      jaTemMissao: false
    },
    {
      ano: '1873',
      titulo: 'Questão Religiosa',
      descricao: 'Conflito entre Igreja e Estado. Bispos presos.',
      importancia: 'média',
      categoria: 'Religião',
      personagens: ['D. Pedro II', 'Bispo de Olinda'],
      consequencias: ['Igreja se afasta do Império', 'Apoio à República'],
      jaTemMissao: false
    },
    {
      ano: '1875',
      titulo: 'Início do Movimento Republicano',
      descricao: 'Partido Republicano cresce. Manifesto Republicano de 1870.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Quintino Bocaiúva', 'Silva Jardim'],
      consequencias: ['Oposição à monarquia', 'Base para República'],
      jaTemMissao: false
    },
    {
      ano: '1885',
      titulo: 'Lei dos Sexagenários',
      descricao: 'Liberta escravos com mais de 60 anos (poucos chegavam lá).',
      importancia: 'média',
      categoria: 'Social',
      personagens: ['Saraiva-Cotegipe'],
      consequencias: ['Lei ineficaz', 'Pressão abolicionista aumenta'],
      jaTemMissao: false
    },
    {
      ano: '1888 (13 de maio)',
      titulo: 'Lei Áurea - Abolição da Escravatura',
      descricao: 'Princesa Isabel assina lei que abole escravidão. Brasil último país das Américas.',
      importancia: 'alta',
      categoria: 'Social',
      personagens: ['Princesa Isabel', 'João Alfredo', 'José do Patrocínio'],
      consequencias: ['Fim da escravidão', 'Elite rural abandona monarquia'],
      jaTemMissao: false
    },
    {
      ano: '1889 (15 de novembro)',
      titulo: 'Proclamação da República',
      descricao: 'Golpe militar. Marechal Deodoro da Fonseca proclama República. Fim do Império.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Deodoro da Fonseca', 'Benjamin Constant', 'Quintino Bocaiúva'],
      consequencias: ['Fim da monarquia', 'Exílio da família imperial', 'República'],
      jaTemMissao: false
    }
  ]
};

export const periodosImperiais = [primeiroReinado, periodoRegencial, segundoReinado];
