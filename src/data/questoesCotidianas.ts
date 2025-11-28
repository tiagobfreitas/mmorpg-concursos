// Questões baseadas em situações REAIS do dia a dia brasileiro
// Aprender direito de forma prática e divertida!

export interface QuestaoCotidiana {
  id: string;
  materia: string;
  situacao: string; // História contextualizada
  pergunta: string;
  alternativas: {
    letra: 'A' | 'B' | 'C' | 'D' | 'E';
    texto: string;
  }[];
  respostaCorreta: 'A' | 'B' | 'C' | 'D' | 'E';
  explicacao: string;
  baseLegal: string;
  emoji: string;
}

export const questoesCotidianas: QuestaoCotidiana[] = [
  // ========== SITUAÇÕES DE ABORDAGEM POLICIAL ==========
  {
    id: 'cot001',
    materia: 'Direitos Constitucionais',
    emoji: '🚓',
    situacao: 'Você estava voltando para casa de Uber às 23h quando a Polícia Militar fez uma abordagem de rotina. O policial pediu para você descer do carro e revistar sua mochila.',
    pergunta: 'Qual é o seu direito nesta situação?',
    alternativas: [
      { letra: 'A', texto: 'Você é obrigado a sair do carro mesmo sem explicação do motivo' },
      { letra: 'B', texto: 'Você pode recusar a revista sem motivo aparente e pedir a presença de testemunhas' },
      { letra: 'C', texto: 'A polícia pode revistar você a qualquer momento, sem necessidade de justificativa' },
      { letra: 'D', texto: 'Você deve gravar a abordagem, mas isso pode ser considerado desacato' },
      { letra: 'E', texto: 'Você não tem direito de questionar a abordagem' }
    ],
    respostaCorreta: 'B',
    explicacao: 'A Constituição Federal no Art. 5º garante que "ninguém será privado da liberdade ou de seus bens sem o devido processo legal". A abordagem policial deve ter fundada suspeita. Você tem direito de pedir identificação do policial, pode filmar a abordagem e deve ter a revista feita na presença de testemunhas. A abordagem não pode ser humilhante ou discriminatória.',
    baseLegal: 'CF/88 Art. 5º, incisos LIV e LV'
  },
  {
    id: 'cot002',
    materia: 'Direitos Constitucionais',
    emoji: '📱',
    situacao: 'Durante uma abordagem policial, o policial pede para ver as conversas do seu WhatsApp alegando que você está agindo de forma suspeita.',
    pergunta: 'O policial pode obrigar você a desbloquear seu celular?',
    alternativas: [
      { letra: 'A', texto: 'Sim, a polícia pode revistar qualquer dispositivo durante a abordagem' },
      { letra: 'B', texto: 'Não, isso viola seu direito à intimidade e privacidade, sendo necessária ordem judicial' },
      { letra: 'C', texto: 'Sim, se você se recusar será considerado desacato à autoridade' },
      { letra: 'D', texto: 'Depende, se for à noite a polícia tem mais poderes' },
      { letra: 'E', texto: 'Sim, mas apenas para ver as últimas mensagens' }
    ],
    respostaCorreta: 'B',
    explicacao: 'O Art. 5º, X da Constituição Federal protege a intimidade, vida privada, honra e imagem das pessoas. A quebra de sigilo de dados (incluindo celulares) só pode ocorrer mediante ordem judicial. Você tem o direito de se recusar educadamente a desbloquear seu celular sem uma ordem judicial.',
    baseLegal: 'CF/88 Art. 5º, inciso X e XII (inviolabilidade de dados)'
  },

  // ========== SITUAÇÕES DE TRÂNSITO ==========
  {
    id: 'cot003',
    materia: 'Legislação de Trânsito',
    emoji: '🚗',
    situacao: 'Você estava dirigindo pela Avenida Brasil quando um radar registrou que você estava a 90 km/h em uma via de 80 km/h. Chegou uma multa de R$ 195,23 por excesso de velocidade.',
    pergunta: 'Qual a classificação desta infração e quantos pontos você leva na CNH?',
    alternativas: [
      { letra: 'A', texto: 'Infração leve - 3 pontos' },
      { letra: 'B', texto: 'Infração média - 4 pontos' },
      { letra: 'C', texto: 'Infração grave - 5 pontos' },
      { letra: 'D', texto: 'Infração gravíssima - 7 pontos' },
      { letra: 'E', texto: 'Não gera pontos, apenas multa' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Segundo o CTB Art. 218, trafegar com velocidade superior à máxima em até 20% (neste caso 10 km/h acima) é infração MÉDIA, com multa e 4 pontos na CNH. Se fosse entre 20% e 50% acima seria GRAVE (5 pontos). Acima de 50% seria GRAVÍSSIMA (7 pontos) com suspensão do direito de dirigir.',
    baseLegal: 'CTB Art. 218, inciso II'
  },
  {
    id: 'cot004',
    materia: 'Legislação de Trânsito',
    emoji: '🍺',
    situacao: 'Você foi jantar com amigos e tomou 2 latas de cerveja. Ao voltar para casa, foi parado na Lei Seca. O bafômetro deu 0,15 mg/L de álcool (abaixo de 0,34 mg/L).',
    pergunta: 'Qual será a penalidade aplicada?',
    alternativas: [
      { letra: 'A', texto: 'Não haverá penalidade, pois está abaixo do limite de crime' },
      { letra: 'B', texto: 'Multa de R$ 2.934,70, 7 pontos e suspensão da CNH por 12 meses' },
      { letra: 'C', texto: 'Apenas advertência verbal' },
      { letra: 'D', texto: 'Multa leve e 3 pontos na CNH' },
      { letra: 'E', texto: 'Prisão em flagrante por embriaguez ao volante' }
    ],
    respostaCorreta: 'B',
    explicacao: 'A Lei Seca (CTB Art. 165) estabelece que QUALQUER concentração de álcool por litro de sangue (mesmo abaixo de 0,34 mg/L) caracteriza infração gravíssima. Penalidades: multa (x10) de R$ 2.934,70, 7 pontos na CNH, suspensão do direito de dirigir por 12 meses e recolhimento do documento e do veículo. Acima de 0,34 mg/L configura CRIME com detenção de 6 meses a 3 anos.',
    baseLegal: 'CTB Art. 165 e Art. 306 (crime)'
  },
  {
    id: 'cot005',
    materia: 'Legislação de Trânsito',
    emoji: '📞',
    situacao: 'Você está parado no trânsito engarrafado da Linha Vermelha. Enquanto aguarda, pega o celular para responder uma mensagem no WhatsApp. Um agente de trânsito flagra você.',
    pergunta: 'Qual será a penalidade?',
    alternativas: [
      { letra: 'A', texto: 'Não há problema, pois o carro estava parado' },
      { letra: 'B', texto: 'Multa gravíssima de R$ 293,47 e 7 pontos na CNH' },
      { letra: 'C', texto: 'Apenas advertência na primeira vez' },
      { letra: 'D', texto: 'Multa média de R$ 130,16 e 4 pontos' },
      { letra: 'E', texto: 'Apreensão do veículo' }
    ],
    respostaCorreta: 'B',
    explicacao: 'O Art. 252 do CTB proíbe usar telefone celular enquanto dirige ou mesmo com o veículo parado no trânsito (motor ligado). É infração GRAVÍSSIMA: multa de R$ 293,47 e 7 pontos na CNH, além de medida administrativa de retenção do veículo até apresentação de condutor habilitado. Vale para qualquer uso: ligação, mensagem, GPS manual, etc. Apenas viva-voz ou Bluetooth integrado são permitidos.',
    baseLegal: 'CTB Art. 252'
  },
  {
    id: 'cot006',
    materia: 'Legislação de Trânsito',
    emoji: '🚦',
    situacao: 'Você estava com muita pressa e avançou o sinal vermelho em um cruzamento vazio às 2h da madrugada. Uma câmera registrou a infração.',
    pergunta: 'Além da multa e pontos, qual outra penalidade você pode sofrer?',
    alternativas: [
      { letra: 'A', texto: 'Apenas multa de R$ 293,47 e 7 pontos' },
      { letra: 'B', texto: 'Multa, 7 pontos e apreensão da CNH por 6 meses' },
      { letra: 'C', texto: 'Multa, 7 pontos e frequentar curso de reciclagem' },
      { letra: 'D', texto: 'Prisão por colocar vidas em risco' },
      { letra: 'E', texto: 'Perda definitiva da CNH' }
    ],
    respostaCorreta: 'C',
    explicacao: 'Avançar sinal vermelho (CTB Art. 208) é infração GRAVÍSSIMA: multa de R$ 293,47, 7 pontos na CNH. Como medida administrativa complementar, o condutor deve frequentar CURSO DE RECICLAGEM. Além disso, acumular 20 pontos ou mais em 12 meses resulta na suspensão da CNH. Esta infração também configura trânsito perigoso e pode gerar responsabilidade criminal em caso de acidente.',
    baseLegal: 'CTB Art. 208'
  },

  // ========== SITUAÇÕES NO TRABALHO ==========
  {
    id: 'cot007',
    materia: 'Direito do Trabalho',
    emoji: '💼',
    situacao: 'Seu chefe te demitiu sem justa causa após 3 anos de trabalho. Você não cometeu nenhuma falta grave e sempre foi pontual.',
    pergunta: 'Quais verbas rescisórias você TEM DIREITO de receber?',
    alternativas: [
      { letra: 'A', texto: 'Apenas salário proporcional e férias vencidas' },
      { letra: 'B', texto: 'Saldo salário, aviso prévio, férias + 1/3, 13º proporcional, FGTS + 40% de multa' },
      { letra: 'C', texto: 'Somente FGTS e 13º salário' },
      { letra: 'D', texto: 'Nada, pois a empresa pode demitir quando quiser' },
      { letra: 'E', texto: 'Apenas FGTS sem a multa de 40%' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Na demissão SEM justa causa, o trabalhador tem direito a: 1) Saldo de salário dos dias trabalhados, 2) Aviso prévio (30 dias trabalhados ou indenizados), 3) Férias vencidas + 1/3 constitucional, 4) Férias proporcionais + 1/3, 5) 13º salário proporcional, 6) Saque do FGTS com multa de 40%, 7) Seguro-desemprego (se preencher requisitos). O empregado pode sacar o FGTS e se inscrever no seguro-desemprego.',
    baseLegal: 'CLT Art. 477 e CF/88 Art. 7º, I e III'
  },
  {
    id: 'cot008',
    materia: 'Direito Previdenciário',
    emoji: '🏥',
    situacao: 'Você trabalha como entregador e sofreu um acidente de moto a caminho de fazer uma entrega. Quebrou a perna e ficará 3 meses sem trabalhar.',
    pergunta: 'Que benefício você deve solicitar ao INSS?',
    alternativas: [
      { letra: 'A', texto: 'Auxílio-doença comum (B31)' },
      { letra: 'B', texto: 'Auxílio-acidente (B94)' },
      { letra: 'C', texto: 'Auxílio por incapacidade temporária acidentário (B91)' },
      { letra: 'D', texto: 'Aposentadoria por invalidez' },
      { letra: 'E', texto: 'Nenhum, pois foi acidente de trabalho' }
    ],
    respostaCorreta: 'C',
    explicacao: 'Como o acidente ocorreu durante o trabalho (trajeto incluído), caracteriza ACIDENTE DE TRABALHO. O benefício correto é o Auxílio por Incapacidade Temporária ACIDENTÁRIO (antigo auxílio-doença acidentário B91). Vantagens: 1) Sem carência mínima, 2) Estabilidade de 12 meses após volta ao trabalho, 3) Recolhimento do FGTS durante afastamento, 4) Valor de 91% do salário-de-benefício. É necessário CAT (Comunicação de Acidente de Trabalho) emitida pela empresa.',
    baseLegal: 'Lei 8.213/91 Art. 19 e 20'
  },
  {
    id: 'cot009',
    materia: 'Direito Previdenciário',
    emoji: '👴',
    situacao: 'Seu pai tem 65 anos, trabalhou 25 anos com carteira assinada, mas nunca ganhou muito. Está desempregado e sem renda. Ele não completou o tempo de contribuição para aposentadoria.',
    pergunta: 'Ele pode receber algum benefício do INSS?',
    alternativas: [
      { letra: 'A', texto: 'Não, pois não completou 30 anos de contribuição' },
      { letra: 'B', texto: 'Sim, aposentadoria por idade aos 65 anos com 15 anos de contribuição (homem)' },
      { letra: 'C', texto: 'Apenas se continuar contribuindo até completar 35 anos' },
      { letra: 'D', texto: 'Sim, mas apenas aposentadoria com valor mínimo' },
      { letra: 'E', texto: 'Não tem direito a nenhum benefício' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Seu pai tem direito à APOSENTADORIA POR IDADE! Requisitos: Homem com 65 anos + 15 anos de contribuição (180 meses) ou Mulher com 62 anos + 15 anos de contribuição. Como ele trabalhou 25 anos, já preencheu a carência. O valor será calculado com base em 60% da média de todos os salários + 2% por ano acima de 20 anos de contribuição. Portanto: 60% + 10% (5 anos extras) = 70% da média. Melhor que ficar sem renda!',
    baseLegal: 'EC 103/2019 (Reforma da Previdência) e Lei 8.213/91 Art. 48'
  },

  // ========== SITUAÇÕES DE CONSUMO ==========
  {
    id: 'cot010',
    materia: 'Direito do Consumidor',
    emoji: '📱',
    situacao: 'Você comprou um celular novo por R$ 3.500,00. Após 20 dias, a tela parou de funcionar sem que você tivesse derrubado. A loja se recusa a trocar alegando mau uso.',
    pergunta: 'Quais são seus direitos?',
    alternativas: [
      { letra: 'A', texto: 'Nada, pois passou dos 7 dias de arrependimento' },
      { letra: 'B', texto: 'A loja tem 30 dias para consertar o produto' },
      { letra: 'C', texto: 'Você pode exigir troca imediata, devolução do dinheiro ou abatimento do preço' },
      { letra: 'D', texto: 'Deve acionar a fabricante, não a loja' },
      { letra: 'E', texto: 'Apenas conserto sem possibilidade de troca' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Produto com VÍCIO (defeito) tem garantia legal de 90 dias (produtos duráveis como celular). O fornecedor tem 30 dias para consertar. Após esse prazo SEM solução, você pode escolher: 1) Substituição por outro produto, 2) Devolução do dinheiro corrigido, 3) Abatimento proporcional do preço. O direito de arrependimento (7 dias) é diferente e vale apenas para compras ONLINE. Como foi defeito de fabricação, você está coberto pela garantia legal + garantia contratual (se houver).',
    baseLegal: 'CDC Art. 18 e 26, II'
  },
  {
    id: 'cot011',
    materia: 'Direito do Consumidor',
    emoji: '🛒',
    situacao: 'Você comprou um sofá online por R$ 2.800,00. Quando chegou, não gostou da cor e do tamanho. Já se passaram 5 dias da entrega.',
    pergunta: 'Você pode devolver e pedir reembolso?',
    alternativas: [
      { letra: 'A', texto: 'Não, pois comprou e tem que ficar com o produto' },
      { letra: 'B', texto: 'Sim, tem direito de arrependimento em até 7 dias a contar do recebimento' },
      { letra: 'C', texto: 'Apenas se o produto tiver defeito' },
      { letra: 'D', texto: 'Sim, mas paga frete de devolução' },
      { letra: 'E', texto: 'Pode trocar mas não pode pedir dinheiro de volta' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Compras ONLINE, por telefone ou fora do estabelecimento comercial têm direito de ARREPENDIMENTO (CDC Art. 49). Você tem 7 DIAS CORRIDOS a partir do recebimento para desistir da compra SEM precisar justificar. O vendedor deve devolver TODO o valor pago (incluindo frete) em até 7 dias. Mesmo que o produto esteja perfeito, você pode devolver. ATENÇÃO: Este direito NÃO vale para compras em lojas físicas (apenas se tiver defeito).',
    baseLegal: 'CDC Art. 49'
  },
  {
    id: 'cot012',
    materia: 'Direito do Consumidor',
    emoji: '🏦',
    situacao: 'Seu nome foi negativado no SPC/Serasa por uma dívida de R$ 450,00 que você não reconhece. Descobriu ao tentar fazer um financiamento que foi negado.',
    pergunta: 'O que você pode fazer?',
    alternativas: [
      { letra: 'A', texto: 'Deve pagar para depois contestar' },
      { letra: 'B', texto: 'Nada, negativação é irreversível' },
      { letra: 'C', texto: 'Contestar a dívida, exigir baixa imediata e pode processar por danos morais' },
      { letra: 'D', texto: 'Aguardar 5 anos para prescrição' },
      { letra: 'E', texto: 'Apenas negociar desconto' }
    ],
    respostaCorreta: 'C',
    explicacao: 'Negativação INDEVIDA gera dano moral! Você deve: 1) Contestar formalmente junto ao credor, 2) Abrir reclamação no Procon ou consumidor.gov.br, 3) Exigir comprovação da dívida, 4) Se não comprovada, exigir baixa IMEDIATA. Caso o credor não retire em até 5 dias, você pode processar por DANOS MORAIS (CDC Art. 42 e 43). O fornecedor deve provar que você foi comunicado ANTES da negativação. Valor de indenização varia de R$ 5.000 a R$ 15.000 em média.',
    baseLegal: 'CDC Art. 42 e 43 + Súmula 385 STJ'
  },

  // ========== SITUAÇÕES CONSTITUCIONAIS ==========
  {
    id: 'cot013',
    materia: 'Direitos Constitucionais',
    emoji: '🏠',
    situacao: 'São 10h da manhã. Policiais civis batem na sua porta com um mandado de busca e apreensão expedido por um juiz. Você está sozinho em casa.',
    pergunta: 'A polícia pode entrar na sua casa?',
    alternativas: [
      { letra: 'A', texto: 'Não, casa é inviolável em qualquer situação' },
      { letra: 'B', texto: 'Sim, durante o dia (6h às 18h) com mandado judicial' },
      { letra: 'C', texto: 'Sim, polícia pode entrar a qualquer hora' },
      { letra: 'D', texto: 'Não, precisa de testemunhas' },
      { letra: 'E', texto: 'Sim, mesmo à noite se tiver mandado' }
    ],
    respostaCorreta: 'B',
    explicacao: 'A CF/88 Art. 5º, XI garante a inviolabilidade do domicílio. A polícia SÓ PODE ENTRAR: 1) Com consentimento do morador, 2) Em flagrante delito, 3) Para prestar socorro, 4) Com mandado judicial DURANTE O DIA (6h às 18h). Mandado à NOITE é NULO. "Casa" inclui: residência, escritório, consultório, quarto de hotel ocupado, trailer, barraco, etc. Você pode pedir para ver o mandado, conferir se está no seu nome e endereço correto, e acompanhar a busca.',
    baseLegal: 'CF/88 Art. 5º, XI'
  },
  {
    id: 'cot014',
    materia: 'Direitos Constitucionais',
    emoji: '✊',
    situacao: 'Você foi preso em flagrante por furto (acusação falsa). Na delegacia, o delegado diz que você vai ficar preso até o julgamento e que não tem direito a advogado agora.',
    pergunta: 'Quais são seus direitos imediatos?',
    alternativas: [
      { letra: 'A', texto: 'Apenas ficar em silêncio' },
      { letra: 'B', texto: 'Direito a advogado, comunicar família, permanecer em silêncio, assistência judiciária gratuita' },
      { letra: 'C', texto: 'Deve responder todas as perguntas' },
      { letra: 'D', texto: 'Só terá advogado na audiência' },
      { letra: 'E', texto: 'Não pode ligar para ninguém' }
    ],
    respostaCorreta: 'B',
    explicacao: 'A CF/88 Art. 5º, LXIII e LXII garantem direitos fundamentais ao PRESO: 1) Permanecer em SILÊNCIO, 2) Assistência de ADVOGADO (ou defensor público), 3) Comunicação IMEDIATA à família ou pessoa indicada, 4) Ser informado dos direitos, 5) Assistência judiciária GRATUITA se não tiver condições, 6) Não ser torturado, 7) Prisão relaxada se ilegal. Na audiência de custódia (até 24h), o juiz pode relaxar a prisão, converter em preventiva ou conceder liberdade.',
    baseLegal: 'CF/88 Art. 5º, LXII e LXIII'
  },
  {
    id: 'cot015',
    materia: 'Direitos Constitucionais',
    emoji: '🗳️',
    situacao: 'Você tem 17 anos e quer votar nas próximas eleições. Seu amigo disse que você não pode porque é menor de idade.',
    pergunta: 'Você pode votar?',
    alternativas: [
      { letra: 'A', texto: 'Não, apenas com 18 anos' },
      { letra: 'B', texto: 'Sim, voto é facultativo entre 16 e 18 anos' },
      { letra: 'C', texto: 'Não, precisa ser emancipado' },
      { letra: 'D', texto: 'Sim, mas só para presidente' },
      { letra: 'E', texto: 'Sim, mas voto não vale' }
    ],
    respostaCorreta: 'B',
    explicacao: 'A CF/88 Art. 14 estabelece que o voto é: OBRIGATÓRIO → maiores de 18 anos e menores de 70 anos. FACULTATIVO → 16 e 17 anos, maiores de 70 anos e analfabetos. Você PODE votar aos 17 anos, mas não é obrigado. Para votar, precisa fazer o título de eleitor no Cartório Eleitoral (ou pelo e-Título). Pode votar para vereador, prefeito, deputado, senador, governador e presidente. Não pode ser candidato antes dos 18 anos.',
    baseLegal: 'CF/88 Art. 14, § 1º, II, c'
  },

  // ========== MAIS SITUAÇÕES DE TRÂNSITO ==========
  {
    id: 'cot016',
    materia: 'Legislação de Trânsito',
    emoji: '👶',
    situacao: 'Você está levando seu filho de 6 anos na escola. Ele pede para ir no banco da frente. Você coloca a cadeirinha no banco do passageiro.',
    pergunta: 'Isso está correto? Qual a penalidade se estiver errado?',
    alternativas: [
      { letra: 'A', texto: 'Está correto, desde que use cadeirinha' },
      { letra: 'B', texto: 'Errado! Criança até 10 anos só no banco traseiro. Multa gravíssima e 7 pontos' },
      { letra: 'C', texto: 'Está correto se desligar o airbag' },
      { letra: 'D', texto: 'Errado mas não há penalidade' },
      { letra: 'E', texto: 'Correto para crianças acima de 4 anos' }
    ],
    respostaCorreta: 'B',
    explicacao: 'O CTB Art. 168 determina: crianças até 10 ANOS devem ser transportadas no BANCO TRASEIRO usando o dispositivo adequado: até 1 ano → bebê conforto (de costas), 1 a 4 anos → cadeirinha, 4 a 7,5 anos → assento de elevação, 7,5 a 10 anos → cinto de segurança traseiro. Infração GRAVÍSSIMA: multa de R$ 293,47, 7 pontos na CNH e retenção do veículo até regularização. Único caso de criança na frente: carro sem banco traseiro (picape cabine simples).',
    baseLegal: 'CTB Art. 168 e Resolução 819/2021 CONTRAN'
  },
  {
    id: 'cot017',
    materia: 'Legislação de Trânsito',
    emoji: '🐕',
    situacao: 'Seu cachorro adora passear de carro. Você coloca ele solto no banco traseiro para ir ao pet shop.',
    pergunta: 'Isso está correto segundo o CTB?',
    alternativas: [
      { letra: 'A', texto: 'Está correto, animais podem ir soltos no carro' },
      { letra: 'B', texto: 'Errado! Animal deve ir preso em caixa de transporte ou cinto apropriado. Multa grave' },
      { letra: 'C', texto: 'Correto se for no banco traseiro' },
      { letra: 'D', texto: 'Errado apenas se atrapalhar o motorista' },
      { letra: 'E', texto: 'Não há regra sobre animais no CTB' }
    ],
    respostaCorreta: 'B',
    explicacao: 'CTB Art. 169 proíbe transportar pessoas, animais ou objetos que interfiram na direção do veículo. Animal SOLTO pode causar acidentes ao pular no motorista, latir, etc. Deve ir: 1) Em caixa de transporte adequada no banco traseiro ou porta-malas, 2) Preso com cinto de segurança apropriado para pets. Infração GRAVE: multa de R$ 195,23 e 5 pontos na CNH. Além disso, protege o próprio animal em caso de freada brusca ou acidente.',
    baseLegal: 'CTB Art. 169'
  },
  {
    id: 'cot018',
    materia: 'Legislação de Trânsito',
    emoji: '⛽',
    situacao: 'Você parou no posto para abastecer. Enquanto o frentista coloca gasolina, você fica dentro do carro mexendo no celular com o motor ligado.',
    pergunta: 'Há algum problema nisso?',
    alternativas: [
      { letra: 'A', texto: 'Não há problema algum' },
      { letra: 'B', texto: 'Sim, é proibido ficar no veículo durante abastecimento e com motor ligado. Risco de explosão' },
      { letra: 'C', texto: 'Problema apenas se for fumando' },
      { letra: 'D', texto: 'Só é proibido em posto de GNV' },
      { letra: 'E', texto: 'Depende do posto' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Durante o abastecimento: 1) Motor deve estar DESLIGADO, 2) Passageiros devem SAIR do veículo, 3) Proibido fumar ou usar celular próximo à bomba (faísca elétrica), 4) Proibido abastecer com criança no colo. Justificativa: vapores de combustível são inflamáveis e podem causar EXPLOSÃO. Celular pode gerar faísca. Não é infração do CTB, mas Norma Técnica da ANP e dos Bombeiros. Posto pode ser multado. Em alguns estados, também gera multa ao motorista.',
    baseLegal: 'Norma ANP e Corpo de Bombeiros'
  },

  // ========== SITUAÇÕES ADMINISTRATIVAS ==========
  {
    id: 'cot019',
    materia: 'Direito Administrativo',
    emoji: '🏛️',
    situacao: 'Você foi aprovado em concurso público municipal, tomou posse e está no estágio probatório de 3 anos. No 2º ano, o prefeito decide te demitir sem motivo aparente.',
    pergunta: 'Isso é possível?',
    alternativas: [
      { letra: 'A', texto: 'Sim, servidor em estágio probatório pode ser demitido sem justificativa' },
      { letra: 'B', texto: 'Não! Durante estágio probatório há avaliação, mas demissão exige processo administrativo' },
      { letra: 'C', texto: 'Sim, estágio probatório não dá estabilidade' },
      { letra: 'D', texto: 'Depende se for cargo comissionado' },
      { letra: 'E', texto: 'Prefeito pode demitir qualquer servidor' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Durante o ESTÁGIO PROBATÓRIO (3 anos), o servidor ainda não tem estabilidade, MAS não pode ser demitido arbitrariamente! É necessário: 1) Processo administrativo formal, 2) Avaliação de desempenho negativa em critérios objetivos (assiduidade, disciplina, eficiência, responsabilidade, produtividade), 3) Contraditório e ampla defesa (CF/88 Art. 5º, LV), 4) Decisão fundamentada. Demissão sem processo é NULA e gera reintegração + indenização.',
    baseLegal: 'CF/88 Art. 41 e Lei 8.112/90 Art. 20'
  },
  {
    id: 'cot020',
    materia: 'Direito Administrativo',
    emoji: '📄',
    situacao: 'Você precisa de uma certidão na prefeitura. O atendente diz que só pode entregar em 60 dias úteis pois tem muita demanda.',
    pergunta: 'Esse prazo está correto?',
    alternativas: [
      { letra: 'A', texto: 'Sim, prefeitura pode definir qualquer prazo' },
      { letra: 'B', texto: 'Não! Certidões devem ser fornecidas em até 15 dias corridos no máximo' },
      { letra: 'C', texto: 'Depende do tipo de certidão' },
      { letra: 'D', texto: 'Sim, 60 dias é prazo legal' },
      { letra: 'E', texto: 'Certidão só mediante pagamento de taxa' }
    ],
    respostaCorreta: 'B',
    explicacao: 'A CF/88 Art. 5º, XXXIV garante o direito de obter CERTIDÕES de repartições públicas para defesa de direitos. A Lei 9.051/95 estabelece prazo MÁXIMO de 15 DIAS CORRIDOS para expedição. Se ultrapassar, você pode: 1) Fazer reclamação formal, 2) Entrar com MANDADO DE SEGURANÇA (ordem judicial), 3) Servidor responsável pode responder por improbidade administrativa. Certidões são GRATUITAS quando para defesa de direitos. Pode cobrar taxa apenas para fins comerciais.',
    baseLegal: 'CF/88 Art. 5º, XXXIV e Lei 9.051/95'
  },

  // ========== SITUAÇÕES DE DIREITO PENAL ==========
  {
    id: 'cot021',
    materia: 'Direito Penal',
    emoji: '🎒',
    situacao: 'Você esqueceu sua mochila no ônibus com seu notebook dentro. No dia seguinte, o cobrador achou e ao invés de devolver, vendeu para um colega por R$ 500.',
    pergunta: 'Qual crime o cobrador cometeu?',
    alternativas: [
      { letra: 'A', texto: 'Furto' },
      { letra: 'B', texto: 'Roubo' },
      { letra: 'C', texto: 'Apropriação indébita (pegou coisa alheia que estava em sua posse)' },
      { letra: 'D', texto: 'Receptação' },
      { letra: 'E', texto: 'Não é crime, foi achado perdido' }
    ],
    respostaCorreta: 'C',
    explicacao: 'APROPRIAÇÃO INDÉBITA (CP Art. 168): "Apropriar-se de coisa alheia móvel de que tem a posse ou detenção". Diferenças: FURTO → pegar coisa de outra pessoa, ROUBO → furto com violência/ameaça, APROPRIAÇÃO → já tinha a coisa na mão legitimamente e se apropria. No caso, o cobrador ACHOU (posse legítima) mas deveria devolver ao passageiro ou à empresa. Ao vender, APROPRIOU-SE. Pena: 1 a 4 anos + multa. O comprador pode responder por RECEPTAÇÃO.',
    baseLegal: 'Código Penal Art. 168'
  },
  {
    id: 'cot022',
    materia: 'Direito Penal',
    emoji: '💳',
    situacao: 'Você achou um cartão de crédito na rua com senha anotada atrás. Gastou R$ 800 em compras antes do dono bloquear.',
    pergunta: 'Qual crime você cometeu e qual a pena?',
    alternativas: [
      { letra: 'A', texto: 'Furto mediante fraude - 2 a 8 anos' },
      { letra: 'B', texto: 'Estelionato - 1 a 5 anos + multa' },
      { letra: 'C', texto: 'Apropriação indébita - 1 a 4 anos' },
      { letra: 'D', texto: 'Não é crime, cartão estava perdido' },
      { letra: 'E', texto: 'Furto simples - 1 a 4 anos' }
    ],
    respostaCorreta: 'B',
    explicacao: 'ESTELIONATO (CP Art. 171): "Obter vantagem ilícita, em prejuízo alheio, induzindo ou mantendo alguém em erro, mediante artifício, ardil ou qualquer meio fraudulento". Usar cartão achado é FRAUDE pois o sistema pensa que é o dono. Não é furto pois não houve subtração física de dinheiro, mas ENGANO do sistema. Pena: 1 a 5 anos + multa. Modalidades: cheque falso, nota fria, golpe do bilhete premiado, falsidade de identidade para obter crédito. Agravante: estelionato contra idoso → pena aumentada.',
    baseLegal: 'Código Penal Art. 171'
  },

  // ========== SITUAÇÕES DE VIZINHANÇA ==========
  {
    id: 'cot023',
    materia: 'Direito Civil',
    emoji: '🔊',
    situacao: 'Seu vizinho faz festas todos os fins de semana com som alto até 4h da manhã. Você já reclamou 5 vezes mas ele não diminui o volume.',
    pergunta: 'O que você pode fazer legalmente?',
    alternativas: [
      { letra: 'A', texto: 'Nada, casa dele, problema dele' },
      { letra: 'B', texto: 'Chamar polícia (perturbação do sossego - contravenção penal) e processar por danos morais' },
      { letra: 'C', texto: 'Apenas reclamar com síndico' },
      { letra: 'D', texto: 'Fazer igual para se vingar' },
      { letra: 'E', texto: 'Mudar de casa' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Som alto em horário de descanso (22h às 7h) é CRIME: Lei de Contravenções Penais Art. 42 "perturbar o sossego alheio". Pena: prisão simples de 15 dias a 3 meses ou multa. Você deve: 1) Chamar Polícia Militar (registrar ocorrência), 2) Reunir provas (vídeos, testemunhas, medição de decibéis), 3) Fazer Boletim de Ocorrência, 4) Processar cível por DANOS MORAIS (pode ganhar R$ 5.000 a R$ 20.000), 5) Se for condomínio, multa condominial. Prefeitura também pode autuar por poluição sonora.',
    baseLegal: 'Lei Contravenções Penais Art. 42 e CC Art. 1.277'
  },
  {
    id: 'cot024',
    materia: 'Direito Civil',
    emoji: '🌳',
    situacao: 'A árvore do seu vizinho cresceu e os galhos invadiram seu quintal, quebrando telhas e entupindo calha.',
    pergunta: 'O que você pode fazer?',
    alternativas: [
      { letra: 'A', texto: 'Cortar toda a árvore do vizinho' },
      { letra: 'B', texto: 'Nada, árvore é dele' },
      { letra: 'C', texto: 'Pode cortar os galhos que invadem sua propriedade e cobrar danos causados' },
      { letra: 'D', texto: 'Apenas pedir para ele cortar' },
      { letra: 'E', texto: 'Denunciar para prefeitura' }
    ],
    respostaCorreta: 'C',
    explicacao: 'Código Civil Art. 1.282: Você pode CORTAR os galhos e raízes que ultrapassem a divisa do seu terreno. Não precisa autorização do vizinho. Importante: 1) Só pode cortar o que invade SEU terreno, 2) Se árvore causou danos (telhas, calha), pode cobrar INDENIZAÇÃO, 3) Se árvore representa risco de queda, pode pedir judicialmente que vizinho retire, 4) Frutas que caem no seu quintal são suas. Dica: tente resolver amigavelmente primeiro, depois parta para medidas legais.',
    baseLegal: 'Código Civil Art. 1.282'
  },

  // ========== SITUAÇÕES DE FAMÍLIA ==========
  {
    id: 'cot025',
    materia: 'Direito de Família',
    emoji: '👶',
    situacao: 'Você se separou da mãe do seu filho de 5 anos. Ela não deixa você ver a criança há 3 meses, dizendo que você não paga pensão em dia.',
    pergunta: 'Ela pode impedir a visitação por falta de pagamento?',
    alternativas: [
      { letra: 'A', texto: 'Sim, sem pensão não há visitação' },
      { letra: 'B', texto: 'Não! Direito de convivência é INDEPENDENTE da pensão. Ela pode ser processada' },
      { letra: 'C', texto: 'Depende do valor da pensão' },
      { letra: 'D', texto: 'Sim, até pagar a pensão atrasada' },
      { letra: 'E', texto: 'Pode impedir por 3 meses' }
    ],
    respostaCorreta: 'B',
    explicacao: 'O direito de CONVIVÊNCIA FAMILIAR (visitas) é INDEPENDENTE do pagamento de pensão! CF/88 Art. 227 e ECA garantem que a criança tem DIREITO ao convívio com ambos os pais. Impedir visitas é ALIENAÇÃO PARENTAL (Lei 12.318/2010), podendo gerar: 1) Multa para quem impede, 2) Inversão da guarda, 3) Suspensão ou perda do poder familiar, 4) Dano moral. Pensão atrasada resolve-se por execução de alimentos (pode prender por até 3 meses), mas NUNCA impedindo visitas.',
    baseLegal: 'CF/88 Art. 227 e Lei 12.318/2010 (Alienação Parental)'
  },
  {
    id: 'cot026',
    materia: 'Direito de Família',
    emoji: '💰',
    situacao: 'Você está desempregado há 4 meses e não consegue pagar a pensão alimentícia de R$ 800. Tem medo de ser preso.',
    pergunta: 'O que você deve fazer?',
    alternativas: [
      { letra: 'A', texto: 'Aguardar conseguir emprego' },
      { letra: 'B', texto: 'Entrar com ação de REVISÃO de alimentos IMEDIATAMENTE para reduzir o valor' },
      { letra: 'C', texto: 'Parar de pagar até arranjar emprego' },
      { letra: 'D', texto: 'Pedir para mãe do filho pagar' },
      { letra: 'E', texto: 'Não há solução, será preso' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Desemprego/redução de renda permite REVISÃO de alimentos! Você DEVE entrar com ação de EXONERAÇÃO ou REVISÃO para reduzir o valor. Fundamento: pensão deve ser proporcional às suas POSSIBILIDADES atuais. Importante: 1) Entre com ação IMEDIATAMENTE (não espere), 2) Comprove desemprego (carteira, rescisão, CTPS), 3) Mesmo desempregado, deve pagar algo (mesmo R$ 200), 4) Se for executado, pode ser PRESO por até 3 meses (prisão civil). Revisão pode reduzir de R$ 800 para R$ 300, por exemplo.',
    baseLegal: 'CC Art. 1.699 e Lei 5.478/68'
  },

  // ========== SITUAÇÕES DE DOCUMENTOS ==========
  {
    id: 'cot027',
    materia: 'Direitos Constitucionais',
    emoji: '🪪',
    situacao: 'Você perdeu seu RG. Foi ao Poupatempo tirar 2ª via, mas disseram que demorará 45 dias e cobraram R$ 85.',
    pergunta: 'Isso está correto?',
    alternativas: [
      { letra: 'A', texto: 'Sim, 2ª via sempre é paga e demora' },
      { letra: 'B', texto: 'Não! A 1ª e a 2ª via do RG são GRATUITAS. Prazo médio: 10 a 15 dias' },
      { letra: 'C', texto: 'Primeira via é grátis, 2ª é paga' },
      { letra: 'D', texto: 'Depende do estado' },
      { letra: 'E', texto: 'É grátis apenas para desempregados' }
    ],
    respostaCorreta: 'B',
    explicacao: 'PRIMEIRA E SEGUNDA VIA do RG são GRATUITAS em todo Brasil! Lei 12.962/2014 garante gratuidade. Cobrança indevida é ILEGAL. A partir da 3ª via pode haver cobrança em alguns estados. Prazo: varia por estado, mas geralmente 10 a 30 dias. Atenção: você NÃO precisa pagar nem na 1ª nem na 2ª via, independente do motivo (perda, roubo, dano). Se cobrarem, exija isenção ou denuncie ao Procon. RG é direito básico do cidadão!',
    baseLegal: 'Lei 12.962/2014'
  },
  {
    id: 'cot028',
    materia: 'Legislação de Trânsito',
    emoji: '📋',
    situacao: 'Você foi parado em blitz. Esqueceu a CNH em casa, mas tem foto dela no celular. O policial quer apreender seu carro.',
    pergunta: 'Ele pode apreender o veículo?',
    alternativas: [
      { letra: 'A', texto: 'Sim, dirigir sem CNH em mãos gera apreensão do veículo' },
      { letra: 'B', texto: 'Não! CNH Digital vale e também pode apresentar documento físico em até 24h no Detran' },
      { letra: 'C', texto: 'Foto não vale, veículo será apreendido' },
      { letra: 'D', texto: 'Depende do estado' },
      { letra: 'E', texto: 'Apenas multa, sem apreensão' }
    ],
    respostaCorreta: 'B',
    explicacao: 'CTB foi atualizado! Você pode: 1) Apresentar CNH DIGITAL pelo app Carteira Digital de Trânsito (tem mesma validade), 2) Se não tiver CNH digital, pode apresentar documento físico em até 24h em qualquer unidade de fiscalização, 3) Se não apresentar em 24h, aí sim: multa GRAVÍSSIMA de R$ 293,47, 7 pontos e apreensão do veículo. ATENÇÃO: isso só vale para esquecimento. Se for CASSADA, SUSPENSA ou NUNCA TEVE CNH, apreende na hora!',
    baseLegal: 'CTB Art. 232 e Lei 13.744/2018'
  },

  // ========== SITUAÇÕES DE TRABALHO ==========
  {
    id: 'cot029',
    materia: 'Direito do Trabalho',
    emoji: '⏰',
    situacao: 'Seu chefe te obriga a trabalhar 10 horas por dia sem pagar hora extra, dizendo que você é assalariado e não tem direito.',
    pergunta: 'Isso está correto?',
    alternativas: [
      { letra: 'A', texto: 'Sim, salário mensal não dá direito a hora extra' },
      { letra: 'B', texto: 'Não! Jornada máxima é 8h/dia. Hora extra paga no mínimo 50% a mais (1ª e 2ª hora)' },
      { letra: 'C', texto: 'Depende do salário' },
      { letra: 'D', texto: 'Cargo de confiança não tem hora extra' },
      { letra: 'E', texto: 'Só tem hora extra quem bate ponto' }
    ],
    respostaCorreta: 'B',
    explicacao: 'CF/88 Art. 7º, XIII: jornada MÁXIMA de 8 horas/dia e 44 horas/semana. Horas EXTRAS devem ser pagas com acréscimo de NO MÍNIMO 50% (primeiras 2 horas) e 100% (domingos e feriados). Exceções sem hora extra: 1) Cargo de confiança com salário 40% maior, 2) Trabalho externo sem controle de jornada. Se seu chefe não paga, você pode: 1) Fazer reclamação na empresa, 2) Denunciar ao Ministério do Trabalho, 3) Entrar na Justiça do Trabalho (pode receber tudo retroativo até 5 anos).',
    baseLegal: 'CF/88 Art. 7º, XIII e CLT Art. 59'
  },
  {
    id: 'cot030',
    materia: 'Direito do Trabalho',
    emoji: '🤰',
    situacao: 'Você está grávida de 3 meses. Contou para seu chefe e ele te demitiu no dia seguinte dizendo que não pode ter grávida na equipe.',
    pergunta: 'Essa demissão é válida?',
    alternativas: [
      { letra: 'A', texto: 'Sim, empresa pode demitir qualquer funcionário' },
      { letra: 'B', texto: 'Não! Gestante tem estabilidade desde confirmação da gravidez até 5 meses após o parto' },
      { letra: 'C', texto: 'Apenas se for contrato por prazo determinado' },
      { letra: 'D', texto: 'Depende do tempo de empresa' },
      { letra: 'E', texto: 'Estabilidade só após 1 ano de empresa' }
    ],
    respostaCorreta: 'B',
    explicacao: 'CF/88 Art. 10 (ADCT) garante ESTABILIDADE à gestante desde a CONFIRMAÇÃO da gravidez até 5 MESES APÓS O PARTO. Mesmo que a empresa não soubesse, a estabilidade existe. Demissão é NULA! Você tem direito a: 1) REINTEGRAÇÃO (volta ao trabalho), 2) Ou INDENIZAÇÃO (salários do período de estabilidade), 3) Danos morais pela discriminação. Entre IMEDIATAMENTE na Justiça do Trabalho. Prazo: até 2 anos após demissão. Não importa tempo de serviço ou tipo de contrato.',
    baseLegal: 'CF/88 Art. 10 ADCT'
  },

  // ========== SITUAÇÕES DE SAÚDE ==========
  {
    id: 'cot031',
    materia: 'Direito à Saúde',
    emoji: '🏥',
    situacao: 'Você chegou no Pronto Socorro com dor no peito. A recepcionista disse que você precisa pegar senha e aguardar 6 horas porque não é emergência.',
    pergunta: 'Isso está correto?',
    alternativas: [
      { letra: 'A', texto: 'Sim, deve seguir ordem de chegada' },
      { letra: 'B', texto: 'Não! Dor no peito é URGÊNCIA, atendimento deve ser IMEDIATO com classificação de risco' },
      { letra: 'C', texto: 'Depende se tiver convênio' },
      { letra: 'D', texto: 'Correto, prioridade só para idosos' },
      { letra: 'E', texto: '6 horas é prazo normal' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Dor no peito pode ser INFARTO! Todo Pronto Socorro deve ter CLASSIFICAÇÃO DE RISCO (Protocolo Manchester): VERMELHO → emergência (atendimento imediato), LARANJA → urgência (10 min), AMARELO → pouco urgente (60 min), VERDE → não urgente (120 min), AZUL → consulta (240 min). Dor no peito geralmente é LARANJA ou VERMELHO. Negativa de atendimento pode gerar: 1) Crime de omissão de socorro, 2) Indenização, 3) Responsabilização do hospital. Exija atendimento imediato!',
    baseLegal: 'CF/88 Art. 196 e Lei 8.080/90 (SUS)'
  },
  {
    id: 'cot032',
    materia: 'Direito do Consumidor',
    emoji: '🏥',
    situacao: 'Seu plano de saúde negou uma cirurgia que seu médico pediu, alegando que não está coberta pelo contrato.',
    pergunta: 'O plano pode fazer isso?',
    alternativas: [
      { letra: 'A', texto: 'Sim, vale o que está no contrato' },
      { letra: 'B', texto: 'Não! Se médico indicou, plano é obrigado a cobrir tratamentos/cirurgias previstas na ANS' },
      { letra: 'C', texto: 'Depende do plano contratado' },
      { letra: 'D', texto: 'Plano só cobre emergências' },
      { letra: 'E', texto: 'Deve trocar de plano' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Planos de saúde DEVEM cobrir procedimentos do ROL DA ANS (lista obrigatória). STJ decidiu: rol é EXEMPLIFICATIVO, não taxativo. Se MÉDICO indicou tratamento/cirurgia necessário, plano DEVE COBRIR mesmo que não esteja no rol. Negativa abusiva permite: 1) Ação judicial com liminar (decisão rápida), 2) Reclamação na ANS, 3) Indenização por danos morais, 4) Plano paga custas do processo. Prazo de carência não se aplica a EMERGÊNCIAS. Jurisprudência: "Prevalece indicação médica sobre rol ANS".',
    baseLegal: 'Lei 9.656/98 e Súmula 102 STJ'
  },

  // ========== SITUAÇÕES DE IMÓVEL ==========
  {
    id: 'cot033',
    materia: 'Direito Civil',
    emoji: '🏠',
    situacao: 'Você aluga um apartamento há 2 anos. O proprietário quer te despejar com 15 dias de aviso porque vai vender o imóvel.',
    pergunta: 'Ele pode te despejar assim?',
    alternativas: [
      { letra: 'A', texto: 'Sim, imóvel é dele' },
      { letra: 'B', texto: 'Não! Em contrato com prazo, só despeja no fim. Sem prazo, precisa de 30 dias de aviso' },
      { letra: 'C', texto: 'Pode despejar a qualquer momento' },
      { letra: 'D', texto: 'Deve pagar multa ao inquilino' },
      { letra: 'E', texto: '15 dias está correto' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Lei do Inquilinato (8.245/91): CONTRATO COM PRAZO → inquilino tem direito de ficar até o final do contrato. Só pode despejar antes se: retomar para uso próprio (com 30 dias de aviso) ou inadimplência. CONTRATO SEM PRAZO → qualquer parte pode sair com 30 DIAS de aviso. Venda do imóvel NÃO autoriza despejo imediato. Inquilino tem direito de preferência na compra. Despejo forçado sem justa causa gera indenização. Se proprietário despejar irregularmente, pode processar.',
    baseLegal: 'Lei 8.245/91 (Lei do Inquilinato)'
  },
  {
    id: 'cot034',
    materia: 'Direito Civil',
    emoji: '💧',
    situacao: 'O apartamento de cima vazou e estragou seu sofá de R$ 3.000, sua TV de R$ 2.500 e o piso. Vizinho se recusa a pagar alegando que o vazamento foi acidente.',
    pergunta: 'Ele é obrigado a indenizar?',
    alternativas: [
      { letra: 'A', texto: 'Não, foi acidente' },
      { letra: 'B', texto: 'Sim! Proprietário é responsável por danos causados pelo imóvel, mesmo sem culpa' },
      { letra: 'C', texto: 'Apenas se provar culpa dele' },
      { letra: 'D', texto: 'Seguro do prédio que paga' },
      { letra: 'E', texto: 'Cada um arca com seu prejuízo' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Código Civil Art. 937 e 1.346: proprietário/possuidor é RESPONSÁVEL por danos causados pelo imóvel. Responsabilidade OBJETIVA → não precisa provar culpa! Mesmo que vazamento seja "acidente", vizinho DEVE pagar reparos. Você deve: 1) Tirar FOTOS dos danos, 2) Fazer orçamentos de conserto/substituição, 3) Tentar acordo, 4) Se recusar, processar no Juizado Especial Cível (até R$ 40 mil, sem advogado). Pode incluir danos morais se teve transtorno grande. Condomínio também pode ser responsabilizado se vazamento foi em área comum.',
    baseLegal: 'Código Civil Art. 937 e 1.346'
  },

  // ========== SITUAÇÕES DE INTERNET/TECNOLOGIA ==========
  {
    id: 'cot035',
    materia: 'Marco Civil da Internet',
    emoji: '💻',
    situacao: 'Alguém criou um perfil falso no Instagram se passando por você e está postando coisas que prejudicam sua imagem. Você denunciou ao Instagram mas não removeram.',
    pergunta: 'O que você pode fazer?',
    alternativas: [
      { letra: 'A', texto: 'Nada, Internet não tem lei' },
      { letra: 'B', texto: 'Processo contra Instagram e contra autor do perfil por danos morais + remoção judicial' },
      { letra: 'C', texto: 'Apenas esperar Instagram analisar' },
      { letra: 'D', texto: 'Criar perfil falso dele também' },
      { letra: 'E', texto: 'Mudar de rede social' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Crimes: 1) FALSA IDENTIDADE (CP Art. 307) → 3 meses a 1 ano, 2) Pode configurar CALÚNIA, DIFAMAÇÃO ou INJÚRIA (CP Art. 138-140). Você pode: 1) Fazer Boletim de Ocorrência na Delegacia de Crimes Cibernéticos, 2) Ação judicial para REMOÇÃO IMEDIATA (liminar), 3) Instagram pode ser responsabilizado se não remover após ordem judicial, 4) Processar AUTOR do perfil por DANOS MORAIS (R$ 10.000 a R$ 50.000), 5) Pedir identificação do IP ao provedor. Marco Civil da Internet obriga plataformas a removerem conteúdo ofensivo mediante ordem judicial.',
    baseLegal: 'Marco Civil da Internet (Lei 12.965/14) e CP Art. 307'
  },
  {
    id: 'cot036',
    materia: 'Lei Geral de Proteção de Dados',
    emoji: '📧',
    situacao: 'Uma loja online que você comprou 1 vez há 2 anos fica enviando 10 e-mails por dia de propaganda. Você já pediu para parar mas continuam enviando.',
    pergunta: 'Você pode fazer algo?',
    alternativas: [
      { letra: 'A', texto: 'Não, propaganda é livre' },
      { letra: 'B', texto: 'Sim! Pode denunciar à ANPD, exigir exclusão dos dados e processar por danos morais' },
      { letra: 'C', texto: 'Apenas bloquear os e-mails' },
      { letra: 'D', texto: 'Trocar de e-mail' },
      { letra: 'E', texto: 'Propaganda por e-mail é permitida' }
    ],
    respostaCorreta: 'B',
    explicacao: 'LGPD (Lei 13.709/18) garante: 1) Direito de REVOGAR consentimento, 2) Direito de EXCLUIR seus dados, 3) Empresa deve parar de usar seus dados se você pedir. Spam excessivo após pedido de exclusão viola LGPD. Você pode: 1) Fazer reclamação formal na loja, 2) Denunciar à ANPD (Autoridade Nacional de Proteção de Dados), 3) Processar por DANOS MORAIS (jurisprudência: R$ 3.000 a R$ 10.000), 4) Empresa pode ser multada em até R$ 50 milhões. Dica: sempre faça o pedido por ESCRITO (e-mail) para ter prova.',
    baseLegal: 'LGPD - Lei 13.709/2018'
  },

  // ========== SITUAÇÕES DE EDUCAÇÃO ==========
  {
    id: 'cot037',
    materia: 'Direito Educacional',
    emoji: '🎓',
    situacao: 'Sua faculdade privada aumentou a mensalidade em 25% de um semestre para o outro sem aviso prévio.',
    pergunta: 'Ela pode fazer isso?',
    alternativas: [
      { letra: 'A', texto: 'Sim, faculdade define os preços' },
      { letra: 'B', texto: 'Não! Reajuste deve ter previsão contratual e ser comunicado com 45 dias de antecedência' },
      { letra: 'C', texto: 'Pode aumentar até 30%' },
      { letra: 'D', texto: 'Depende da inflação' },
      { letra: 'E', texto: 'Aluno deve aceitar ou sair' }
    ],
    respostaCorreta: 'B',
    explicacao: 'Lei 9.870/99: reajuste de mensalidade deve: 1) Ter previsão no CONTRATO, 2) Ser comunicado com ANTECEDÊNCIA de no mínimo 45 DIAS, 3) Ter critério objetivo (INPC, IGP-M, etc). Aumento de 25% sem critério é ABUSIVO! Você pode: 1) Reclamar ao Procon, 2) Entrar com ação no Juizado Especial, 3) MEC pode descredenciar instituição abusiva. Se faculdade bloquear matrícula ou reter documentos por não pagar reajuste abusivo, isso é ILEGAL. Pode pedir indenização.',
    baseLegal: 'Lei 9.870/99'
  },
  {
    id: 'cot038',
    materia: 'Direito Educacional',
    emoji: '📚',
    situacao: 'Você está com 3 mensalidades atrasadas da faculdade. A instituição bloqueou seu acesso ao sistema e não deixa você assistir aulas online nem fazer provas.',
    pergunta: 'Isso é permitido?',
    alternativas: [
      { letra: 'A', texto: 'Sim, inadimplente perde direito às aulas' },
      { letra: 'B', texto: 'Não! Faculdade NÃO pode impedir assistência às aulas nem aplicação de provas por inadimplência' },
      { letra: 'C', texto: 'Pode bloquear aulas mas não provas' },
      { letra: 'D', texto: 'Depende do valor da dívida' },
      { letra: 'E', texto: 'Após 2 meses de atraso pode bloquear' }
    ],
    respostaCorreta: 'B',
    explicacao: 'CDC Art. 6º e Lei 9.870/99: instituição de ensino NÃO PODE impedir: 1) Assistência às AULAS, 2) Aplicação de PROVAS, 3) Frequência às atividades escolares. Pode apenas: 1) RETER DOCUMENTOS (histórico, diploma) até quitação, 2) Não renovar matrícula para próximo período. Bloqueio de acesso é ABUSIVO e gera: 1) Obrigação de reativar acesso, 2) Indenização por danos morais e materiais, 3) Multa da faculdade no Procon. Inadimplência se resolve por cobrança judicial, não por punição pedagógica.',
    baseLegal: 'Lei 9.870/99 Art. 6º e CDC'
  },

  // ========== SITUAÇÕES FINAIS ==========
  {
    id: 'cot039',
    materia: 'Direito Bancário',
    emoji: '🏦',
    situacao: 'Você olhou extrato e viu 3 compras no débito que você não fez totalizando R$ 1.450. Banco diz que você deve provar que não comprou.',
    pergunta: 'Quem tem o ônus da prova?',
    alternativas: [
      { letra: 'A', texto: 'Você deve provar que não comprou' },
      { letra: 'B', texto: 'Banco deve provar que VOCÊ fez as compras. Compra não reconhecida = estorno imediato' },
      { letra: 'C', texto: 'Divide-se o prejuízo' },
      { letra: 'D', texto: 'Banco não tem obrigação de estornar' },
      { letra: 'E', texto: 'Deve fazer Boletim de Ocorrência primeiro' }
    ],
    respostaCorreta: 'B',
    explicacao: 'STJ firmou entendimento: RESPONSABILIDADE OBJETIVA DO BANCO (Súmula 479 STJ). Banco deve: 1) Provar que VOCÊ fez a compra (biometria, senha, etc), 2) Sistema bancário ser SEGURO. Se há falha de segurança (clonagem, fraude), BANCO assume prejuízo. Você deve: 1) Contestar IMEDIATAMENTE no banco, 2) Se não resolverem em até 7 dias, reclamar no Banco Central, 3) Processar banco por danos materiais (estorno) + danos morais. Não precisa provar que não comprou, banco que deve provar que você comprou.',
    baseLegal: 'CDC Art. 14 e Súmula 479 STJ'
  },
  {
    id: 'cot040',
    materia: 'Direito Previdenciário',
    emoji: '👵',
    situacao: 'Sua mãe tem 60 anos, nunca trabalhou com carteira assinada, sempre foi dona de casa. Ela está sem renda e precisa de ajuda.',
    pergunta: 'Ela pode receber algum benefício?',
    alternativas: [
      { letra: 'A', texto: 'Não, nunca contribuiu com INSS' },
      { letra: 'B', texto: 'Sim! BPC/LOAS - benefício de 1 salário mínimo para idosos de baixa renda sem contribuição' },
      { letra: 'C', texto: 'Apenas se for aposentadoria do marido' },
      { letra: 'D', texto: 'Precisa ter trabalhado' },
      { letra: 'E', texto: 'Nenhum benefício' }
    ],
    respostaCorreta: 'B',
    explicacao: 'BPC/LOAS (Benefício de Prestação Continuada - Lei 8.742/93): 1 SALÁRIO MÍNIMO mensal para: 1) Idoso com 65+ anos, 2) Pessoa com deficiência incapacitante, 3) Renda familiar per capita de até 1/4 do salário mínimo (R$ 353). NÃO precisa ter contribuído ao INSS! É assistência social. Sua mãe com 60 anos ainda não tem direito por idade (faltam 5 anos), MAS se tiver alguma doença incapacitante, pode pedir BPC por deficiência. Pedido pelo Meu INSS. Não é aposentadoria, não gera pensão e não paga 13º.',
    baseLegal: 'LOAS - Lei 8.742/93 Art. 20'
  }
];

// Função para buscar questões por matéria
export function getQuestoesByMateria(materia: string): QuestaoCotidiana[] {
  return questoesCotidianas.filter(q => q.materia === materia);
}

// Função para buscar questões aleatórias
export function getQuestoesAleatorias(quantidade: number): QuestaoCotidiana[] {
  const shuffled = [...questoesCotidianas].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, quantidade);
}

// Lista de matérias disponíveis
export const materiasDisponiveis = [
  'Direitos Constitucionais',
  'Legislação de Trânsito',
  'Direito do Trabalho',
  'Direito Previdenciário',
  'Direito do Consumidor',
  'Direito Penal',
  'Direito Civil',
  'Direito de Família',
  'Direito Administrativo',
  'Direito à Saúde',
  'Marco Civil da Internet',
  'Lei Geral de Proteção de Dados',
  'Direito Educacional',
  'Direito Bancário'
];
