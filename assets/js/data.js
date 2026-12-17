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
    ultimaAtualizacao: "17/12/2026 às 11:55 (WhatsApp Oficial 11/12 a 17/12)",
    contagemRegressivaAlvo: "2026-12-23T18:00:00-03:00", // Próximo marco: Divulgação de Convidados da Colação (PPCI) até 23/12
    contagemRegressivaTitulo: "Contagem Regressiva: Divulgação de Convidados da Colação (PPCI — Até 23/12)",
    
    // Conexão oficial com a Planilha de Votações no Google Drive (Google Apps Script)
    // Audita voto único por matrícula e consolida o placar em tempo real:
    votingApiUrl: "https://script.google.com/macros/s/AKfycbwacQ2PdSl5sZOD7qz2gC1PMUBR8Euw0PLmnWe0j6IzFXelQjH7sqKn-9xrDCFTYNo/exec",

    // Links Oficiais do Sistema da SP Produtora
    linksProdutora: {
      autoCadastroTurma: "http://sistema.spprod.com.br/sign/208497d70e1dd38156edd7249f9e70001ade853d",
      login: "http://sistema.spprod.com.br",
      criarConta: "http://sistema.spprod.com.br/signup",
      instagram: "https://instagram.com/sp.produtorars",
      plataforma360: "https://gallery.revospin.com/#/d/kNWkiSkoYO"
    }
  },

  // Alertas urgentes exibidos no topo da página
  avisosUrgentes: [
    {
      id: "urgente-360-videos",
      tipo: "danger", // danger, warning, info
      badge: "BAIXE AGORA • EXPIRA EM ~13/01/2027",
      titulo: "Vídeos da Plataforma 360° da Prova de Togas Já Estão Liberados!",
      descricao: "A SP Produtora liberou em 14/12 o link exclusivo da Plataforma Giratória 360° da Prova de Togas (expira em 30 dias!). Já as fotos e vídeos oficiais serão publicados no Portal do Formando em cerca de 20 dias (observando o recesso de fim de ano).",
      linkAcao: "https://gallery.revospin.com/#/d/kNWkiSkoYO",
      textoAcao: "Baixar Vídeos 360° ↗"
    },
    {
      id: "aviso-convidados-ppci",
      tipo: "warning",
      badge: "UNILASALLE • ATÉ 23/12/2026",
      titulo: "Quantidade de Convidados da Colação de Grau Sai Até 23/12 (Liberação PPCI)",
      descricao: "O Setor de Eventos informou em 17/12 que haverá reunião com o espaço e a produtora para alinhamento do Plano de Prevenção e Proteção Contra Incêndios (PPCI), definindo a capacidade de público e o limite oficial de convidados por formando até 23/12.",
      linkAcao: "#mural",
      textoAcao: "Ler Comunicado"
    },
    {
      id: "aviso-enviar-musica",
      tipo: "info",
      badge: "PORTAL SP • PRAZO 24/01/2027",
      titulo: "Nova Aba 'Enviar Música' no Portal SP + 1 Música de Entrada Exclusiva por Turma!",
      descricao: "A SP Produtora habilitará a aba 'Enviar Música' para upload do MP3 individual (até 8MB, 160kbps+, deixar 1m30s de margem de segurança). Protocolo Unilasalle confirmado: cada turma terá sua própria música coletiva de entrada (ADS escolherá a sua com a comissão!).",
      linkAcao: "#midia",
      textoAcao: "Ver Regras de Música"
    }
  ],

  // Destaques e estatísticas rápidas
  estatisticas: [
    { label: "Vídeos 360° (12/12)", valor: "Já Liberados!", detalhe: "Link expira em ~13/01/2027" },
    { label: "Convidados Colação", valor: "Sai até 23/12", detalhe: "Aguardando liberação PPCI" },
    { label: "Músicas & Fotos SP", valor: "Até 24/01/2027", detalhe: "Aba 'Enviar Música' + Árvore" },
    { label: "Colação de Grau", valor: "06/03 às 15h", detalhe: "Ensaio: 03/03 • Oradora definida" }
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
      titulo: "Contagem Regressiva: Prova de Togas ADS — Espaço Multicultural (12/12 às 09h)",
      dataAlvo: "2026-12-12T09:00:00-03:00",
      descricao: "Prova de Togas realizada com sucesso no dia 12/12 no campus Unilasalle!",
      estatisticaValor: "Prova de Togas ADS",
      estatisticaDetalhe: "Concluída em 12/12",
      linkAcao: "#midia"
    },
    {
      id: "convidados-ppci",
      titulo: "Contagem Regressiva: Divulgação de Convidados da Colação (PPCI — Até 23/12)",
      dataAlvo: "2026-12-23T18:00:00-03:00",
      descricao: "O Setor de Eventos da Unilasalle divulgará oficialmente até 23/12 a quantidade de convidados por formando na Colação de Grau após a liberação do PPCI.",
      estatisticaValor: "Convidados (PPCI)",
      estatisticaDetalhe: "Divulgação até 23/12",
      linkAcao: "#mural"
    },
    {
      id: "expiracao-360",
      titulo: "Contagem Regressiva: Expiração do Link da Plataforma 360° (~13/01 às 23h59)",
      dataAlvo: "2027-01-13T23:59:59-03:00",
      descricao: "Últimos dias para baixar seus vídeos da plataforma giratória 360° da Prova de Togas! O link da Revospin (enviado em 14/12) expira em 30 dias.",
      estatisticaValor: "Vídeos 360°",
      estatisticaDetalhe: "Expira em ~13/01/2027",
      linkAcao: "#midia"
    },
    {
      id: "upload-midia",
      titulo: "Contagem Regressiva: Prazo de Músicas e Fotos na SP Produtora (24/01 às 23h59)",
      dataAlvo: "2027-01-24T23:59:59-03:00",
      descricao: "Envio obrigatório no Portal do Formando da SP Produtora: música individual MP3 (aba 'Enviar Música', 1m30s de margem), foto pessoal para o telão e mosaico Árvore Digital (até 6 fotos).",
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
      titulo: "Prova de Togas Oficial & Sorteio da Oradora",
      data: "12/12/2026",
      hora: "Realizada com sucesso (09h às 13h)",
      status: "concluido",
      badge: "Concluído (12/12)",
      resumo: "Realizada com sucesso no Espaço Multicultural! Fotos individuais, com familiares, turma de toga e plataforma 360° concluídas sem chuva. Sorteio oficial realizado: Oradora da Solenidade será Helena (Engenharia de Produção).",
      focoAds: true
    },
    {
      id: 6.2,
      titulo: "Divulgação Oficial de Convidados da Colação (PPCI)",
      data: "Até 23/12/2026",
      hora: "Comunicado Setor de Eventos",
      status: "atual",
      badge: "PRÓXIMO MARCO • 23/12",
      resumo: "A Unilasalle se reunirá com os responsáveis pelo espaço e a produtora para alinhamento do PPCI (Plano de Prevenção e Proteção Contra Incêndios), definindo a quantidade oficial de convidados permitida por formando na Colação de Grau.",
      focoAds: true
    },
    {
      id: 6.5,
      titulo: "Fotos da Prova de Togas no Portal SP + Prazo Vídeos 360°",
      data: "Previsão ~20 dias (c/ recesso) • 360° até ~13/01",
      hora: "Baixar 360° antes de expirar!",
      status: "atual",
      badge: "Ação Necessária",
      resumo: "Os vídeos da Plataforma Giratória 360° JÁ estão liberados (link Revospin enviado em 14/12 — expira em 30 dias!). Já as fotos e vídeos oficiais serão disponibilizados no Portal do Formando SP em cerca de 20 dias (observando o recesso de fim de ano).",
      focoAds: true
    },
    {
      id: 7,
      titulo: "Prazo Final: Upload de Músicas ('Enviar Música') e Fotos (Árvore Digital)",
      data: "24/01/2027",
      hora: "23:59",
      status: "futuro",
      badge: "Prazo Crítico",
      resumo: "Envio obrigatório no Portal da SP Produtora: música individual MP3 (nova aba 'Enviar Música', até 8MB, 160kbps+, 1m30s de margem), foto pessoal para o telão e mosaico Árvore Digital (até 6 fotos). Também definiremos a música coletiva de entrada exclusiva da turma de ADS!",
      focoAds: true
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
      configuracao: "Será habilitada no Portal do Formando SP a aba 'Enviar Música'. Faça upload do MP3, marque o início exato no mini player (▶️) e confirme (⏰✅), deixando pelo menos 1 minuto e meio de margem de segurança restante. Ouça o arquivo antes de subir para garantir boa qualidade sem ruídos!",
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
      descricao: "Protocolo confirmado em 16/12 pela SP Produtora — teremos UMA música de entrada por turma (alinhada com a comissão de ADS) + músicas da solenidade:",
      itens: [
        "1. Música de entrada exclusiva da turma de ADS (definida pela comissão/turma)",
        "2. Música de fundo para o vídeo de homenagem aos familiares (Modelo Árvore)",
        "3. Música animada para a tradicional jogada do chapéu (encerramento)"
      ]
    }
  },

  // Prova de Togas e Regras de Fotógrafo Particular (Atualizado com E-mail Oficial de 01/12/2026)
  provaToga: {
    data: "12 de Dezembro de 2026 (Sábado)",
    horario: "Turma ADS: 09h00 (Chegar 08h45) | Formandos ficam até concluir o roteiro da turma (fim geral de todos os 8 cursos: ~13h00)",
    localEncontro: "Espaço Multicultural (ao lado da Biblioteca da Universidade La Salle)",
    enderecoCampus: "Avenida Victor Barreto, 2288, Centro, Canoas/RS",
    estacionamento: "NÃO haverá isenção da tarifa de estacionamento no dia do evento.",
    acessibilidade: "Caso algum familiar necessite de cadeira de rodas, solicitar previamente via eventos@unilasalle.edu.br.",
    chuva: "Em caso de chuva, o Setor de Eventos entrará em contato para confirmar a realização na data prevista.",
    prazoFotos: "Até 20 dias corridos após a realização do evento (previsão: até 01/01/2027).",
    orientacaoHorario: "GRADE OFICIAL DIVULGADA (01/12): ADS é a primeira turma do dia! Os 10 formandos de ADS iniciam às 09h00 (chegar 15 min antes, às 08h45). Professores de ADS (Paraninfo e Homenageada) chegam às 10h00. O escalonamento entre turmas serve para que cada grupo conclua a colocação da toga e siga para o circuito simultâneo.",
    gradeHorariosCursos: [
      { horario: "09h00 (Chegar 08h45)", cursos: "Análise e Desenvolvimento de Sistemas — ADS (10 formandos)", profs: "10h00", destaqueAds: true },
      { horario: "09h30", cursos: "Ciência da Computação (6), Gestão da TI (1), Ciência de Dados (2), Eng. Civil (3), Eng. Elétrica (1), Eng. Mecânica (2)", profs: "10h30", destaqueAds: false },
      { horario: "10h00", cursos: "Engenharia de Produção (16 formandos) + 1 formanda de Administração", profs: "11h30", destaqueAds: false }
    ],
    roteiroOficial: [
      "1. Colocação da toga (sala de togas restrita a formandos, paraninfo, homenageados e produtora)",
      "2. Fotos externas com familiares — até 8 acompanhantes (4 poses/combinações); após suas fotos, familiares devem deixar o local",
      "3. Fotos individuais com toga (na poltrona/estúdio oficial e fotos externas descontraídas/oficiais)",
      "4. Gravação do vídeo Teaser da Prova de Togas (área externa, durante o circuito)",
      "5. Fotos e vídeo da Turma de Toga (por curso) + Fotos com Paraninfo e Homenageados (Profs ADS às 10h00)",
      "6. Gravação do vídeo Save the Date por turma",
      "7. Foto da turma de camiseta (opcional, exclusivamente nos espaços externos; sem camiseta personalizada, usar camiseta preta lisa)",
      "8. Escolha, por sorteio, do orador que fará a leitura do discurso na Colação de Grau"
    ],
    notaCartazVsArvore: "O e-mail padrão da Unilasalle menciona gravação de cartaz A3, porém o Cronograma Oficial específico da SP Produtora para TI + Engenharias (anexo ao mesmo e-mail) já NÃO inclui gravação com cartaz, confirmando a vitória homologada do Modelo Árvore (100% Digital, 21 x 12 votos), cujas fotos são enviadas no portal até 24/01/2027.",
    convidadosCampus: "Até 8 acompanhantes por formando (4 poses/combinações nas fotos). Crianças de até 5 anos NÃO contam no limite (regra oficial do comunicado Unilasalle). Após concluírem suas fotos, familiares devem deixar o local.",
    localCampus: "Espaço Multicultural — Av. Victor Barreto, 2288, Canoas/RS (PROIBIDA a entrada de animais e consumo de bebidas alcoólicas)",
    organizacaoSabado: {
      chegadaCampus: "08h45 no Espaço Multicultural (Turma ADS inicia pontualmente às 09h00; 13h00 é o encerramento geral de todos os 8 cursos juntos)",
      avisoGrade: "Grade oficial confirmada em 01/12: ADS às 09h00, demais TI/Engenharias às 09h30 e Eng. Produção às 10h00. Professores de ADS chegam às 10h00 (reforçar convite ao Paraninfo e Homenageada!).",
      salaoBarbearia: "Maquiagem e cabelo são de responsabilidade de cada formando (chegar pronto!). Para maquiagem diurna, usar acabamento mais fosco e NÃO exagerar no 'iluminador'; olhos podem ser marcados evitando tons muito coloridos (levar itens para retoque). Penteados devem ser feitos da altura das orelhas para baixo, evitando grampos, piercings e acessórios pontiagudos que incomodem com o barrete.",
      deslocamentoMetropolitano: "Antecipe a saída para chegar às 08h45 no Espaço Multicultural (Av. Victor Barreto, 2288). Atenção: NÃO haverá isenção da tarifa de estacionamento no dia do evento.",
      alimentacaoSeguranca: "Leve água e lanches leves — NÃO haverá comercialização de alimentos e bebidas no campus! A produtora não se responsabiliza por bens pessoais. Proibido bebidas alcoólicas e pets. Somente formandos com contrato assinado e pagamento realizado da Colação Presencial podem participar.",
      avisoCamisetas: "Caso a turma não tenha confeccionado camiseta personalizada, a Unilasalle recomenda o uso de camiseta preta lisa para facilitar a foto sem toga. Proibido utilizar apenas roupas íntimas sob a toga."
    },
    vestimentaRecomendada: {
      formando: "Roupas leves, preferencialmente calça preta, sapatos pretos e meias pretas (proibido usar apenas roupas íntimas sob a toga). Para deslocamentos no circuito, usar calçado confortável/rasteirinha — quem for usar salto alto nas fotos deve levá-lo separado e colocar apenas na hora dos cliques. Para foto sem toga, usar camiseta da turma ou camiseta preta lisa.",
      familiares: "Traje livre dentro do estilo da família (tons neutros, preto/branco, casual elegante ou pilchado tradicional). Até 8 acompanhantes (4 poses/combinações; crianças até 5 anos não contam). Familiares aguardam na área externa e deixam o local após concluírem suas fotos."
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
      "Prioridade Absoluta: o cronograma oficial da produtora vem primeiro; fotógrafos particulares não podem interferir ou prejudicar o andamento.",
      "Chamada das Fotos Coletivas: permaneça próximo à turma! Caso algum formando não esteja presente na chamada, os registros coletivos serão feitos mesmo com sua ausência.",
      "Intervalos Apenas: fotos particulares só podem ser feitas nos intervalos das atividades, após concluir a etapa com a produtora oficial.",
      "Acesso & Cenários Restritos: sala de togas, estúdios e cenários oficiais são restritos aos formandos, paraninfo, homenageados e produtora. Familiares e fotógrafos particulares aguardam na área externa.",
      "Uso de Barrete/Canudo: exclusivos da SP Produtora. Fotógrafos particulares DEVEM levar seus próprios materiais.",
      "Lugares Públicos: por ocorrer em espaços abertos/públicos do campus, podem aparecer outras pessoas ao fundo das fotos."
    ]
  },

  // Central de Documentos Oficiais da Formatura (Arquivos para consulta e download na pasta docs/)
  documentosOficiais: [
    {
      id: "comunicado-prova-toga-1212",
      titulo: "Comunicado Oficial: Prova de Toga (12/12 às 09h) — Unilasalle",
      nomeArquivo: "Comunicado_Prova_de_Toga_12_12_Unilasalle.pdf",
      caminho: "docs/Comunicado_Prova_de_Toga_12_12_Unilasalle.pdf",
      formato: "PDF",
      tamanho: "174 KB",
      data: "01/12/2026",
      emissor: "Setor de Eventos Unilasalle",
      descricao: "Comunicado enviado por e-mail em 01/12/2026 com a grade oficial de horários por curso (ADS abre às 09h), local de encontro (Espaço Multicultural), cronograma, sorteio do orador, orientações de maquiagem/penteado, estacionamento, alimentação, acessibilidade e regras de fotógrafos particulares.",
      destaque: true
    },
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
      destaque: false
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

  // Feed de Atualizações (extraído do chat do WhatsApp e e-mails oficiais com contexto e data)
  atualizacoesMural: [
    {
      id: "att-1712-convidados-ppci",
      data: "17/12/2026",
      hora: "09:23",
      autor: "Setor de Eventos Unilasalle",
      tag: "Unilasalle",
      titulo: "Quantidade de Convidados da Colação de Grau será divulgada até 23/12 (PPCI)",
      conteudo: "O Setor de Eventos comunicou oficialmente que haverá reunião com os responsáveis pelo espaço e com a produtora parceira para alinhamento da liberação do Plano de Prevenção e Proteção Contra Incêndios (PPCI). Essa etapa define a capacidade de público e a quantidade exata de convidados permitida por formando na Colação de Grau, a ser informada até 23/12/2026.",
      linkWhats: "#cronograma",
      relevanteAds: true
    },
    {
      id: "att-1612-enviar-musica",
      data: "16/12/2026",
      hora: "15:27",
      autor: "SP Produtora",
      tag: "Produtora",
      titulo: "Nova Aba 'Enviar Música' no Portal SP + Uma Música de Entrada Exclusiva por Turma!",
      conteudo: "A SP Produtora informou que será habilitada no Portal do Formando a aba 'Enviar Música' para upload do MP3 individual (até 8MB, 160kbps+, marcando o ponto de início no player com 1m30s de margem de segurança — sem palavras impróprias, política, bebidas ou hino de time). Novidade de protocolo: conforme a Unilasalle, teremos UMA música coletiva de entrada por turma (alinhada pela comissão de ADS).",
      linkWhats: "#midia",
      relevanteAds: true
    },
    {
      id: "att-1412-videos-360",
      data: "14/12/2026",
      hora: "15:22",
      autor: "Paola (SP Produtora)",
      tag: "ADS Exclusivo",
      titulo: "Vídeos da Plataforma 360° da Prova de Togas Liberados! (Link expira em 30 dias)",
      conteudo: "Já está disponível a galeria da Plataforma Giratória 360° da Prova de Togas (12/12): https://gallery.revospin.com/#/d/kNWkiSkoYO — ATENÇÃO: o link expira em 30 dias (~13/01/2027)! Já as fotos e vídeos oficiais serão disponibilizados no Portal do Formando SP em cerca de 20 dias (observando o recesso de fim de ano). Caso tenha dificuldade ao abrir no celular ou falte algum vídeo, teste baixar no computador ou acione o suporte da SP.",
      linkWhats: "https://gallery.revospin.com/#/d/kNWkiSkoYO",
      relevanteAds: true
    },
    {
      id: "att-1212-oradora-sorteio",
      data: "12/12/2026",
      hora: "11:15",
      autor: "Setor de Eventos Unilasalle",
      tag: "Unilasalle",
      titulo: "Prova de Togas Concluída com Sucesso & Oradora Oficial Sorteada!",
      conteudo: "A Prova de Togas aconteceu com sucesso no sábado 12/12 sem chuva durante as fotos! O Setor de Eventos realizou o sorteio oficial da oradora da solenidade conjunta (TI + Engenharias): Helena (Engenharia de Produção) fará o discurso oficial na Colação de Grau em 06/03/2027.",
      linkWhats: "#cronograma",
      relevanteAds: true
    },
    {
      id: "att-0112-email-oficial-pt",
      data: "01/12/2026",
      hora: "17:32",
      autor: "Setor de Eventos Unilasalle & SP Produtora",
      tag: "ADS Exclusivo",
      titulo: "E-mail Oficial: Grade da Prova de Togas (ADS abre às 09h00 no Espaço Multicultural!)",
      conteudo: "Divulgados os PDFs oficiais da Prova de Togas (12/12)! ADS (10 formandos) é a primeira turma: início às 09h00 (chegar às 08h45) no Espaço Multicultural (ao lado da Biblioteca — Av. Victor Barreto, 2288), com professores chegando às 10h00 e término previsto às 13h00. Haverá sorteio do orador da Colação! Atenção: levar água/lanche (não haverá venda no campus), não há isenção de estacionamento, evitar iluminador em excesso na maquiagem, fazer penteado abaixo das orelhas (por causa do barrete) e levar calçado confortável se for usar salto. Fotos liberadas em até 20 dias corridos.",
      linkWhats: "#midia",
      relevanteAds: true
    },
    {
      id: "att-0112-nota-cartaz",
      data: "01/12/2026",
      hora: "17:35",
      autor: "Comissão ADS",
      tag: "Votação",
      titulo: "Nota de Esclarecimento: E-mail Padrão da Unilasalle vs Cronograma SP Produtora (Sem Cartaz A3)",
      conteudo: "Quem ler o Comunicado PDF da Unilasalle notará uma menção padrão ao cartaz A3. Porém, o Cronograma Oficial específico da SP Produtora para TI + Engenharias (anexo ao mesmo e-mail) já NÃO inclui gravação com cartaz no roteiro de 7 etapas — confirmando que vale a decisão homologada do Modelo Árvore (100% Digital, 21 x 12 votos), com envio das fotos pelo portal até 24/01/2027.",
      linkWhats: "#votacao",
      relevanteAds: true
    },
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
      pergunta: "Onde baixo os vídeos da Plataforma 360° e quando saem as fotos oficiais da Prova de Togas?",
      resposta: "Os vídeos da Plataforma Giratória 360° (12/12) já estão liberados no link exclusivo https://gallery.revospin.com/#/d/kNWkiSkoYO — ATENÇÃO: o link expira em 30 dias (~13/01/2027)! Se o arquivo não abrir no celular, tente baixar pelo navegador no computador ou fale com o suporte da SP Produtora caso falte algum vídeo. Já as fotos e vídeos oficiais da Prova de Togas serão disponibilizados diretamente no Portal do Formando da SP Produtora em cerca de 20 dias (observando o período de recesso de fim de ano)."
    },
    {
      pergunta: "Quantos convidados cada formando poderá levar na Colação de Grau (06/03/2027)?",
      resposta: "Conforme comunicado oficial do Setor de Eventos da Unilasalle (17/12/2026), o limite exato de convidados por formando será divulgado até o dia 23/12/2026, após reunião com os responsáveis pelo espaço e a produtora parceira para liberação do Plano de Prevenção e Proteção Contra Incêndios (PPCI)."
    },
    {
      pergunta: "Quem foi sorteado(a) como Orador(a) oficial da nossa solenidade?",
      resposta: "No sorteio realizado pelo Setor de Eventos durante a Prova de Togas (12/12), a oradora oficial escolhida para representar todas as turmas da solenidade (TI + Engenharias) foi Helena (Engenharia de Produção)."
    },
    {
      pergunta: "Como funciona a nova aba 'Enviar Música' e a música coletiva de entrada da turma?",
      resposta: "A SP Produtora habilitará no Portal do Formando a aba 'Enviar Música'. Cada aluno deve enviar sua música individual em MP3 (até 8MB, qualidade 160kbps+), selecionar o ponto de início no mini player (▶️) e confirmar (⏰✅), deixando pelo menos 1m30s de margem de segurança no restante do arquivo (prazo: 24/01/2027). Além disso, foi confirmado em 16/12 que, pelo protocolo da Unilasalle, teremos UMA música coletiva de entrada exclusiva por turma (a comissão de ADS alinhará a escolha com os colegas!)."
    },
    {
      pergunta: "Qual o horário exato de ADS e precisamos ficar até as 13h00?",
      resposta: "ADS é a primeira turma do dia! Os 10 formandos de ADS iniciam pontualmente às 09h00 (chegar às 08h45) no Espaço Multicultural (ao lado da Biblioteca — Av. Victor Barreto, 2288, Centro, Canoas/RS) e os professores de ADS chegam às 10h00. O horário de 13h00 que consta no PDF da SP Produtora é a previsão de encerramento GERAL de todos os 8 cursos juntos (Eng. de Produção só começa às 10h com professores às 11h30). Os formandos de ADS não saem junto com os familiares após a 1ª etapa, mas permanecem apenas até concluir todas as etapas do roteiro da turma (tendendo a encerrar antes das 13h, salvo necessidade no sorteio do orador). Atenção: NÃO haverá isenção de tarifa de estacionamento."
    },
    {
      pergunta: "O e-mail da Unilasalle falou de cartaz A3 — preciso levar cartaz no dia 12/12?",
      resposta: "NÃO! O e-mail da Unilasalle usa um texto institucional padrão para todas as formaturas. Porém, no Cronograma Oficial da SP Produtora específico da nossa solenidade (TI + Engenharias, anexo ao mesmo e-mail de 01/12), NÃO existe etapa de gravação com cartaz, confirmando a vitória homologada do Modelo Árvore (100% Digital, 21 x 12 votos), cujas fotos são enviadas pelo portal até 24/01/2027."
    },
    {
      pergunta: "Quais as orientações oficiais de vestimenta, maquiagem, penteado e calçados para 12/12?",
      resposta: "Formandos: roupas leves, preferencialmente calça preta, sapatos e meias pretas (PROIBIDO usar apenas roupas íntimas sob a toga). Para foto de turma sem toga sem camiseta personalizada, usar camiseta preta lisa. Levar calçado confortável/rasteirinha para deslocamento (quem quiser salto alto nas fotos deve trocá-lo só na hora dos cliques). Maquiagem diurna com acabamento mais fosco, SEM iluminador em excesso e evitar tons muito coloridos (levar itens para retoque). Penteados feitos da altura das orelhas para baixo, evitando grampos, piercings e acessórios pontiagudos por causa do barrete. Familiares: traje livre no estilo da família."
    },
    {
      pergunta: "Crianças contam no limite de convidados? Os familiares ficam até o final?",
      resposta: "São permitidos até 8 acompanhantes por formando (com 4 poses/combinações nas fotos). Conforme comunicado oficial da Unilasalle (01/12), crianças de até 5 anos NÃO contam no limite. Após realizarem suas fotos externas, os familiares devem ir embora / deixar o local, enquanto os formandos permanecem até concluir todas as etapas do roteiro da turma (encerramento geral de todos os 8 cursos previsto para ~13h). Caso algum familiar precise de cadeira de rodas, solicitar previamente em eventos@unilasalle.edu.br."
    },
    {
      pergunta: "Vai ter comida/bebida à venda no campus? Quando saem as fotos da Prova de Togas?",
      resposta: "NÃO haverá comercialização de alimentos e bebidas no campus — leve água e lanches leves! Também é proibido o consumo de bebidas alcoólicas e a entrada de animais de estimação. A produtora não se responsabiliza por bens pessoais. As fotos da Prova de Toga serão disponibilizadas em até 20 dias corridos após o evento (previsão: até 01/01/2027). No mesmo dia 12/12 também será feito o sorteio do orador da Colação de Grau!"
    },
    {
      pergunta: "Preciso pagar o valor de R$ 0,01 que aparece no portal da SP Produtora?",
      resposta: "NÃO! A representante oficial da SP Produtora (Paola) esclareceu expressamente no WhatsApp: desconsidere qualquer cobrança de R$ 0,01 no sistema. O valor da formatura é quitado diretamente com a Unilasalle via CASA (e lembre-se: somente quem concluiu a assinatura do contrato e pagamento da Colação Presencial pode participar da Prova de Toga). O portal da SP serve unicamente para upload das mídias (músicas/fotos) e consulta do material posteriormente."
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
      papel: "Organização institucional, protocolo, salas e pedido prévio de cadeira de rodas (eventos@unilasalle.edu.br)",
      whatsapp: "+555195719015",
      whatsappFormatado: "(51) 9571-9015 • eventos@unilasalle.edu.br",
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
      nome: "EstaFácil UniLaSalle Canoas (Estacionamento)",
      papel: "Cadastro de placa como aluno e informações de tarifa unitária (~R$ 9) no campus",
      whatsapp: "+5551995255633",
      whatsappFormatado: "(51) 99525-5633",
      horario: "Atendimento via WhatsApp",
      link: "https://wa.me/5551995255633",
      tag: "Campus"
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
