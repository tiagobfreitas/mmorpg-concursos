/**
 * 📜 LINHA DO TEMPO COMPLETA - PARTE 4 (FINAL)
 * 
 * Ditadura Militar e Nova República (1964-2000)
 */

import { PeriodoHistorico } from './linhaTempoCompletaBrasil';

// ========================================
// 10. DITADURA MILITAR (1964-1985)
// ========================================

export const ditaduraMilitar: PeriodoHistorico = {
  id: 'ditadura-militar',
  nome: '🪖 Ditadura Militar',
  anos: '1964-1985',
  cor: '#1f2937',
  icone: '⚔️',
  resumo: '21 anos de regime militar. Repressão, censura, milagre econômico, tortura, resistência.',
  eventos: [
    {
      ano: '1964-1967',
      titulo: 'Governo Castelo Branco',
      descricao: 'Primeiro presidente militar. "Revolucionário". Atos Institucionais.',
      importancia: 'alta',
      categoria: 'Ditadura',
      personagens: ['Marechal Castelo Branco'],
      consequencias: ['Repressão política', 'Bipartidarismo (ARENA e MDB)'],
      jaTemMissao: false
    },
    {
      ano: '1964',
      titulo: 'AI-1 (Ato Institucional nº 1)',
      descricao: 'Primeiro AI. Cassações políticas. Suspensão de direitos.',
      importancia: 'alta',
      categoria: 'Repressão',
      personagens: ['Militares'],
      consequencias: ['Perseguição política', 'Eleições indiretas'],
      jaTemMissao: false
    },
    {
      ano: '1965',
      titulo: 'AI-2 - Bipartidarismo',
      descricao: 'Extinção dos partidos. Criação de ARENA (governo) e MDB (oposição).',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Castelo Branco'],
      consequencias: ['Fim do pluripartidarismo', 'Oposição controlada'],
      jaTemMissao: false
    },
    {
      ano: '1967',
      titulo: 'Constituição de 1967',
      descricao: 'Constituição autoritária. Concentração de poderes no executivo.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Militares'],
      consequencias: ['Institucionalização da ditadura', 'Menos liberdades'],
      jaTemMissao: false
    },
    {
      ano: '1967-1969',
      titulo: 'Governo Costa e Silva',
      descricao: 'Linha dura. Repressão aumenta. AI-5.',
      importancia: 'alta',
      categoria: 'Ditadura',
      personagens: ['Marechal Costa e Silva'],
      consequencias: ['Endurecimento do regime', 'Anos de chumbo'],
      jaTemMissao: false
    },
    {
      ano: '1968',
      titulo: 'Passeata dos Cem Mil',
      descricao: 'Maior manifestação contra a ditadura no RJ.',
      importancia: 'alta',
      categoria: 'Resistência',
      personagens: ['Estudantes', 'Artistas'],
      consequencias: ['Símbolo de resistência', 'Provoca endurecimento'],
      jaTemMissao: false
    },
    {
      ano: '1968',
      titulo: 'AI-5 (13 de dezembro)',
      descricao: 'Ato mais violento. Fecha Congresso. Censura total. Tortura institucionalizada.',
      importancia: 'alta',
      categoria: 'Repressão',
      personagens: ['Costa e Silva'],
      consequencias: ['Anos de chumbo', 'Terrorismo de Estado', 'Exílios'],
      jaTemMissao: false
    },
    {
      ano: '1969-1974',
      titulo: 'Governo Médici (Anos de Chumbo)',
      descricao: 'Auge da repressão. Tortura, assassinatos, desaparecimentos. "Milagre econômico".',
      importancia: 'alta',
      categoria: 'Ditadura',
      personagens: ['General Médici', 'DOI-CODI'],
      consequencias: ['Repressão máxima', 'Guerrilha urbana', 'Crescimento econômico'],
      jaTemMissao: false
    },
    {
      ano: '1969',
      titulo: 'Sequestro do Embaixador dos EUA',
      descricao: 'Guerrilheiros sequestram embaixador. Trocado por 15 presos políticos.',
      importancia: 'alta',
      categoria: 'Resistência',
      personagens: ['Carlos Marighella', 'MR-8', 'ALN'],
      consequencias: ['Libertação de presos', 'Aumenta repressão'],
      jaTemMissao: false
    },
    {
      ano: '1969',
      titulo: 'Morte de Carlos Marighella',
      descricao: 'Principal guerrilheiro morto em emboscada em SP.',
      importancia: 'alta',
      categoria: 'Repressão',
      personagens: ['Carlos Marighella', 'Sérgio Paranhos Fleury'],
      consequencias: ['Enfraquecimento da guerrilha', 'Mártir da resistência'],
      jaTemMissao: false
    },
    {
      ano: '1970',
      titulo: 'Copa do Mundo de 1970',
      descricao: 'Brasil tricampeão. Ditadura usa futebol para propaganda ("Pra Frente Brasil").',
      importancia: 'média',
      categoria: 'Esporte',
      personagens: ['Pelé', 'Zagallo', 'Médici'],
      consequencias: ['Ufanismo', 'Legitimação da ditadura'],
      jaTemMissao: false
    },
    {
      ano: '1968-1973',
      titulo: 'Milagre Econômico',
      descricao: 'Crescimento de 10% ao ano. "Brasil grande potência". Endividamento externo.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['Delfim Netto'],
      consequencias: ['Crescimento econômico', 'Dívida externa', 'Desigualdade'],
      jaTemMissao: false
    },
    {
      ano: '1972-1975',
      titulo: 'Guerrilha do Araguaia',
      descricao: 'PCdoB cria guerrilha rural no Pará. Exército massacra todos.',
      importancia: 'alta',
      categoria: 'Resistência',
      personagens: ['Maurício Grabois', 'Militares'],
      consequencias: ['Destruição da guerrilha', 'Dezenas de mortos/desaparecidos'],
      jaTemMissao: false
    },
    {
      ano: '1974-1979',
      titulo: 'Governo Geisel - Distensão',
      descricao: '"Abertura lenta, gradual e segura". Início do fim da ditadura.',
      importancia: 'alta',
      categoria: 'Ditadura',
      personagens: ['General Ernesto Geisel'],
      consequencias: ['Processo de abertura', 'Menos censura'],
      jaTemMissao: false
    },
    {
      ano: '1975',
      titulo: 'Morte de Vladimir Herzog',
      descricao: 'Jornalista torturado e morto no DOI-CODI. Versão oficial: suicídio.',
      importancia: 'alta',
      categoria: 'Repressão',
      personagens: ['Vladimir Herzog', 'DOI-CODI/SP'],
      consequencias: ['Comoção nacional', 'Aceleração da abertura'],
      jaTemMissao: false
    },
    {
      ano: '1978',
      titulo: 'Greves do ABC Paulista',
      descricao: 'Movimento sindical ressurge. Lula lidera metalúrgicos.',
      importancia: 'alta',
      categoria: 'Social',
      personagens: ['Luiz Inácio Lula da Silva'],
      consequencias: ['Novo sindicalismo', 'Lula surge politicamente'],
      jaTemMissao: false
    },
    {
      ano: '1979',
      titulo: 'Lei da Anistia',
      descricao: 'Perdão a crimes políticos. Exilados voltam. Torturadores também anistiados.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Geisel', 'Figueiredo'],
      consequencias: ['Volta dos exilados', 'Impunidade para torturadores'],
      jaTemMissao: false
    },
    {
      ano: '1979',
      titulo: 'Fim do Bipartidarismo',
      descricao: 'Pluripartidarismo volta. Surgem PMDB, PT, PDT, PTB, PDS.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['General Figueiredo'],
      consequencias: ['Reorganização partidária', 'Fragmentação da oposição'],
      jaTemMissao: false
    },
    {
      ano: '1980',
      titulo: 'Fundação do PT (Partido dos Trabalhadores)',
      descricao: 'Lula e sindicalistas criam PT. Partido de massas.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Lula', 'Sindicalistas', 'Intelectuais'],
      consequencias: ['Esquerda organizada', 'Nova força política'],
      jaTemMissao: false
    },
    {
      ano: '1984',
      titulo: 'Diretas Já!',
      descricao: 'Maior movimento popular da história. Milhões nas ruas por eleições diretas.',
      importancia: 'alta',
      categoria: 'Democratização',
      personagens: ['Ulysses Guimarães', 'Tancredo Neves', 'Lula'],
      consequencias: ['Emenda Dante de Oliveira rejeitada', 'Pressão por democracia'],
      jaTemMissao: false
    },
    {
      ano: '1985 (15 de janeiro)',
      titulo: 'Eleição de Tancredo Neves (Indireta)',
      descricao: 'Tancredo eleito pelo Colégio Eleitoral. Fim da ditadura.',
      importancia: 'alta',
      categoria: 'Democratização',
      personagens: ['Tancredo Neves', 'José Sarney'],
      consequencias: ['Fim do regime militar', 'Nova República'],
      jaTemMissao: false
    }
  ]
};

// ========================================
// 11. NOVA REPÚBLICA (1985-2000)
// ========================================

export const novaRepublica: PeriodoHistorico = {
  id: 'nova-republica',
  nome: '🗳️ Nova República',
  anos: '1985-2000',
  cor: '#10b981',
  icone: '🆕',
  resumo: 'Redemocratização. Constituição de 1988. Collor, Impeachment, FHC, Real, estabilidade.',
  eventos: [
    {
      ano: '1985',
      titulo: 'Morte de Tancredo Neves',
      descricao: 'Tancredo morre antes de tomar posse. José Sarney assume.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Tancredo Neves', 'José Sarney'],
      consequencias: ['Sarney presidente', 'Comoção nacional'],
      jaTemMissao: false
    },
    {
      ano: '1985-1990',
      titulo: 'Governo José Sarney',
      descricao: 'Transição democrática. Hiperinflação. Planos econômicos fracassados.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['José Sarney'],
      consequencias: ['Constituinte', 'Crise econômica'],
      jaTemMissao: false
    },
    {
      ano: '1986',
      titulo: 'Plano Cruzado',
      descricao: 'Tentativa de controlar inflação. Congelamento de preços. Fracassa.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['Dilson Funaro'],
      consequencias: ['Falha econômica', 'Hiperinflação volta'],
      jaTemMissao: false
    },
    {
      ano: '1987-1988',
      titulo: 'Assembleia Constituinte',
      descricao: 'Elaboração da nova Constituição. "Constituição Cidadã".',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Ulysses Guimarães'],
      consequencias: ['Constituição de 1988', 'Direitos ampliados'],
      jaTemMissao: false
    },
    {
      ano: '1988 (5 de outubro)',
      titulo: 'Constituição de 1988',
      descricao: 'Constituição mais democrática e progressista. Direitos sociais amplos.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Ulysses Guimarães (Presidente da Constituinte)'],
      consequencias: ['Democracia consolidada', 'Estado de Direito', 'Direitos fundamentais'],
      jaTemMissao: false
    },
    {
      ano: '1989',
      titulo: 'Primeira Eleição Direta para Presidente (1989)',
      descricao: 'Após 29 anos, povo vota para presidente. Collor vs Lula (2º turno).',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Fernando Collor', 'Lula'],
      consequencias: ['Collor eleito', 'Democracia consolidada'],
      jaTemMissao: false
    },
    {
      ano: '1990-1992',
      titulo: 'Governo Collor',
      descricao: 'Neoliberalismo. Confisco da poupança. Corrupção. Impeachment.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Fernando Collor', 'PC Farias'],
      consequencias: ['Abertura econômica', 'Escândalo de corrupção'],
      jaTemMissao: false
    },
    {
      ano: '1990',
      titulo: 'Plano Collor - Confisco',
      descricao: 'Confisco de poupança e contas correntes. Tentativa de controlar inflação.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['Zélia Cardoso de Mello'],
      consequencias: ['Trauma econômico', 'Inflação continua'],
      jaTemMissao: false
    },
    {
      ano: '1992',
      titulo: 'Caras Pintadas',
      descricao: 'Movimento estudantil exige impeachment de Collor.',
      importancia: 'alta',
      categoria: 'Social',
      personagens: ['Estudantes'],
      consequencias: ['Pressão popular', 'Impeachment'],
      jaTemMissao: false
    },
    {
      ano: '1992',
      titulo: 'Impeachment de Collor',
      descricao: 'Collor renuncia antes de ser cassado. Itamar Franco assume.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Fernando Collor', 'Itamar Franco'],
      consequencias: ['Democracia funciona', 'Itamar presidente'],
      jaTemMissao: false
    },
    {
      ano: '1992-1994',
      titulo: 'Governo Itamar Franco',
      descricao: 'Transição. Criação do Plano Real.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Itamar Franco', 'Fernando Henrique Cardoso'],
      consequencias: ['Estabilização econômica', 'Plano Real'],
      jaTemMissao: false
    },
    {
      ano: '1994',
      titulo: 'Plano Real',
      descricao: 'FHC (ministro) cria nova moeda. Controle da hiperinflação. Sucesso.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['Fernando Henrique Cardoso'],
      consequencias: ['Fim da hiperinflação', 'Estabilidade monetária'],
      jaTemMissao: false
    },
    {
      ano: '1995-2002',
      titulo: 'Governo FHC (Fernando Henrique Cardoso)',
      descricao: '8 anos (2 mandatos). Privatizações. Estabilidade. Reformas.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['Fernando Henrique Cardoso'],
      consequencias: ['Privatizações', 'Abertura econômica', 'Estabilidade'],
      jaTemMissao: false
    },
    {
      ano: '1996',
      titulo: 'Reeleição Presidencial',
      descricao: 'Emenda permite reeleição. FHC reeleito em 1998.',
      importancia: 'alta',
      categoria: 'Política',
      personagens: ['FHC', 'Congresso'],
      consequencias: ['FHC reeleito (1999-2002)', 'Mudança institucional'],
      jaTemMissao: false
    },
    {
      ano: '1997',
      titulo: 'Privatizações',
      descricao: 'Venda de estatais: Vale, Telebrás, energia elétrica.',
      importancia: 'alta',
      categoria: 'Economia',
      personagens: ['FHC'],
      consequencias: ['Estado menor', 'Polêmica sobre desenvolvimento'],
      jaTemMissao: false
    },
    {
      ano: '1998',
      titulo: 'Crise Econômica Mundial',
      descricao: 'Crise asiática e russa afeta Brasil. Real desvaloriza.',
      importancia: 'média',
      categoria: 'Economia',
      personagens: ['FMI', 'FHC'],
      consequencias: ['Recessão', 'Acordo com FMI'],
      jaTemMissao: false
    },
    {
      ano: '2000',
      titulo: '500 Anos do Brasil',
      descricao: 'Celebração dos 500 anos do descobrimento.',
      importancia: 'média',
      categoria: 'Cultura',
      personagens: ['FHC'],
      consequencias: ['Reflexão histórica', 'Debate sobre colonização'],
      jaTemMissao: false
    }
  ]
};

export const periodosModernos = [ditaduraMilitar, novaRepublica];
