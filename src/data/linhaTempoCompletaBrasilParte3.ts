/**
 * 📜 LINHA DO TEMPO COMPLETA - PARTE 3
 * 
 * República Velha, Era Vargas, República Populista, Ditadura, Nova República
 */

import { PeriodoHistorico } from './linhaTempoCompletaBrasil';

// ========================================
// 7. REPÚBLICA VELHA (1889-1930)
// ========================================

export const republicaVelha: PeriodoHistorico = {
  id: 'republica-velha',
  nome: '🎩 República Velha',
  anos: '1889-1930',
  cor: '#92400e',
  icone: '☕',
  resumo: 'República oligárquica. Café com leite. Coronelismo, voto de cabresto, revoltas.',
  eventos: [
    {
      ano: '1889-1891',
      titulo: 'Governo Provisório de Deodoro',
      descricao: 'Primeiro presidente provisório. Organização da República.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Deodoro da Fonseca'],
      consequencias: ['Transição para República', 'Constituinte'],
      jaTemMissao: false
    },
    {
      ano: '1891',
      titulo: 'Primeira Constituição Republicana',
      descricao: 'Inspirada nos EUA. Federalismo, presidencialismo, voto universal (masculino).',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Rui Barbosa'],
      consequencias: ['Sistema republicano', 'Separação Igreja-Estado'],
      jaTemMissao: false
    },
    {
      ano: '1891',
      titulo: 'Renúncia de Deodoro',
      descricao: 'Crise política. Deodoro renuncia. Vice Floriano Peixoto assume.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Deodoro da Fonseca', 'Floriano Peixoto'],
      consequencias: ['Floriano assume', 'Tensão política'],
      jaTemMissao: false
    },
    {
      ano: '1891-1894',
      titulo: 'Governo de Floriano Peixoto (Marechal de Ferro)',
      descricao: 'Governo autoritário. Reprime revoltas. Consolida República.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Floriano Peixoto'],
      consequencias: ['República consolidada', 'Autoritarismo'],
      jaTemMissao: false
    },
    {
      ano: '1893-1895',
      titulo: 'Revolta da Armada',
      descricao: 'Marinha se rebela contra Floriano no RJ. Quer volta da monarquia.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Custódio de Melo', 'Saldanha da Gama'],
      consequencias: ['Reprimida', 'República fortalecida'],
      jaTemMissao: false
    },
    {
      ano: '1893-1895',
      titulo: 'Revolução Federalista (RS)',
      descricao: 'Guerra civil no RS. Federalistas vs Republicanos.',
      importancia: 'média',
      categoria: 'Revoltas',
      personagens: ['Gaspar Silveira Martins', 'Júlio de Castilhos'],
      consequencias: ['10 mil mortos', 'Pacificação'],
      jaTemMissao: false
    },
    {
      ano: '1896-1897',
      titulo: 'Guerra de Canudos',
      descricao: 'Comunidade messiânica no sertão da Bahia. Exército massacra população.',
      importancia: 'alta',
      categoria: 'Conflitos',
      personagens: ['Antônio Conselheiro', 'Euclides da Cunha'],
      consequencias: ['25 mil mortos', '"Os Sertões" de Euclides da Cunha'],
      jaTemMissao: false
    },
    {
      ano: '1894-1930',
      titulo: 'Política do Café com Leite',
      descricao: 'Alternância SP (café) e MG (leite) na presidência. Oligarquias no poder.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Prudente de Morais', 'Campos Sales', 'Rodrigues Alves'],
      consequencias: ['Oligarquia cafeeira', 'Exclusão política'],
      jaTemMissao: false
    },
    {
      ano: '1904',
      titulo: 'Revolta da Vacina',
      descricao: 'População do RJ se rebela contra vacinação obrigatória de Oswaldo Cruz.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Oswaldo Cruz', 'Rodrigues Alves', 'Pereira Passos'],
      consequencias: ['Violência', 'Vacinação suspensa temporariamente'],
      jaTemMissao: false
    },
    {
      ano: '1910',
      titulo: 'Revolta da Chibata',
      descricao: 'Marinheiros negros se rebelam contra castigos físicos na Marinha.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['João Cândido (Almirante Negro)'],
      consequencias: ['Fim dos castigos físicos', 'Líderes presos/mortos'],
      jaTemMissao: false
    },
    {
      ano: '1912-1916',
      titulo: 'Guerra do Contestado',
      descricao: 'Conflito entre camponeses e governo em SC/PR. Cunho messiânico.',
      importancia: 'média',
      categoria: 'Conflitos',
      personagens: ['José Maria', 'Monge João Maria'],
      consequencias: ['Milhares de mortos', 'Repressão militar'],
      jaTemMissao: false
    },
    {
      ano: '1917',
      titulo: 'Greve Geral de 1917',
      descricao: 'Operários param São Paulo exigindo melhores condições. Início do movimento operário.',
      importancia: 'alta',
      categoria: 'Social',
      personagens: ['Operários anarquistas'],
      consequencias: ['Consciência operária', 'Direitos trabalhistas'],
      jaTemMissao: false
    },
    {
      ano: '1922',
      titulo: 'Semana de Arte Moderna',
      descricao: 'Movimento cultural rompe com academicismo. Modernismo brasileiro.',
      importancia: 'alta',
      categoria: 'Cultura',
      personagens: ['Mário de Andrade', 'Oswald de Andrade', 'Tarsila do Amaral', 'Villa-Lobos'],
      consequencias: ['Modernismo', 'Identidade cultural brasileira'],
      jaTemMissao: false
    },
    {
      ano: '1922',
      titulo: 'Revolta do Forte de Copacabana (Os 18 do Forte)',
      descricao: 'Militares jovens se rebelam. Início do Tenentismo.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Siqueira Campos', 'Eduardo Gomes'],
      consequencias: ['Tenentismo nasce', 'Questionamento da República Velha'],
      jaTemMissao: false
    },
    {
      ano: '1922',
      titulo: 'Fundação do Partido Comunista Brasileiro (PCB)',
      descricao: 'Primeiro partido comunista do Brasil.',
      importancia: 'média',
      categoria: 'Política',
      personagens: ['Luís Carlos Prestes'],
      consequencias: ['Ideologia comunista', 'Oposição à oligarquia'],
      jaTemMissao: false
    },
    {
      ano: '1924',
      titulo: 'Revolta Paulista de 1924',
      descricao: 'Tenentes ocupam SP por 23 dias. Reprimidos pelo governo.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Isidoro Dias Lopes', 'Miguel Costa'],
      consequencias: ['Fuga para interior', 'Origem da Coluna Prestes'],
      jaTemMissao: false
    },
    {
      ano: '1925-1927',
      titulo: 'Coluna Prestes',
      descricao: 'Marcha de 25 mil km pelo Brasil. Tenentes espalham ideias revolucionárias.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Luís Carlos Prestes (Cavaleiro da Esperança)', 'Miguel Costa'],
      consequencias: ['Propagação de ideias', 'Desestabilização da República Velha'],
      jaTemMissao: false
    },
    {
      ano: '1929',
      titulo: 'Crise de 1929 (Quebra da Bolsa de NY)',
      descricao: 'Crise mundial atinge café brasileiro. Economia entra em colapso.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['Fazendeiros de café'],
      consequencias: ['Crise econômica', 'Descontentamento popular'],
      jaTemMissao: false
    },
    {
      ano: '1930',
      titulo: 'Revolução de 1930',
      descricao: 'Getúlio Vargas derruba República Velha. Fim do Café com Leite.',
      importancia: 'alta',
      categoria: 'Revoluções',
      personagens: ['Getúlio Vargas', 'João Pessoa', 'Oswaldo Aranha'],
      consequencias: ['Fim da República Velha', 'Vargas no poder'],
      jaTemMissao: false
    }
  ]
};

// ========================================
// 8. ERA VARGAS (1930-1945)
// ========================================

export const eraVargas: PeriodoHistorico = {
  id: 'era-vargas',
  nome: '🎖️ Era Vargas',
  anos: '1930-1945',
  cor: '#7c2d12',
  icone: '⚖️',
  resumo: 'Governo Provisório, Constitucional e Estado Novo. Ditadura populista. Trabalhismo.',
  eventos: [
    {
      ano: '1930-1934',
      titulo: 'Governo Provisório',
      descricao: 'Vargas assume sem eleições. Interventores federais nos estados.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Getúlio Vargas'],
      consequencias: ['Centralização', 'Fim das oligarquias estaduais'],
      jaTemMissao: false
    },
    {
      ano: '1932',
      titulo: 'Revolução Constitucionalista',
      descricao: 'São Paulo se rebela exigindo constituição. Guerra civil. SP perde mas ganha constituinte.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['MMDC - Martins, Miragaia, Dráusio, Camargo'],
      consequencias: ['SP derrotado', 'Constituinte convocada'],
      jaTemMissao: false
    },
    {
      ano: '1934',
      titulo: 'Constituição de 1934',
      descricao: 'Segunda constituição republicana. Avanços sociais. Voto feminino.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Getúlio Vargas'],
      consequencias: ['Direitos trabalhistas', 'Voto secreto e feminino'],
      jaTemMissao: false
    },
    {
      ano: '1935',
      titulo: 'Intentona Comunista',
      descricao: 'Tentativa de golpe comunista. Fracassa em 3 dias.',
      importancia: 'alta',
      categoria: 'Revoltas',
      personagens: ['Luís Carlos Prestes', 'Olga Benário'],
      consequencias: ['Repressão comunista', 'Prestes preso', 'Olga deportada'],
      jaTemMissao: false
    },
    {
      ano: '1935',
      titulo: 'Lei de Segurança Nacional',
      descricao: 'Lei anticomunista. Restrição de liberdades. Caminho para ditadura.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Getúlio Vargas'],
      consequencias: ['Autoritarismo', 'Perseguição política'],
      jaTemMissao: false
    },
    {
      ano: '1937',
      titulo: 'Estado Novo - Golpe de Vargas',
      descricao: 'Vargas dá golpe, fecha Congresso. Ditadura inspirada em fascismo.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Getúlio Vargas', 'Francisco Campos'],
      consequencias: ['Ditadura (1937-1945)', 'Censura', 'DIP (propaganda)'],
      jaTemMissao: false
    },
    {
      ano: '1937',
      titulo: 'Plano Cohen (Farsa)',
      descricao: 'Documento falso sobre golpe comunista. Pretexto para o Estado Novo.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Capitão Olímpio Mourão Filho'],
      consequencias: ['Justificativa para ditadura', 'Manipulação política'],
      jaTemMissao: false
    },
    {
      ano: '1938',
      titulo: 'Intentona Integralista',
      descricao: 'Fascistas brasileiros (integralistas) tentam golpe. Fracassam.',
      importancia: 'média',
      categoria: 'Revoltas',
      personagens: ['Plínio Salgado', 'Integralistas'],
      consequencias: ['Repressão aos integralistas', 'Vargas consolida poder'],
      jaTemMissao: false
    },
    {
      ano: '1940',
      titulo: 'Criação da CSN (Companhia Siderúrgica Nacional)',
      descricao: 'Industrialização. Estado desenvolvimentista.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['Getúlio Vargas'],
      consequencias: ['Indústria de base', 'Desenvolvimento econômico'],
      jaTemMissao: false
    },
    {
      ano: '1942',
      titulo: 'Brasil Entra na 2ª Guerra Mundial',
      descricao: 'Brasil se alia aos Aliados. Navios brasileiros torpedeados.',
      importancia: 'alta',
      categoria: 'Guerras',
      personagens: ['Getúlio Vargas'],
      consequencias: ['Participação na guerra', 'FEB na Itália'],
      jaTemMissao: false
    },
    {
      ano: '1943',
      titulo: 'CLT - Consolidação das Leis do Trabalho',
      descricao: 'Código trabalhista. Direitos do trabalhador. Populismo.',
      importancia: 'alta',
      categoria: 'Social',
      personagens: ['Getúlio Vargas'],
      consequencias: ['Direitos trabalhistas', 'Base para trabalhismo'],
      jaTemMissao: false
    },
    {
      ano: '1944',
      titulo: 'FEB na Itália',
      descricao: 'Força Expedicionária Brasileira luta na 2ª Guerra. "A Cobra vai fumar".',
      importancia: 'alta',
      categoria: 'Guerras',
      personagens: ['Marechal Mascarenhas de Moraes'],
      consequencias: ['Vitória aliada', 'Brasil no cenário mundial'],
      jaTemMissao: false
    },
    {
      ano: '1945',
      titulo: 'Queda de Vargas',
      descricao: 'Militares depõem Vargas. Redemocratização. Fim do Estado Novo.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Getúlio Vargas', 'General Góes Monteiro'],
      consequencias: ['Fim da ditadura', 'Eleições diretas'],
      jaTemMissao: false
    }
  ]
};

// ========================================
// 9. REPÚBLICA POPULISTA (1945-1964)
// ========================================

export const republicaPopulista: PeriodoHistorico = {
  id: 'republica-populista',
  nome: '🗳️ República Populista',
  anos: '1945-1964',
  cor: '#3b82f6',
  icone: '🎙️',
  resumo: 'Democracia. Populismo. Vargas volta. JK, Brasília. Jânio e Jango. Crise e golpe.',
  eventos: [
    {
      ano: '1945',
      titulo: 'Governo Provisório de José Linhares',
      descricao: 'Presidente do STF assume provisoriamente.',
      importancia: 'média',
      categoria: 'Política',
      personagens: ['José Linhares'],
      consequencias: ['Transição democrática', 'Eleições convocadas'],
      jaTemMissao: false
    },
    {
      ano: '1946',
      titulo: 'Constituição de 1946',
      descricao: 'Constituição democrática. Liberdades restauradas.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Assembleia Constituinte'],
      consequencias: ['Redemocratização', 'Direitos garantidos'],
      jaTemMissao: false
    },
    {
      ano: '1946-1951',
      titulo: 'Governo Dutra',
      descricao: 'Ex-ministro de Vargas. Conservador. Alinhamento com EUA (Guerra Fria).',
      importancia: 'média',
      categoria: 'Política',
      personagens: ['Eurico Gaspar Dutra'],
      consequencias: ['Anticomunismo', 'PCB na ilegalidade'],
      jaTemMissao: false
    },
    {
      ano: '1951-1954',
      titulo: 'Segundo Governo Vargas (Eleito)',
      descricao: 'Vargas volta eleito. Nacionalismo. Criação da Petrobrás.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Getúlio Vargas'],
      consequencias: ['Petrobrás (1953)', 'Crise política'],
      jaTemMissao: false
    },
    {
      ano: '1953',
      titulo: 'Criação da Petrobrás',
      descricao: '"O petróleo é nosso!". Monopólio estatal do petróleo.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['Getúlio Vargas'],
      consequencias: ['Soberania energética', 'Desenvolvimento'],
      jaTemMissao: false
    },
    {
      ano: '1954',
      titulo: 'Suicídio de Vargas',
      descricao: 'Vargas se suicida em 24/08. Carta-testamento: "Saio da vida para entrar na História".',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Getúlio Vargas', 'Carlos Lacerda'],
      consequencias: ['Comoção nacional', 'Vargas vira mito'],
      jaTemMissao: false
    },
    {
      ano: '1956-1961',
      titulo: 'Governo JK (Juscelino Kubitschek)',
      descricao: '"50 anos em 5". Desenvolvimentismo. Construção de Brasília.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Juscelino Kubitschek', 'Oscar Niemeyer'],
      consequencias: ['Brasília (1960)', 'Indústria automobilística', 'Dívida externa'],
      jaTemMissao: false
    },
    {
      ano: '1960',
      titulo: 'Inauguração de Brasília',
      descricao: 'Nova capital federal. Arquitetura de Niemeyer. Urbanismo de Lúcio Costa.',
      importancia: 'alta',
      categoria: 'Urbanismo',
      personagens: ['JK', 'Oscar Niemeyer', 'Lúcio Costa'],
      consequencias: ['Capital no Centro-Oeste', 'Símbolo de modernidade'],
      jaTemMissao: false
    },
    {
      ano: '1961',
      titulo: 'Governo Jânio Quadros (7 meses)',
      descricao: 'Eleito com recorde de votos. Renuncia após 7 meses: "Forças ocultas".',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Jânio Quadros'],
      consequencias: ['Crise política', 'João Goulart assume'],
      jaTemMissao: false
    },
    {
      ano: '1961-1964',
      titulo: 'Governo João Goulart (Jango)',
      descricao: 'Reformas de base. Nacionalismo. Acusado de comunismo.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['João Goulart', 'Leonel Brizola'],
      consequencias: ['Polarização', 'Crise política', 'Golpe de 1964'],
      jaTemMissao: false
    },
    {
      ano: '1964 (31 de março)',
      titulo: 'Golpe Militar de 1964',
      descricao: 'Militares derrubam Jango. Início da Ditadura Militar.',
      importancia: 'alta',
      categoria: 'Golpes',
      personagens: ['Marechal Castelo Branco', 'Carlos Lacerda', 'Magalhães Pinto'],
      consequencias: ['Ditadura Militar (1964-1985)', 'Fim da democracia'],
      jaTemMissao: false
    }
  ]
};

export const periodosRepublicanos = [republicaVelha, eraVargas, republicaPopulista];
