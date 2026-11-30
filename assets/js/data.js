/**
 * PORTAL DA FORMATURA - ANÁLISE E DESENVOLVIMENTO DE SISTEMAS (ADS)
 * UNILASALLE 2026/2 - Standart com Quadro
 * Base de dados atualizada em tempo real / via exportações do WhatsApp
 */

const GRADUATION_DATA = {
  meta: {
    curso: "Análise e Desenvolvimento de Sistemas (ADS)",
    instituicao: "Universidade La Salle - Canoas/RS",
    semestre: "2026/2",
    grupoWhats: "TI + ENGENHARIAS 2026/2 - standart com quadro",
    pacoteEscolhido: "Standard com Quadro (R$ 1.200,00)",
    ultimaAtualizacao: "30/11/2026 às 10:45",
    contagemRegressivaAlvo: "2026-12-12T09:00:00-03:00", // Próximo evento crítico: Prova de Togas Oficial
    contagemRegressivaTitulo: "Contagem Regressiva: Prova de Togas no Campus Unilasalle (12/12 às 09h)",
    
    // Conexão oficial com a Planilha de Votações no Google Drive (Google Apps Script)
    // Audita voto único por matrícula e consolida o placar em tempo real:
    votingApiUrl: "https://script.google.com/macros/s/AKfycbwacQ2PdSl5sZOD7qz2gC1PMUBR8Euw0PLmnWe0j6IzFXelQjH7sqKn-9xrDCFTYNo/exec",

    // Links Oficiais do Sistema da SP Produtora
    linksProdutora: {
      autoCadastroTurma: "http://sistema.spprod.com.br/sign/208497d70e1dd38156edd7249f9e70001ade853d",
      login: "http://sistema.spprod.com.br",
      criarConta: "http://sistema.spprod.com.br/signup",
      instagram: "https://instagram.com/sp.produtorars"
    }
  },

  // Alertas urgentes exibidos no topo da página
  avisosUrgentes: [
    {
      id: "urgente-togas",
      tipo: "warning", // danger, warning, info
      badge: "PRÓXIMO MARCO • SÁBADO 12/12",
      titulo: "Prova de Togas no Campus: Chegada às 09h, Calçados Pretos e Regras de Convidados",
      descricao: "Programem-se para o primeiro horário (09h00). Os formandos devem trajar calça e calçado pretos (para não destoar da toga). Permitidos até 8 convidados (crianças até 3 anos NÃO contam). Proibida a entrada de animais no campus.",
      linkAcao: "#midia",
      textoAcao: "Ver Regras da Toga"
    },
    {
      id: "vitoria-arvore",
      tipo: "info",
      badge: "RESULTADO OFICIAL • 21 x 12",
      titulo: "Vídeo de Homenagem: Modelo Árvore (Digital) Venceu na Solenidade!",
      descricao: "Confirmado pela SP Produtora: o Modelo Árvore venceu na contagem individual. NENHUM formando precisará confeccionar ou levar cartaz A3 no dia 12/12. O envio das fotos em JPG será feito pelo portal até 24/01/2027.",
      linkAcao: "#votacao",
      textoAcao: "Ver Resultado Oficial"
    },
    {
      id: "aviso-sistema-sp",
      tipo: "info",
      badge: "AVISO IMPORTANTE • PORTAL SP",
      titulo: "Desconsiderar Cobrança de R$ 0,01 no Portal da SP Produtora",
      descricao: "A produtora esclareceu que qualquer valor de R$ 0,01 exibido no auto-cadastro deve ser ignorado. O pacote já foi pago diretamente com a Unilasalle via CASA. O portal serve apenas para upload de fotos e músicas.",
      linkAcao: "#faq",
      textoAcao: "Ver Orientações"
    }
  ],

  // Destaques e estatísticas rápidas
  estatisticas: [
    { label: "Pacote ADS Fechado", valor: "Standard c/ Quadro", detalhe: "R$ 1.200,00" },
    { label: "Próximo Marco", valor: "Prova de Togas", detalhe: "12/12 a partir das 09h" },
    { label: "Vídeo Homenagem", valor: "Árvore Digital", detalhe: "Venceu por 21 a 12" },
    { label: "Colação de Grau", valor: "06/03 às 15h", detalhe: "Ensaio: 03/03 às 19h" }
  ],

  // Esteira de Marcos Consecutivos Automáticos (O relógio e os descritivos transitam sozinhos cronologicamente)
  marcosConsecutivos: [
    {
      id: "votacao-pais",
      titulo: "Contagem Regressiva: Encerramento da Votação do Vídeo dos Pais (20/11 às 23h59)",
      dataAlvo: "2026-11-20T23:59:59-03:00",
      descricao: "Definição de consenso entre as turmas: Modelo Árvore (Digital) vs Modelo Cartaz (Presencial na Prova de Togas). Registre seu voto!",
      estatisticaValor: "Votação dos Pais",
      estatisticaDetalhe: "Encerra 20/11 (Sexta)",
      linkAcao: "#votacao"
    },
    {
      id: "enade",
      titulo: "Contagem Regressiva: Prova do ENADE 2026 (29/11 às 13h)",
      dataAlvo: "2026-11-29T13:00:00-03:00",
      descricao: "Atenção formandos de ADS convocados para o Exame Nacional de Desempenho dos Estudantes no campus.",
      estatisticaValor: "Prova do ENADE",
      estatisticaDetalhe: "29/11 às 13h",
      linkAcao: "#cronograma"
    },
    {
      id: "prova-togas",
      titulo: "Contagem Regressiva: Prova de Togas no Campus Unilasalle (12/12 às 09h)",
      dataAlvo: "2026-12-12T09:00:00-03:00",
      descricao: "Sessão oficial com a SP Produtora no campus. Fotos individuais, com a turma e familiares (até 8 convidados). Chegue com 30min de antecedência!",
      estatisticaValor: "Prova de Togas",
      estatisticaDetalhe: "12/12 a partir das 09h",
      linkAcao: "#midia"
    },
    {
      id: "upload-midia",
      titulo: "Contagem Regressiva: Prazo de Músicas e Fotos na SP Produtora (24/01 às 23h59)",
      dataAlvo: "2027-01-24T23:59:59-03:00",
      descricao: "Envio obrigatório no Portal do Formando da SP Produtora: MP3 da sua música de entrada individual (cortada em 30s) e sua foto pessoal para o telão.",
      estatisticaValor: "Músicas & Fotos SP",
      estatisticaDetalhe: "Até 24/01/2027",
      linkAcao: "#midia"
    },
    {
      id: "ensaio-geral",
      titulo: "Contagem Regressiva: Ensaio Geral da Solenidade (03/03 às 19h)",
      dataAlvo: "2027-03-03T19:00:00-03:00",
      descricao: "Alinhamento obrigatório de entrada das turmas, ordem de chamada, juramento acadêmico e oradores no Centro de Eventos.",
      estatisticaValor: "Ensaio Geral",
      estatisticaDetalhe: "03/03/2027 às 19h",
      linkAcao: "#cronograma"
    },
    {
      id: "colacao-solene",
      titulo: "Contagem Regressiva para a Colação de Grau ADS 2026/2! 🎓",
      dataAlvo: "2027-03-06T15:00:00-03:00",
      descricao: "O momento da grande vitória! Cerimônia solene de formatura no Centro de Eventos Unilasalle. Vistam as togas e peguem o diploma!",
      estatisticaValor: "Colação Solene",
      estatisticaDetalhe: "06/03/2027 às 15h",
      linkAcao: "#cronograma"
    }
  ],

  // Linha do tempo oficial dos eventos
  cronograma: [
    {
      id: 1,
      titulo: "Definição do Pacote de Formatura",
      data: "24/09/2026",
      hora: "16:07",
      status: "concluido", // concluido, atual, futuro
      badge: "Concluído",
      resumo: "Turma de ADS e demais engenharias aprovaram por unanimidade o Pacote Standard com Quadro (R$ 1.200,00).",
      focoAds: true
    },
    {
      id: 2,
      titulo: "Período de Abertura de Requerimento & Contratação (CASA)",
      data: "07/10 a 04/11/2026",
      hora: "Prazo encerrado",
      status: "concluido",
      badge: "Concluído",
      resumo: "Inscrições oficiais de formandos realizadas pelo portal CASA da Universidade La Salle.",
      focoAds: false
    },
    {
      id: 3,
      titulo: "Votação do Modelo do Vídeo de Homenagem",
      data: "13/11 a 20/11/2026",
      hora: "Encerrada em 20/11",
      status: "concluido",
      badge: "Concluído (Árvore Venceu)",
      resumo: "Consenso oficial da solenidade: Modelo Árvore (100% Digital) venceu por 21 a 12. Fotos serão enviadas no portal até 24/01/2027.",
      focoAds: true
    },
    {
      id: 4,
      titulo: "Apitaço ADS (Convite Paraninfo & Homenageada)",
      data: "16/11/2026",
      hora: "19:00",
      status: "concluido",
      badge: "Concluído",
      resumo: "Realizado com sucesso na Sala Google. Entrega de convites para Prof. Mozart (Prédio 15, Sala 801) e Tutora Priscila (Prédio 1, 6º andar).",
      focoAds: true
    },
    {
      id: 5,
      titulo: "Prova do ENADE",
      data: "29/11/2026",
      hora: "13:00",
      status: "concluido",
      badge: "Concluído",
      resumo: "Exame Nacional de Desempenho dos Estudantes realizado pelos formandos de ADS convocados no campus.",
      focoAds: true
    },
    {
      id: 6,
      titulo: "Prova de Togas Oficial",
      data: "12/12/2026",
      hora: "A partir das 09:00 (Manhã)",
      status: "atual",
      badge: "PRÓXIMO MARCO • 12/12",
      resumo: "Sessão oficial com a SP Produtora no campus. Chegar às 09h00 com calça e calçado pretos. Até 8 convidados (crianças até 3 anos não contam). Proibida a entrada de pets no campus.",
      focoAds: true
    },
    {
      id: 7,
      titulo: "Prazo Final: Upload de Fotos e Músicas",
      data: "24/01/2027",
      hora: "23:59",
      status: "futuro",
      badge: "Prazo Crítico",
      resumo: "Envio obrigatório no Portal da SP Produtora da música de entrada individual (MP3) e foto pessoal para o telão.",
      focoAds: false
    },
    {
      id: 8,
      titulo: "Celebração Ecumênica",
      data: "02/03/2027",
      hora: "A definir",
      status: "futuro",
      badge: "Celebração",
      resumo: "Culto/celebração ecumênica dos formandos pré-colação.",
      focoAds: false
    },
    {
      id: 9,
      titulo: "Ensaio Geral da Solenidade",
      data: "03/03/2027",
      hora: "19:00",
      status: "futuro",
      badge: "Obrigatório",
      resumo: "Alinhamento das posições, entradas, juramento e oradores no local da formatura.",
      focoAds: false
    },
    {
      id: 10,
      titulo: "Solenidade Oficial de Colação de Grau",
      data: "06/03/2027",
      hora: "15:00",
      status: "futuro",
      badge: "GRANDE DIA",
      resumo: "Cerimônia solene de formatura no Centro de Eventos Unilasalle. O grande momento de vestir a toga e pegar o canudo!",
      focoAds: false
    }
  ],

  // Detalhes do Apitaço (específico para ADS)
  apitacoAds: {
    data: "Segunda-feira, 16 de Novembro de 2026",
    horarioInicio: "19h00",
    horarioChegada: "18h30 (30 minutos de antecedência)",
    pontoEncontro: "Sala Google (Unilasalle)",
    homenageados: [
      {
        papel: "Paraninfo",
        nome: "Prof. Mozart Lemos de Siqueira",
        localizacao: "Prédio 15 – Sala 801"
      },
      {
        papel: "Homenageada",
        nome: "Tutora Priscila Gonçalves",
        localizacao: "Prédio 1 – 6º andar"
      }
    ],
    orientacoes: [
      "A produtora fornecerá acessórios e adereços na Sala Google para entrarmos no clima da festa.",
      "Cada formando deve levar seu próprio apito (por motivos de higiene, a produtora não fornece).",
      "Sugestão da Unilasalle: providenciar faixas personalizadas para o Paraninfo e a Homenageada como lembrança.",
      "A produtora fará o registro fotográfico oficial de toda a comemoração.",
      "Pontualidade é fundamental para não atrasar a passagem nas salas de aula."
    ]
  },

  // Votação do vídeo dos familiares
  votacaoVideo: {
    prazo: "Encerrada em 20/11/2026 (Confirmado Oficialmente em 25/11)",
    tipoDecisao: "Consenso geral entre todos os cursos da nossa solenidade (TI + Engenharias)",
    vencedorOficial: "Modelo Árvore Genealógica (100% Digital)",
    statusEncerramento: "ENCERRADA • VENCEDOR DEFINIDO",
    placarGeralSolenidade: {
      atualizadoEm: "25/11/2026 (Confirmação Oficial da SP Produtora no WhatsApp)",
      totalVotosIndividuais: 33,
      status: "🏆 O MODELO ÁRVORE (100% DIGITAL) VENCEU POR 21 A 12! Nenhum formando precisará confeccionar ou levar cartaz A3 no dia da Prova de Togas (12/12). A montagem será inteiramente digital no telão com as fotos enviadas pelo portal até 24/01/2027.",
      placarVotos: {
        arvoreTotal: 21,
        cartazTotal: 12
      },
      detalheCursos: {
        arvore: [
          "Engenharia de Produção (13 votos)",
          "Análise e Desenvolvimento de Sistemas - ADS (3 votos)",
          "Engenharia Mecânica (3 votos)",
          "Engenharia Elétrica (1 voto)",
          "Ciência da Computação (1 voto)"
        ],
        cartaz: [
          "Ciência da Computação (4 votos)",
          "Engenharia Civil (3 votos)",
          "Ciência de Dados (2 votos)",
          "Análise e Desenvolvimento de Sistemas - ADS (2 votos)",
          "Gestão de TI (1 voto)"
        ]
      }
    },
    opcoes: [
      {
        id: "arvore",
        nome: "Modelo Árvore Genealógica (100% Digital)",
        descricao: "Montagem 100% digital pelo computador ou celular. Cada formando cria um mosaico horizontal em arquivo JPG com até 6 fotos de familiares e sobe direto no portal da SP Produtora (prazo: 24/01/2027). Não precisa imprimir papel, não compra folha A3 e não requer gravação presencial no dia da prova de togas.",
        vantagens: "Muito mais prático: zero custo com impressão gráfica, sem risco de amassar cartaz e não consome tempo no dia 12/12.",
        videoUrl: "https://vimeo.com/1044854930/750971b00a",
        embedId: "1044854930"
      },
      {
        id: "cartaz",
        nome: "Modelo Cartaz de Fotos (Físico em Folha A3)",
        descricao: "Exige material FÍSICO e IMPRESSO em mãos no dia 12/12 (tamanho A3: 29,7 x 42 cm) com até 6 fotos e frase legível. Pode ser arte digital (feita no Canva/Photoshop) impressa em gráfica rápida ou colagem manual com fotos reveladas. Cada formando veste a toga e é filmado segurando a folha física na frente do corpo. Não é aceito arquivo apenas no celular.",
        vantagens: "Mais emotivo no vídeo com o formando segurando o cartaz na tela.",
        videoUrl: "https://vimeo.com/1046947056/25d66cb1de",
        embedId: "1046947056"
      }
    ]
  },

  // Regras de Músicas e Fotos
  regrasMidia: {
    prazoLimite: "24/01/2027",
    plataforma: "Portal do Formando SP Produtora",
    musicaIndividual: {
      formato: "Arquivo MP3",
      tamanhoMaximo: "8 MB",
      qualidadeRecomendada: "160 kbps ou superior",
      tempoAparecimento: "Aproximadamente 30 segundos ao ser chamado ao palco",
      configuracao: "O formando faz upload do MP3 no portal e utiliza o mini player interno para marcar o minuto/segundo exato de início da música. Deixar pelo menos 1m30s de margem de segurança restante.",
      proibicoes: [
        "Letras com palavras impróprias ou de baixo calão",
        "Apologia a bebidas alcoólicas, substâncias ilícitas ou crimes",
        "Incitação à violência, discriminação ou preconceito",
        "Referências e jingles político-partidários",
        "Hinos de times de futebol"
      ]
    },
    fotoPessoal: {
      descricao: "Aparece no telão da solenidade em composição com a foto oficial de toga.",
      especificacoes: "Pode ser 1 foto significativa (infância, momentos com família, viagem) ou um mosaico com até 3 imagens dentro dela.",
      restricoes: "EVITAR rigorosamente roupas de banho/praia e exposição explícita de bebidas alcoólicas, pois a imagem é projetada em alta definição no telão da cerimônia solene."
    },
    musicasColetivas: {
      descricao: "A comissão de formatura deve enviar à produtora links do YouTube para:",
      itens: [
        "1. Música da entrada geral das turmas na solenidade",
        "2. Música de fundo para o vídeo de homenagem aos familiares",
        "3. Música animada para a tradicional jogada do chapéu (encerramento)"
      ]
    }
  },

  // Prova de Togas e Regras de Fotógrafo Particular
  provaToga: {
    data: "12 de Dezembro de 2026 (Sábado de Manhã)",
    horario: "A partir das 09h00 (Programar-se obrigatoriamente para as 09h00)",
    orientacaoHorario: "A SP Produtora (Paola Vieira) confirmou em 30/11 que a grade com a divisão de minutos exatos de cada turma só será divulgada na semana do evento. Todos os formandos e familiares devem se programar para chegar impreterivelmente às 09h00. Qualquer horário posterior servirá apenas como margem de folga.",
    convidadosCampus: "Até 8 pessoas permitidas no campus (Crianças de até 3 anos NÃO contam)",
    localCampus: "Campus Unilasalle - Canoas/RS (PROIBIDA a entrada de animais/pets no campus)",
    organizacaoSabado: {
      chegadaCampus: "09h00 (Horário base oficial para todos os formandos e familiares)",
      avisoGrade: "Grade exata por turma sai somente na semana do evento (semana de 07/12 a 12/12).",
      salaoBarbearia: "Como o evento é sábado pela manhã, agende serviços de salão de beleza, penteado, maquiagem e barbearia para as primeiras horas do dia (ou corte de cabelo/barba na sexta-feira, véspera) para estar no campus pontualmente antes das 09h00.",
      deslocamentoMetropolitano: "Formandos e familiares de Porto Alegre e demais municípios da Região Metropolitana devem antecipar a saída para absorver trânsito na BR-116 e tempo de estacionamento no campus.",
      avisoCamisetas: "A SP Produtora alertou que quem comprar camisetas agora pelo portal dificilmente terá o item pronto a tempo para o dia 12/12 devido ao prazo de confecção. Quem não tiver camiseta oficial pode ir com roupa neutra sob a toga ou roupa fresca para o calor de dezembro."
    },
    vestimentaRecomendada: {
      formando: "Calça e calçado pretos fechados (para harmonia visual com a toga). Quem for participar da foto de camiseta pós-toga deve levar a camiseta da turma (ou cor lisa combinada). Quem não for participar pode usar roupa leve por baixo da toga devido ao calor.",
      familiares: "Traje livre dentro do estilo da família (tons neutros, preto/branco ou esporte fino leve)."
    },
    familyDayEstudio: {
      duracao: "1 hora de ensaio",
      local: "Estúdio SP Produtora — Rua Silva Jardim, 151, Bairro Bela Vista, Porto Alegre/RS",
      capacidade: "Até 10 familiares + 01 pet",
      beneficioIncluso: "5 fotos digitais em alta resolução com tratamento profissional para download",
      agendamentoWhats: "+5551982100021",
      agendamentoFormatado: "(51) 98210-0021",
      regrasPet: "O pet é permitido e muito bem-vindo EXCLUSIVAMENTE na sessão de estúdio da SP Produtora. No dia da Prova de Togas no Campus Unilasalle, animais são proibidos pelo regulamento institucional."
    },
    regrasFotografoParticular: [
      "Prioridade Absoluta: o cronograma oficial da produtora vem primeiro. O formando NÃO pode se afastar com seu fotógrafo a ponto de perder as fotos coletivas de turma.",
      "Acesso Exclusivo: aos estúdios oficiais montados no local, somente entram os formandos, equipe da produtora e professores.",
      "Uso de Chapéu/Canudo da Produtora: é exclusivo da SP Produtora. Fotógrafo particular DEVE levar seu próprio chapéu/canudo se quiser fotos extras.",
      "Troca de Roupa: após a foto oficial de toga, quem for participar da foto de camiseta de turma deve trocar de roupa imediatamente sem reter a toga.",
      "Locais Autorizados: consultar as áreas livres do campus permitidas para fotógrafos externos."
    ]
  },

  // Central de Documentos Oficiais da Formatura (Arquivos para consulta e download na pasta docs/)
  documentosOficiais: [
    {
      id: "guia-sp-produtora",
      titulo: "Passo a Passo Oficial SP Produtora (Auto-Cadastro & Family Day)",
      nomeArquivo: "Guia_Oficial_SP_Produtora_Acesso_FamilyDay.pdf",
      caminho: "docs/Guia_Oficial_SP_Produtora_Acesso_FamilyDay.pdf",
      formato: "PDF",
      tamanho: "167 KB",
      data: "17/11/2026",
      emissor: "SP Produtora de Formaturas",
      descricao: "Guia completo distribuído via e-mail aos formandos. Contém o link oficial de auto-cadastro da nossa turma, criação de usuário no sistema, regras do ensaio Family Day com familiares e pet, e telefones diretos do suporte.",
      destaque: true
    },
    {
      id: "orientacoes-apitaco",
      titulo: "Orientações Oficiais do Apitaço de Formatura (Horários & Salas)",
      nomeArquivo: "Orientacoes_Apitaco_ADS.pdf",
      caminho: "docs/Orientacoes_Apitaco_ADS.pdf",
      formato: "PDF",
      tamanho: "92 KB",
      data: "17/11/2026",
      emissor: "Setor de Eventos Unilasalle",
      descricao: "Diretrizes e cronograma oficial da Unilasalle para a concentração na Sala Google, homenagem aos professores e percurso do apitaço das turmas.",
      destaque: false
    }
  ],

  // Feed de Atualizações (extraído do chat do WhatsApp com contexto e data)
  atualizacoesMural: [
    {
      id: "att-3011-horarios-salao",
      data: "30/11/2026",
      hora: "11:37",
      autor: "Paola Vieira (SP Produtora)",
      tag: "Produtora",
      titulo: "Prova de Togas (12/12): Grade sai na semana do evento; programem-se para chegar às 09h00 (Salão/Barbearia e Deslocamento)",
      conteudo: "A SP Produtora confirmou que a grade de minutos exatos de cada turma só sai na semana do evento. Para organização de salão de beleza, maquiagem, penteado, barbearia e deslocamento metropolitano no sábado pela manhã, todos os formandos e familiares devem se programar para chegar impreterivelmente às 09h00. O que tiver de variação de horário posterior servirá como margem de folga.",
      linkWhats: "#midia",
      relevanteAds: true
    },
    {
      id: "att-3011-camisetas-aviso",
      data: "30/11/2026",
      hora: "10:59",
      autor: "Paola Vieira (SP Produtora)",
      tag: "Produtora",
      titulo: "Camisetas do Curso: Pedidos feitos agora pelo portal dificilmente ficarão prontos para 12/12",
      conteudo: "A produtora alertou que a compra de camisetas no portal tem prazo de confecção e não ficará pronta a tempo para a prova de togas se pedida agora. Quem não tiver camiseta oficial pode ir com roupa neutra sob a toga ou roupa fresca para o calor.",
      linkWhats: "#midia",
      relevanteAds: true
    },
    {
      id: "att-3011-vestimenta",
      data: "30/11/2026",
      hora: "09:20",
      autor: "Paola (SP Produtora)",
      tag: "Produtora",
      titulo: "Vestimenta na Prova de Togas: Calçado e Calça Pretos e Camisetas de Turma",
      conteudo: "A produtora orientou que os formandos usem calça e calçado pretos para harmonia com a toga. Quem for tirar foto de camiseta pós-toga deve levar a camiseta do curso (ou cor lisa combinada). Quem não for fazer foto de camiseta pode usar roupa leve por baixo da toga. Para familiares a vestimenta é livre. Crianças de até 3 anos não contam no limite de 8 convidados.",
      linkWhats: "#midia",
      relevanteAds: true
    },
    {
      id: "att-2511-vitoria-arvore",
      data: "25/11/2026",
      hora: "11:59",
      autor: "Paola (SP Produtora)",
      tag: "Votação",
      titulo: "Confirmação Oficial da Produtora: Vídeo Modelo Árvore Venceu na Solenidade!",
      conteudo: "A representante da SP Produtora (Paola) confirmou a definição do Modelo Árvore Genealógica (100% Digital) para toda a solenidade. Alívio geral: nenhum aluno precisará confeccionar ou carregar cartaz A3 no dia da Prova de Togas. Cada formando subirá suas fotos em JPG até 24/01/2027.",
      linkWhats: "#votacao",
      relevanteAds: true
    },
    {
      id: "att-2411-taxa-sistema",
      data: "24/11/2026",
      hora: "16:50",
      autor: "Paola (SP Produtora)",
      tag: "Produtora",
      titulo: "Desconsiderar Cobrança de R$ 0,01 no Portal da SP Produtora",
      conteudo: "Alunos relataram a exibição de um valor de R$ 0,01 ao acessar o link de auto-cadastro da turma. A produtora esclareceu: 'Apenas desconsiderem! É tudo direto com o LaSalle, exceto quem adquire algum produto extra. A importância do sistema é para upload das mídias'.",
      linkWhats: "#faq",
      relevanteAds: true
    },
    {
      id: "att-2311-familyday",
      data: "23/11/2026",
      hora: "11:06",
      autor: "Estúdio SP Produtora",
      tag: "Produtora",
      titulo: "Divulgação do WhatsApp Direto para Agendamento do Family Day",
      conteudo: "Disponibilizado o contato oficial para agendamento do ensaio de 1 hora com família (até 10 pessoas) e 1 pet no estúdio da produtora em Porto Alegre: WhatsApp (51) 98210-0021.",
      linkWhats: "#contatos",
      relevanteAds: true
    },
    {
      id: "att-2311-placar-final",
      data: "23/11/2026",
      hora: "10:50",
      autor: "Comissão Geral Solenidade",
      tag: "Votação",
      titulo: "Contagem Individual de Votos: Árvore Vence por 21 a 12!",
      conteudo: "Após empate de cursos (4 a 4), a produtora solicitou a contagem individual de votos de cada turma. Com a união de ADS (3 a 2), Eng. Produção (13 a 0), Eng. Mecânica (3 a 0) e Eng. Elétrica (1 a 0), o Modelo Árvore somou 21 votos contra 12 do Cartaz, consagrando-se vencedor.",
      linkWhats: "#votacao",
      relevanteAds: true
    },
    {
      id: "att-1911-votacao",
      data: "19/11/2026",
      hora: "10:07",
      autor: "Comissão Geral Solenidade",
      tag: "Votação",
      titulo: "Placar Geral dos Cursos: Modelo Cartaz Lidera por 4 a 3 (ADS Decide!)",
      conteudo: "Com a adesão da Engenharia Civil, o Modelo Cartaz atingiu 4 votos (Gestão de TI, Ciência de Dados, Ciência da Computação, Eng. Civil) contra 3 votos do Modelo Árvore (Eng. Produção, Eng. Mecânica, Eng. Elétrica). Análise e Desenvolvimento de Sistemas (ADS) é o último curso a votar até 20/11 para definir o consenso oficial da formatura.",
      linkWhats: "#votacao",
      relevanteAds: true
    },
    {
      id: "att-1911-unilasalle",
      data: "19/11/2026",
      hora: "09:41",
      autor: "Setor de Eventos Unilasalle",
      tag: "Unilasalle",
      titulo: "Esclarecimentos da Unilasalle: Prova de Togas, Pets e Vestimenta",
      conteudo: "A Unilasalle reiterou que é proibida a entrada de animais no campus durante a Prova de Togas. Orientações completas de vestimenta recomendada, horário exato de chegada dos familiares e a forma de disponibilização das fotos oficiais serão encaminhadas na próxima semana.",
      linkWhats: "#midia",
      relevanteAds: true
    },
    {
      id: "att-1811-paraninfos",
      data: "18/11/2026",
      hora: "11:56",
      autor: "Setor de Eventos Unilasalle",
      tag: "Unilasalle",
      titulo: "Oficialização dos Convites a Paraninfos e Homenageados",
      conteudo: "O Setor de Eventos reforçou a importância de todos os cursos formalizarem os convites aos seus professores homenageados e paraninfos, colocando-se à disposição para auxiliar com e-mails e contatos institucionais dos docentes.",
      linkWhats: "#apitaco",
      relevanteAds: true
    },
    {
      id: "att-1311",
      data: "13/11/2026",
      hora: "12:07",
      autor: "Paola (SP Produtora)",
      tag: "Produtora",
      titulo: "Orientações Oficiais: Vídeo de Homenagem, Músicas, Fotos e Prova de Togas",
      conteudo: "Publicadas as instruções detalhadas para o upload de fotos pessoais e músicas de entrada no Portal da SP Produtora até 24/01/2027. Aberta votação de consenso para escolha do modelo do vídeo de pais (Árvore vs Cartaz) até 20/11.",
      linkWhats: "#votacao",
      relevanteAds: true
    },
    {
      id: "att-0911",
      data: "09/11/2026",
      hora: "16:28",
      autor: "Setor de Eventos Unilasalle",
      tag: "Unilasalle",
      titulo: "Cronograma e Ponto de Encontro do Apitaço",
      conteudo: "Definido o ponto de encontro de todas as turmas na Sala Google com 30 minutos de antecedência. Solicitada a colaboração com pontualidade para registro fotográfico pela produtora.",
      linkWhats: "#apitaco",
      relevanteAds: true
    },
    {
      id: "att-2910",
      data: "29/10/2026",
      hora: "17:37",
      autor: "Setor de Eventos Unilasalle",
      tag: "ADS Exclusivo",
      titulo: "Definição Oficial da Data do Apitaço de ADS",
      conteudo: "Confirmado: Análise e Desenvolvimento de Sistemas fará seu apitaço no dia 16/11 às 19h. Homenageados: Prof. Mozart Lemos (Prédio 15, Sala 801) e Tutora Priscila Gonçalves (Prédio 1, 6º andar).",
      linkWhats: "#apitaco",
      relevanteAds: true
    },
    {
      id: "att-2810",
      data: "28/10/2026",
      hora: "11:59",
      autor: "Setor de Eventos Unilasalle",
      tag: "Financeiro",
      titulo: "Prazos de Pagamento e Atendimento CASA",
      conteudo: "Para dúvidas financeiras e emissão de boletos dos pacotes, o contato deve ser feito respondendo ao ticket do chamado no CASA Unilasalle.",
      linkWhats: "https://casa.unilasalle.edu.br",
      relevanteAds: false
    },
    {
      id: "att-2409",
      data: "24/09/2026",
      hora: "16:07",
      autor: "Comissão ADS",
      tag: "ADS Exclusivo",
      titulo: "Escolha do Pacote da Formatura de ADS",
      conteudo: "Grupo de Análise e Desenvolvimento de Sistemas definiu por adesão ao Pacote Standard com Quadro pelo valor de R$ 1.200,00, alinhando com as engenharias.",
      linkWhats: "#financeiro",
      relevanteAds: true
    }
  ],

  // Perguntas Frequentes (FAQ)
  faq: [
    {
      pergunta: "Preciso pagar o valor de R$ 0,01 que aparece no portal da SP Produtora?",
      resposta: "NÃO! A representante oficial da SP Produtora (Paola) esclareceu expressamente no WhatsApp: desconsidere qualquer cobrança de R$ 0,01 no sistema. O valor da formatura é quitado diretamente com a Unilasalle via CASA. O portal da SP serve unicamente para upload das mídias (músicas/fotos) e consulta do material posteriormente."
    },
    {
      pergunta: "Qual a vestimenta recomendada para os formandos e familiares na Prova de Togas (12/12)?",
      resposta: "Para os formandos: calça e calçado pretos fechados (para manter a harmonia visual por baixo da toga). Caso a turma vá fazer fotos de camiseta pós-toga, ir com a camiseta do curso (ou camiseta lisa de mesma cor). Quem não for fazer foto de camiseta pode usar roupa leve por baixo da toga devido ao calor. Para os familiares: traje livre dentro do estilo da família (tons neutros, preto/branco ou esporte fino leve)."
    },
    {
      pergunta: "Crianças contam no limite de convidados da Prova de Togas no Campus?",
      resposta: "Não! Crianças de até 3 anos NÃO contam no limite de até 8 convidados por formando no campus Unilasalle."
    },
    {
      pergunta: "Qual modelo de vídeo de homenagem aos pais venceu na solenidade?",
      resposta: "O Modelo Árvore Genealógica (100% Digital) venceu oficialmente com 21 votos contra 12 do Modelo Cartaz na contagem individual da nossa solenidade (confirmado em 25/11 pela SP Produtora). Nenhum formando precisará confeccionar ou levar cartaz A3 no dia 12/12. Cada formando fará apenas o upload do mosaico de até 6 fotos em JPG no portal até 24/01/2027."
    },
    {
      pergunta: "Como faço meu auto-cadastro no sistema da SP Produtora?",
      resposta: "Nossa turma possui um link de auto-cadastro direto e oficial (http://sistema.spprod.com.br/sign/208497d70e1dd38156edd7249f9e70001ade853d). Caso ainda não possua usuário cadastrado no sistema da produtora, clique em 'Criar Conta' (http://sistema.spprod.com.br/signup) antes de acessar o formulário da turma. Se já tiver usuário, basta fazer login normal em http://sistema.spprod.com.br."
    },
    {
      pergunta: "Como funciona o Family Day e posso levar meu pet?",
      resposta: "O Family Day é um ensaio fotográfico de 1 hora no Estúdio da SP Produtora (Rua Silva Jardim, 151 - Bairro Bela Vista, Porto Alegre/RS) onde você pode levar até 10 familiares e 01 pet. Inclui 5 fotos digitais tratadas para download. O agendamento é feito pelo WhatsApp (51) 98210-0021. ATENÇÃO: Pets são permitidos EXCLUSIVAMENTE no estúdio da produtora; no dia da Prova de Togas no Campus Unilasalle a entrada de animais é expressamente proibida pelas normas da universidade."
    },
    {
      pergunta: "Como funciona o Modelo Cartaz do vídeo de homenagem? Precisa ser físico ou digital?",
      resposta: "O Modelo Cartaz exige obrigatoriamente um material FÍSICO e IMPRESSO em mãos no tamanho de uma folha A3 (29,7 x 42 cm) levado no dia da Prova de Togas (12/12). A gravação é presencial, com o formando de toga segurando a folha. Pode ser feito no Canva e impresso em gráfica rápida, ou colagem manual com fotos. Não é aceito arquivo no celular. Já o Modelo Árvore é 100% digital (apenas upload de JPG no portal até 24/01/2027, sem gravação presencial e sem impressão)."
    },
    {
      pergunta: "E se eu pagar o pacote e reprovar em alguma disciplina no final do semestre?",
      resposta: "Conforme esclarecido pela comissão e secretaria, o valor pago não é perdido. O formando pode transferir a colação para o semestre subsequente, ficando como crédito junto à instituição."
    },
    {
      pergunta: "Quantos convidados posso levar na Prova de Togas do dia 12/12?",
      resposta: "No dia 12/12 no campus, é permitido levar até 8 convidados para fotos no evento. Caso opte também pela sessão no Estúdio da SP Produtora (Family Day), são permitidos até 10 familiares e 1 pet."
    },
    {
      pergunta: "Posso levar meu próprio fotógrafo no dia da Prova de Togas?",
      resposta: "Sim, porém com regras rigorosas: o fotógrafo particular não pode entrar nos estúdios oficiais da SP Produtora, não pode usar o capelo/canudo da produtora e nunca deve atrasar o formando nos horários de fotos da turma."
    },
    {
      pergunta: "Como configuro minha música de entrada?",
      resposta: "Você deve fazer o upload de um arquivo MP3 de boa qualidade (160kbps+) de até 8MB no Portal da SP Produtora até o dia 24/01/2027 e marcar no player interno o ponto exato onde a música deve começar (dura ~30 segundos ao ser chamado)."
    },
    {
      pergunta: "Onde posso tirar dúvidas sobre cobrança ou boletos?",
      resposta: "Dúvidas financeiras e boletos do pacote institucional devem ser tratados no CASA da Unilasalle via ticket em casa.unilasalle.edu.br. Para contratação de pacotes de fotos e produtos extras da produtora, o contato é direto com a Cleusa da SP Produtora no WhatsApp (51) 99456-7057."
    }
  ],

  // Contatos rápidos e links úteis
  contatos: [
    {
      nome: "Setor de Eventos Unilasalle",
      papel: "Organização institucional, protocolo e salas",
      whatsapp: "+555195719015",
      whatsappFormatado: "(51) 9571-9015",
      horario: "Segunda a Sexta, das 9h às 18h",
      link: "https://wa.me/555195719015",
      tag: "Unilasalle"
    },
    {
      nome: "Luana — Suporte Portal SP Produtora",
      papel: "Dúvidas de cadastro, acesso ao sistema e upload de músicas/fotos",
      whatsapp: "+555133122400",
      whatsappFormatado: "(51) 3312-2400 (Fone / Whats)",
      horario: "Horário comercial",
      link: "https://wa.me/555133122400",
      tag: "SP Produtora"
    },
    {
      nome: "Cleusa — Financeiro SP Produtora",
      papel: "Contratação de pacotes de formandos, fotos extras e produtos",
      whatsapp: "+5551994567057",
      whatsappFormatado: "(51) 99456-7057",
      horario: "Horário comercial",
      link: "https://wa.me/5551994567057",
      tag: "Financeiro SP"
    },
    {
      nome: "Estúdio SP Produtora (Family Day)",
      papel: "Agendamento de ensaios de estúdio com família e pet",
      whatsapp: "+5551982100021",
      whatsappFormatado: "(51) 98210-0021",
      horario: "Segunda a Sábado com agendamento",
      link: "https://wa.me/5551982100021",
      tag: "Estúdio SP"
    },
    {
      nome: "Instagram Oficial SP Produtora",
      papel: "Portfólio de formaturas, coberturas e novidades",
      link: "https://instagram.com/sp.produtorars",
      whatsappFormatado: "@sp.produtorars",
      tipo: "web",
      tag: "Redes Sociais"
    },
    {
      nome: "Portal CASA Unilasalle",
      papel: "Abertura de requerimentos, tickets e financeiro institucional",
      link: "https://casa.unilasalle.edu.br/hc/pt-br/requests/new",
      tipo: "web",
      tag: "Unilasalle"
    }
  ]
};

// Garante disponibilidade global no navegador e em módulos
if (typeof window !== 'undefined') {
  window.GRADUATION_DATA = GRADUATION_DATA;
}

// Se executado em Node.js (para testes do script Python), exportar
if (typeof module !== 'undefined' && module.exports) {
  module.exports = GRADUATION_DATA;
}
