/**
 * AProve — Simulado 08 Completo (16/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_PIE_S8 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 440 190" width="100%" role="img" aria-label="Comunidades visitadas por categoria">
        <text x="220" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Unidades em Áreas de PCTs (Total: 60)</text>
        <path d="M 110 105 L 110 45 A 60 60 0 0 1 110 165 Z" fill="#1D5FD1" />
        <path d="M 110 105 L 110 165 A 60 60 0 0 1 52.94 86.46 Z" fill="#0F2D52" />
        <path d="M 110 105 L 52.94 86.46 A 60 60 0 0 1 110 45 Z" fill="#10B981" />
        <rect x="200" y="54" width="14" height="14" rx="3" fill="#1D5FD1"/><text x="222" y="66" font-size="12" fill="#1E293B">Quilombolas: 50% (30)</text>
        <rect x="200" y="84" width="14" height="14" rx="3" fill="#0F2D52"/><text x="222" y="96" font-size="12" fill="#1E293B">Extrativistas: 30% (18)</text>
        <rect x="200" y="114" width="14" height="14" rx="3" fill="#10B981"/><text x="222" y="126" font-size="12" fill="#1E293B">Indígenas: 20% (12)</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 8,
    title: "Simulado 08",
    date: "16/12/2026",
    focus: "Povos e Comunidades Tradicionais (PCTs), AIOs, OIT 169 e Concordância Verbal",
    texts: {
      T1: {
        title: "Escutar antes de perguntar: o diálogo com comunidades tradicionais",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Em diferentes regiões do Brasil, existem povos e comunidades tradicionais que mantêm laços profundos com a terra, as águas e as florestas. Quilombolas, indígenas, pescadores artesanais, extrativistas e vazanteiros organizam sua produção a partir de saberes transmitidos há gerações.",
          "Para realizar uma pesquisa estatística nesses territórios, não basta chegar com um questionário pronto. O diálogo prévio com as lideranças locais explica o objetivo do levantamento, esclarece dúvidas e constrói confiança antes mesmo da primeira entrevista.",
          "Durante a conversa, o respeito à identidade declarada pelo próprio morador é fundamental. Ninguém deve ser corrigido ou pressionado a escolher apenas um pertencimento quando sua história reúne múltiplas raízes culturais.",
          "Além disso, quando há diferenças de língua ou costumes específicos, o apoio de um guia-intérprete da própria comunidade facilita a comunicação e garante que cada resposta seja compreendida com fidelidade."
        ]
      },
      T2: {
        title: "A precisão das palavras na escrita oficial",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Redigir relatórios claros e corretos faz parte da rotina de qualquer atividade técnica. Pequenos deslizes de concordância entre o verbo e o sujeito podem comprometer a clareza da mensagem e transmitir impressão de descuido.",
          "Um ponto que costuma gerar dúvida envolve verbos impessoais, como 'haver' no sentido de existir e 'fazer' indicando tempo decorrido. Nesses casos, como não há sujeito, o verbo permanece sempre na terceira pessoa do singular.",
          "Observar quem pratica a ação ou se o verbo é impessoal torna a escrita mais segura e alinhada à norma-padrão."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "Segundo o segundo parágrafo do Texto I, o diálogo prévio com as lideranças locais antes das entrevistas serve para",
        options: [
          "explicar o objetivo do levantamento, esclarecer dúvidas e construir confiança.",
          "substituir a aplicação do questionário junto aos moradores.",
          "definir quais moradores podem ou não declarar sua identidade.",
          "dispensar o apoio de guia-intérprete em áreas com língua própria.",
          "impedir que comunidades tradicionais participem da pesquisa."
        ],
        answer: 0,
        comment: "O segundo parágrafo aponta que o diálogo prévio explica o objetivo do levantamento, esclarece dúvidas e constrói confiança.",
        tip: "Localize no 2º parágrafo as três finalidades do diálogo prévio."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de afirmar que o respeito à identidade declarada pelo morador é fundamental e que não se deve pressioná-lo a escolher apenas um pertencimento (parágrafo 3), o autor",
        options: [
          "destaca que o apoio de um guia-intérprete facilita a comunicação quando há diferenças de língua ou costumes.",
          "critica a transmissão de saberes entre gerações.",
          "afirma que pescadores artesanais não mantêm laços com as águas.",
          "conclui que os questionários devem ser aplicados sem conversa prévia.",
          "nega a existência de múltiplas raízes culturais."
        ],
        answer: 0,
        comment: "O quarto parágrafo segue exatamente tratando do papel do guia-intérprete quando há diferenças de língua ou costumes.",
        tip: "Leia o 4º parágrafo para verificar a continuidade após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, em \"Para realizar uma pesquisa estatística nesses territórios\", a expressão \"nesses territórios\" retoma",
        options: [
          "os espaços onde vivem os povos e comunidades tradicionais citados no primeiro parágrafo.",
          "as capitais estaduais do país.",
          "os escritórios centrais de pesquisa.",
          "os questionários impressos.",
          "as respostas coletadas."
        ],
        answer: 0,
        comment: "'Nesses territórios' retoma os lugares ocupados por quilombolas, indígenas, pescadores artesanais, extrativistas e vazanteiros.",
        tip: "'Nesses' aponta para o referente plural mencionado anteriormente."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"quando sua história reúne múltiplas raízes culturais\", o vocábulo \"quando\" expressa circunstância de",
        options: [
          "tempo / situação em que algo ocorre.",
          "finalidade.",
          "consequência.",
          "oposição.",
          "comparação."
        ],
        answer: 0,
        comment: "'Quando' situa temporalmente/condicionalmente a circunstância em que a história reúne múltiplas raízes.",
        tip: "'Quando' é conjunção temporal."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No último parágrafo do Texto I, a expressão \"com fidelidade\" (em \"compreendida com fidelidade\") equivale semanticamente a",
        options: [
          "com exatidão.",
          "com pressa.",
          "com desconfiança.",
          "com dúvida.",
          "com omissão."
        ],
        answer: 0,
        comment: "Compreender uma resposta 'com fidelidade' significa compreendê-la com exatidão, sem distorções.",
        tip: "Fidelidade na tradução/compreensão = exatidão, precisão."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão.",
        options: [
          "Existem povos e comunidades tradicionais em todas as regiões do Brasil.",
          "Haviam muitas dúvidas sobre o acesso à comunidade ribeirinha.",
          "Fazem dez anos que aquela associação foi criada.",
          "Devem haver outras famílias trabalhando naquela reserva.",
          "Falta informações sobre os horários da travessia."
        ],
        answer: 0,
        comment: "'Existem povos e comunidades tradicionais' concorda no plural com o sujeito composto. 'Haver' (= existir, inclusive em 'devem haver' → 'deve haver') e 'fazer' (tempo) são impessoais e ficam no singular; em E, 'faltam informações'.",
        tip: "'Existir' concorda com o sujeito; 'haver' (= existir) e 'fazer' (tempo) ficam sempre no singular."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a frase em que o verbo destacado concorda corretamente com o sujeito, segundo a norma-padrão.",
        options: [
          "Realizaram-se entrevistas com todas as famílias da comunidade.",
          "Necessita-se de informações detalhadas sobre as áreas.",
          "Aluga-se barcos para o transporte até a ilha.",
          "A maioria dos moradores compareceram à reunião.",
          "As alternativas A e B estão corretas."
        ],
        answer: 4,
        comment: "Em A, 'se' é partícula apassivadora e o verbo concorda com o sujeito paciente plural ('entrevistas'). Em B, 'se' é índice de indeterminação do sujeito (VTI + 'de') e o verbo fica no singular ('Necessita-se'). Em C o correto seria 'Alugam-se barcos'.",
        tip: "VTD + se = concorda com o sujeito ('Realizaram-se entrevistas'); VTI + se = singular ('Necessita-se de...')."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado corretamente.",
        options: [
          "O diálogo prévio levou tranquilidade à comunidade local.",
          "Os técnicos viajaram à barco até a aldeia.",
          "Não houve objeção à nenhuma pergunta do questionário.",
          "O guia apresentou a equipe à elas.",
          "A reunião ocorreu à partir das nove horas."
        ],
        answer: 0,
        comment: "'Levou tranquilidade à comunidade' une preposição 'a' + artigo 'a' ('a comunidade'). Não ocorre crase antes de 'barco', 'nenhuma', pronome 'elas' nem em 'a partir de'.",
        tip: "Troque 'a comunidade' por 'o povoado': 'levou tranquilidade ao povoado' → 'à comunidade'."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T2",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "Os relatórios técnicos, exigem clareza e correção.",
          "Nesses casos, o verbo permanece sempre na terceira pessoa do singular.",
          "Os verbos impessoais, não possuem sujeito.",
          "A clareza da mensagem, depende da concordância correta.",
          "O cuidado na escrita, evita dúvidas de interpretação."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial deslocado ('Nesses casos'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, os verbos 'haver' (no sentido de existir) e 'fazer' (indicando tempo decorrido) permanecem na terceira pessoa do singular porque",
        options: [
          "são verbos impessoais, ou seja, não possuem sujeito.",
          "concordam sempre com o complemento no plural.",
          "indicam apenas ações futuras.",
          "substituem todos os substantivos da frase.",
          "são usados exclusivamente na linguagem oral."
        ],
        answer: 0,
        comment: "O segundo parágrafo explica que, por serem impessoais e não possuírem sujeito, permanecem na 3ª pessoa do singular.",
        tip: "Sem sujeito (oração sem sujeito) = verbo na 3ª pessoa do singular."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"como 'haver' no sentido de existir\", o termo \"como\" introduz",
        options: [
          "exemplificação.",
          "oposição.",
          "conclusão.",
          "tempo.",
          "condição."
        ],
        answer: 0,
        comment: "'Como' apresenta exemplos de verbos impessoais ('haver' e 'fazer').",
        tip: "'Como' antes de exemplos equivale a 'por exemplo / tais como'."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "técnica — dúvida — possível",
          "número — vôo — prática",
          "média — idéia — crítica",
          "público — crêem — órgão",
          "mensagem — dêem — saude"
        ],
        answer: 0,
        comment: "'Técnica' e 'dúvida' são proparoxítonas; 'possível' é paroxítona em 'l'. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas são todas acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"O treinamento ocorreu _______ duas semanas e tratou _______ concordância verbal.\"",
        options: [
          "há — acerca da",
          "a — há cerca da",
          "há — à cerca da",
          "a — acerca da",
          "há cerca — a cerca da"
        ],
        answer: 0,
        comment: "'Há duas semanas' indica tempo passado; 'acerca da concordância' equivale a 'sobre a concordância'.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "O respeito às regras gramaticais melhora a clareza do texto.",
          "Os alunos assistiram a palestra sobre comunidades tradicionais.",
          "Eles obedeceram todos os protocolos da equipe.",
          "O técnico preferiu viajar de barco do que ir pela trilha.",
          "A coordenação informou os agentes sobre o roteiro."
        ],
        answer: 0,
        comment: "'Respeito às regras' está correto (respeito a + as regras). 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "'Respeito a + as = respeito às' (crase obrigatória)."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No primeiro parágrafo do Texto II, em \"Redigir relatórios claros e corretos\", as palavras \"claros\" e \"corretos\" classificam-se como",
        options: [
          "adjetivos.",
          "advérbios.",
          "substantivos.",
          "preposições.",
          "conjunções."
        ],
        answer: 0,
        comment: "'Claros' e 'corretos' qualificam o substantivo 'relatórios', sendo ambos adjetivos.",
        tip: "Palavras que caracterizam o substantivo ('relatórios claros e corretos') são adjetivos."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Gráficos de Setores / Porcentagem",
        stem: `Com base no gráfico de unidades em áreas de PCTs: ${SVG_PIE_S8} a quantidade de unidades quilombolas supera a de unidades indígenas em`,
        options: [
          "12 unidades.",
          "15 unidades.",
          "18 unidades.",
          "20 unidades.",
          "24 unidades."
        ],
        answer: 2,
        comment: "Quilombolas = 30; Indígenas = 12. Diferença: 30 - 12 = 18 unidades.",
        tip: "50% - 20% = 30% de 60 = 18 unidades."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em uma comunidade com 140 famílias, 85% participaram da reunião inicial. Quantas famílias NÃO participaram da reunião inicial?",
        options: [
          "14.",
          "18.",
          "21.",
          "24.",
          "28."
        ],
        answer: 2,
        comment: "Não participaram = 100% - 85% = 15%. 15% de 140 = 0,15 × 140 = 21 famílias.",
        tip: "10% de 140 = 14; 5% de 140 = 7; 14 + 7 = 21."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Uma embarcação percorre 54 km em 3 horas com velocidade constante. Quantos quilômetros percorrerá em 5 horas?",
        options: [
          "72 km.",
          "80 km.",
          "85 km.",
          "90 km.",
          "108 km."
        ],
        answer: 3,
        comment: "54 / 3 = 18 km/h. Em 5 horas: 5 × 18 = 90 km.",
        tip: "Ache a velocidade por hora (18 km/h) e multiplique por 5."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De 360 cestas distribuídas, 1/3 foi para a Comunidade A e, do restante, 3/8 foi para a Comunidade B. Quantas cestas sobraram?",
        options: [
          "120.",
          "135.",
          "150.",
          "165.",
          "180."
        ],
        answer: 2,
        comment: "Comunidade A: 1/3 de 360 = 120 → restam 240. Comunidade B: 3/8 de 240 = 90 → sobram 240 - 90 = 150 cestas.",
        tip: "360 - 120 = 240; 3/8 de 240 = 3 × 30 = 90; 240 - 90 = 150."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "A soma de três números inteiros consecutivos é 84. Qual é o maior desses três números?",
        options: [
          "27.",
          "28.",
          "29.",
          "30.",
          "31."
        ],
        answer: 2,
        comment: "(x - 1) + x + (x + 1) = 84 → 3x = 84 → x = 28. Os números são 27, 28 e 29. Maior = 29.",
        tip: "O termo do meio de 3 consecutivos é sempre Soma / 3 = 84 / 3 = 28 → maior = 29."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma reserva extrativista possui 18,5 km² de extensão. Em hectares (1 km² = 100 ha), essa área corresponde a",
        options: [
          "185 ha.",
          "1.850 ha.",
          "18.500 ha.",
          "185.000 ha.",
          "1,85 ha."
        ],
        answer: 1,
        comment: "18,5 × 100 = 1.850 ha.",
        tip: "De km² para hectare, multiplique por 100."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "MMC",
        stem: "Dois barcos fazem transporte fluvial saindo do mesmo porto: um a cada 4 dias e outro a cada 6 dias. Se saíram juntos hoje, daqui a quantos dias sairão juntos novamente?",
        options: [
          "8 dias.",
          "10 dias.",
          "12 dias.",
          "18 dias.",
          "24 dias."
        ],
        answer: 2,
        comment: "MMC(4, 6) = 12 dias.",
        tip: "Múltiplos de 6: 6, 12 (divisível por 4) → 12 dias."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um terreno retangular tem 50 m de comprimento e 32 m de largura. A área desse terreno, em metros quadrados, é",
        options: [
          "164 m².",
          "800 m².",
          "1.500 m².",
          "1.600 m².",
          "3.200 m²."
        ],
        answer: 3,
        comment: "Área = 50 × 32 = 1.600 m².",
        tip: "50 × 32 = (100 / 2) × 32 = 100 × 16 = 1.600 m²."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Volume e Litros",
        stem: "Um recipiente contém 3.200 cm³ de líquido. Sabendo que 1 litro equivale a 1.000 cm³, esse volume corresponde a",
        options: [
          "0,32 litro.",
          "3,2 litros.",
          "32 litros.",
          "320 litros.",
          "3.200 litros."
        ],
        answer: 1,
        comment: "3.200 / 1.000 = 3,2 litros.",
        tip: "1 L = 1 dm³ = 1.000 cm³. Divida cm³ por 1.000 para obter litros."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um artesão vendeu 12 cestos a R$ 35,00 cada e gastou R$ 145,00 com materiais. Quanto sobrou de lucro líquido?",
        options: [
          "R$ 255,00.",
          "R$ 265,00.",
          "R$ 275,00.",
          "R$ 285,00.",
          "R$ 295,00."
        ],
        answer: 2,
        comment: "Venda = 12 × 35 = R$ 420,00. Lucro = 420 - 145 = R$ 275,00.",
        tip: "12 × 35 = 420; 420 - 145 = 275."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Média Aritmética",
        stem: "As produções de castanha (em latas) de quatro famílias foram: 18, 24, 20 e 26. A média aritmética por família foi",
        options: [
          "20.",
          "21.",
          "22.",
          "23.",
          "24."
        ],
        answer: 2,
        comment: "(18 + 24 + 20 + 26) / 4 = 88 / 4 = 22 latas.",
        tip: "18 + 22 = 40; 24 + 26 = 50 → soma = 88; 88 / 4 = 22."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Mediana",
        stem: "As idades de seis lideranças comunitárias presentes em uma reunião são: 54, 42, 61, 48, 50 e 58 anos. A mediana dessas idades é",
        options: [
          "49 anos.",
          "50 anos.",
          "52 anos.",
          "54 anos.",
          "56 anos."
        ],
        answer: 2,
        comment: "Ordem crescente: 42, 48, [50, 54], 58, 61 → Mediana = (50 + 54) / 2 = 52 anos.",
        tip: "Com 6 valores ordenados, tire a média entre o 3º (50) e o 4º (54)."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:250.000, a distância entre duas comunidades é de 8 cm. Na realidade, essa distância equivale a",
        options: [
          "2 km.",
          "8 km.",
          "16 km.",
          "20 km.",
          "25 km."
        ],
        answer: 3,
        comment: "8 × 250.000 = 2.000.000 cm = 20.000 m = 20 km.",
        tip: "Na escala 1:250.000, 1 cm = 2,5 km → 8 × 2,5 = 20 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Uma caixa retangular tem dimensões 10 cm, 6 cm e 5 cm. O volume dessa caixa, em cm³, é",
        options: [
          "21 cm³.",
          "60 cm³.",
          "150 cm³.",
          "280 cm³.",
          "300 cm³."
        ],
        answer: 4,
        comment: "Volume = 10 × 6 × 5 = 300 cm³.",
        tip: "6 × 5 = 30; 30 × 10 = 300 cm³."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em uma comunidade com 72 moradores adultos, a razão entre pescadores e agricultores é de 5 para 3. Quantos são os pescadores?",
        options: [
          "27.",
          "36.",
          "40.",
          "45.",
          "54."
        ],
        answer: 3,
        comment: "Total de partes = 5 + 3 = 8. Cada parte = 72 / 8 = 9. Pescadores = 5 × 9 = 45.",
        tip: "72 / 8 = 9 por parte → 5 × 9 = 45."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs — Diversidade de Grupos",
        stem: "De acordo com a apostila (p. 39–40), entre os Povos e Comunidades Tradicionais reconhecidos no contexto do 12º Censo Agropecuário, incluem-se",
        options: [
          "povos indígenas, quilombolas, povos ciganos, pescadores artesanais, extrativistas (como quebradeiras de coco-de-babaçu e raizeiros), caiçaras, retireiros, caatingueiros, morroquianos, vazanteiros, fundos e fechos de pasto e pantaneiros.",
          "apenas moradores de edifícios comerciais em capitais.",
          "somente servidores públicos de órgãos federais.",
          "exclusivamente proprietários de grandes usinas industriais.",
          "apenas imigrantes europeus recém-chegados."
        ],
        answer: 0,
        comment: "As páginas 39 e 40 citam expressamente essa diversidade de Povos e Comunidades Tradicionais no Brasil.",
        tip: "PCTs englobam indígenas, quilombolas, ciganos e diversas comunidades tradicionais ligadas aos biomas brasileiros."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs — Autodeclaração e Multiplicidade",
        stem: "Sobre a declaração de pertencimento étnico ou comunitário (p. 40), assinale a alternativa correta.",
        options: [
          "É autodeclaratória, devendo o recenseador registrar a resposta do informante sem questionar, julgar ou exigir documentos comprobatórios, aceitando inclusive a multiplicidade de identidades.",
          "Exige apresentação de registro em cartório para ser aceita.",
          "Proíbe que o informante declare mais de uma identidade.",
          "Deve ser preenchida pelo recenseador com base em sua própria opinião.",
          "Só vale se todos os vizinhos concordarem."
        ],
        answer: 0,
        comment: "A página 40 destaca a autodeclaração sem julgamentos e a aceitação da multiplicidade de identidades.",
        tip: "Autodeclaração + multiplicidade permitida + zero julgamento."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs — Três Categorias de Áreas",
        stem: "De acordo com o quadro da página 40, as áreas de Povos e Comunidades Tradicionais são organizadas em três categorias:",
        options: [
          "territórios oficialmente reconhecidos pelo Estado brasileiro; agrupamentos identificados pelo IBGE; e Áreas de Interesse Operacional (AIOs) de PCTs.",
          "áreas urbanas de alta densidade; massas d'água; e linhas secas.",
          "estados; municípios; e distritos.",
          "unidades prisionais; quartéis; e hospitais.",
          "lavouras permanentes; temporárias; e hidroponia."
        ],
        answer: 0,
        comment: "O quadro da página 40 divide exatamente nessas 3 categorias.",
        tip: "3 categorias de áreas de PCTs: oficiais do Estado + agrupamentos do IBGE + AIOs."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "AIOs — Características Operacionais",
        stem: "Sobre as Áreas de Interesse Operacional (AIOs) de PCTs (p. 41), é correto afirmar que",
        options: [
          "são delimitadas pelo IBGE para fins da operação censitária, independem da setorização (podendo ser menores ou maiores que um setor) e acionam perguntas específicas automaticamente no DMC.",
          "têm exatamente o mesmo tamanho de um município.",
          "excluem o setor da coleta de dados.",
          "impedem o funcionamento do GPS do DMC.",
          "não possuem nenhuma pergunta específica no questionário."
        ],
        answer: 0,
        comment: "A página 41 explica que as AIOs independem da setorização e carregam perguntas específicas automaticamente no DMC.",
        tip: "AIO = independente do setor + perguntas automáticas no DMC."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Consulta Prévia — Convenção 169 da OIT",
        stem: "Antes do início da coleta em setores de Povos e Comunidades Tradicionais (p. 41–42), realiza-se consulta prévia às lideranças comunitárias, procedimento respaldado pela",
        options: [
          "Convenção nº 169 da Organização Internacional do Trabalho (OIT).",
          "Convenção de Trânsito Rodoviário.",
          "Lei de Diretrizes Orçamentárias.",
          "Norma de Edificações Urbanas.",
          "Portaria de Pesque-Pague."
        ],
        answer: 0,
        comment: "A Convenção 169 da OIT respalda a consulta prévia às lideranças comunitárias (p. 41–42).",
        tip: "Consulta prévia = Convenção 169 da OIT."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Terras Indígenas — Idioma e Guia-Intérprete",
        stem: "Conforme a página 42, em Terras Indígenas, aproximadamente 67,1% da população fala português. Quando houver necessidade de tradução ou orientação cultural na abordagem, conta-se com",
        options: [
          "guia-intérprete, em articulação com órgãos como FUNAI e SESAI.",
          "advogado particular contratado pelo recenseador.",
          "agência bancária local.",
          "prefeitura do estado vizinho.",
          "polícia rodoviária."
        ],
        answer: 0,
        comment: "A página 42 traz o percentual de 67,1% e o apoio de guia-intérprete articulado com FUNAI e SESAI.",
        tip: "67,1% falam português | Apoio: guia-intérprete (FUNAI/SESAI)."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Sigilo Estatístico com Lideranças",
        stem: "Mesmo havendo diálogo e articulação prévia com lideranças de uma comunidade tradicional (p. 42), o Recenseador deve",
        options: [
          "manter rigorosamente o sigilo estatístico das respostas individuais de cada família/produtor, não revelando dados individuais às lideranças nem a terceiros.",
          "entregar uma cópia de cada questionário preenchido ao líder comunitário.",
          "ler em voz alta as respostas de um vizinho para o outro.",
          "publicar a produção individual de cada família no mural da comunidade.",
          "dispensar o sigilo quando a comunidade for pequena."
        ],
        answer: 0,
        comment: "O sigilo estatístico protege todas as respostas individuais, inclusive perante lideranças comunitárias (p. 42).",
        tip: "Diálogo com lideranças = sim; revelar respostas individuais = NUNCA."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Agrupamentos Indígenas e Quilombolas — Critério 15+",
        stem: "Segundo a página 37, tanto o Agrupamento Indígena quanto o Agrupamento Quilombola caracterizam-se pela presença de",
        options: [
          "15 ou mais indivíduos residentes.",
          "50 ou mais prédios comerciais.",
          "100 ou mais indústrias.",
          "no máximo 3 moradores.",
          "mais de 1.000 km²."
        ],
        answer: 0,
        comment: "O critério numérico comum a ambos na página 37 é 15 ou mais indivíduos.",
        tip: "Agrupamento Indígena e Quilombola = 15 ou mais indivíduos."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária — Coletiva vs. Individual",
        stem: "Em uma Terra Indígena ou Reserva Extrativista com exploração comunitária (p. 66), quando as famílias trabalham juntas na mesma área e repartem a colheita entre si, preenche-se",
        options: [
          "apenas um questionário (produção coletiva).",
          "um questionário para cada família.",
          "um questionário para cada morador.",
          "nenhum questionário.",
          "dois questionários por hectare."
        ],
        answer: 0,
        comment: "Produção coletiva = apenas um questionário (p. 66).",
        tip: "Coletiva = 1 questionário | Individual por família = 1 por família."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Reservas Extrativistas — Subsistência",
        stem: "De acordo com as notas da página 66, nas reservas extrativistas a subsistência das populações tradicionais baseia-se",
        options: [
          "no extrativismo, complementado por agricultura de subsistência e criação de animais de pequeno porte, com uso sustentável.",
          "exclusivamente na mineração pesada.",
          "na construção de grandes centros comerciais.",
          "na criação de animais de laboratório.",
          "na hotelaria de luxo."
        ],
        answer: 0,
        comment: "Nota 4 da página 66.",
        tip: "Reserva extrativista = extrativismo + subsistência/pequeno porte + uso sustentável."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa (2025)",
        stem: "De acordo com as páginas 32 e 33, quantos municípios e quantos distritos existem no Brasil segundo a Divisão Político-Administrativa (2025)?",
        options: [
          "5.569 municípios e 10.744 distritos.",
          "5.570 municípios e 645 distritos.",
          "27 municípios e 5.569 distritos.",
          "10.744 municípios e 5.569 distritos.",
          "566 municípios e 27 distritos."
        ],
        answer: 0,
        comment: "5.569 municípios e 10.744 distritos (além de 27 UFs e ~645 subdistritos) (p. 32–33).",
        tip: "5.569 municípios | 10.744 distritos | ~645 subdistritos."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo — Estrutura",
        stem: "No exemplo de geocódigo da página 34 (51 04104 05 00 0016), os quatro últimos dígitos (0016) identificam",
        options: [
          "o Setor censitário.",
          "a Unidade da Federação.",
          "o Município.",
          "o Distrito.",
          "o Subdistrito."
        ],
        answer: 0,
        comment: "Ordem: UF (51) → Município (04104) → Distrito (05) → Subdistrito (00) → Setor (0016) (p. 34).",
        tip: "Últimos 4 dígitos do geocódigo = Setor censitário."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE — 7 Componentes",
        stem: "Qual item abaixo faz parte dos 7 componentes oficiais do endereço no padrão do CNEFE (p. 43)?",
        options: [
          "Ponto de referência.",
          "CPF do proprietário.",
          "Nome completo do gerente.",
          "Número do título de eleitor.",
          "Valor da safra."
        ],
        answer: 0,
        comment: "Os 7 componentes são: Logradouro, Localidade, CEP, Número e modificador, Complemento, Ponto de referência e Coordenadas geográficas (p. 43).",
        tip: "Nunca há dados pessoais (CPF, nome) no endereço CNEFE."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço — Localidade",
        stem: "Ao preencher o componente \"Localidade\" em áreas rurais (p. 45), o Recenseador deve",
        options: [
          "informar o nome pelo qual o povoado, comunidade, assentamento ou região rural é conhecido localmente, evitando termos genéricos como 'zona rural' ou 'interior'.",
          "escrever sempre apenas 'zona rural'.",
          "colocar o nome completo do morador mais antigo.",
          "deixar em branco mesmo quando houver povoado conhecido.",
          "repetir o nome do estado."
        ],
        answer: 0,
        comment: "A página 45 orienta a registrar o nome específico da localidade/comunidade/assentamento e evitar expressões genéricas.",
        tip: "Localidade rural: use o nome específico (povoado, assentamento, comunidade), nunca 'zona rural'."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas — Captura Rural",
        stem: "Em áreas rurais, o ponto preferencial para capturar manualmente as coordenadas geográficas de um estabelecimento agropecuário (p. 49–50) é",
        options: [
          "na entrada da sede do estabelecimento.",
          "na praça central da capital do estado.",
          "dentro do ônibus durante a viagem.",
          "no escritório da prefeitura.",
          "na margem de um rio fora do setor."
        ],
        answer: 0,
        comment: "A página 50 orienta capturar manualmente preferencialmente na entrada da sede do estabelecimento.",
        tip: "Entrada da sede = local preferencial para capturar coordenadas rurais."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Data e Período de Referência",
        stem: "No 12º Censo Agropecuário, a coleta ocorre em 2027, mas os dados investigados referem-se à data de __________ e ao período de __________ (p. 51).",
        options: [
          "31/12/2026 — 01/01/2026 a 31/12/2026.",
          "31/12/2027 — 01/01/2027 a 31/12/2027.",
          "01/01/2026 — 01/01/2025 a 31/12/2025.",
          "31/12/2025 — 01/01/2025 a 31/12/2025.",
          "01/07/2026 — 01/07/2026 a 31/12/2026."
        ],
        answer: 0,
        comment: "Data de referência = 31/12/2026; Período de referência = 01/01/2026 a 31/12/2026 (p. 51).",
        tip: "Coleta em 2027; referência em 2026 (31/12/2026)."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Unidades Excluídas — Hortos, Escolas e Conventos",
        stem: "Segundo a página 54, são excluídos da coleta do 12º Censo Agropecuário:",
        options: [
          "hortos florestais públicos/ornamentais sem produção comercial/subsistência enquadrada, escolas profissionalizantes, conventos, hospitais, prisões e hotéis-fazenda.",
          "sítios familiares produtores de feijão e mandioca.",
          "assentamentos rurais com produção agrícola.",
          "viveiros comerciais de camarão.",
          "lavouras permanentes de café."
        ],
        answer: 0,
        comment: "Esses locais constam expressamente na lista de exclusões da página 54.",
        tip: "Horto, escola profissionalizante, convento, hospital, prisão e hotel-fazenda = excluídos."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Um pescador artesanal ou extrativista que coleta produtos florestais em matas nativas sem área delimitada (p. 57) deve",
        options: [
          "ter sua atividade registrada e responder ao questionário como produtor sem área.",
          "ser ignorado por não ter escritura da mata.",
          "ser classificado como hotel-fazenda.",
          "ser registrado apenas se morar na capital.",
          "ser excluído do censo."
        ],
        answer: 0,
        comment: "Extrativistas sem área delimitada são recenseados como produtores sem área (p. 57).",
        tip: "Extrativista sem terra própria = produtor sem área (responde ao questionário)."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimentos de Indústrias",
        stem: "Quando uma indústria possui área de cultivo agrícola ou criação de animais vinculada (p. 59), o Censo Agropecuário investiga",
        options: [
          "somente a parte diretamente ligada à atividade agropecuária, florestal e aquícola.",
          "apenas a linha de montagem industrial.",
          "somente os impostos industriais.",
          "nada, pois indústrias são totalmente excluídas.",
          "apenas os salários dos diretores da fábrica."
        ],
        answer: 0,
        comment: "O Censo Agro investiga a parte agropecuária, florestal e aquícola; a atividade industrial fica para outras pesquisas do IBGE (p. 59).",
        tip: "Indústria com atividade rural: Censo Agro investiga só a parte agro/florestal/aquícola."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede vs. Maior Parte das Terras",
        stem: "Um estabelecimento contínuo sem Sede estende-se por dois setores do mesmo município: 40% no Setor A e 60% no Setor B (p. 61). Ele será recenseado",
        options: [
          "no Setor B, onde fica a maior parte de suas terras.",
          "no Setor A.",
          "em ambos os setores.",
          "em nenhum setor.",
          "no posto censitário sem vincular a setor."
        ],
        answer: 0,
        comment: "Sem Sede, vale o setor/município onde está a maior parte das terras (p. 61).",
        tip: "Sem Sede → maior parte das terras."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — Elementos que Cortam as Terras",
        stem: "Uma ferrovia e um riacho atravessam uma propriedade agropecuária (p. 62). Para o 12º Censo Agropecuário, essa propriedade",
        options: [
          "continua sendo considerada área contínua, pois rios, estradas e ferrovias não geram descontinuidade.",
          "divide-se obrigatoriamente em três estabelecimentos.",
          "torna-se produtor sem área.",
          "é excluída do censo.",
          "passa a ser setor urbano."
        ],
        answer: 0,
        comment: "Rios, estradas e ferrovias cortando as terras não caracterizam descontinuidade (p. 62).",
        tip: "Rio, estrada e ferrovia NÃO dividem área contínua."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — 4 Condições",
        stem: "Duas glebas separadas no mesmo município, administradas pela mesma pessoa, mas com equipes de trabalhadores totalmente distintas e maquinários separados (p. 61–63), formam",
        options: [
          "dois estabelecimentos agropecuários diferentes, pois não utilizam os mesmos recursos humanos e técnicos.",
          "um único estabelecimento.",
          "nenhum estabelecimento.",
          "uma unidade não recenseável.",
          "um agrupamento quilombola."
        ],
        answer: 0,
        comment: "Como faltam os mesmos recursos humanos e técnicos, não atendem às 4 condições simultâneas e são estabelecimentos diferentes (p. 63).",
        tip: "Faltou qualquer uma das 4 condições = estabelecimentos diferentes."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Em caso de litígio judicial envolvendo uma fazenda em 2026 (p. 65), quem responde como produtor no 12º Censo Agropecuário?",
        options: [
          "A pessoa que, na data de referência (31/12/2026), era responsável economicamente pela exploração.",
          "O juiz titular da comarca.",
          "O escrivão do cartório.",
          "Ninguém, pois áreas em litígio não são coletadas.",
          "O vizinho mais próximo."
        ],
        answer: 0,
        comment: "Litígio = responsável econômico pela exploração na data de referência (p. 65).",
        tip: "Litígio = responsável econômico em 31/12/2026."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "Um pomar recém-plantado de laranja ainda não produziu frutos em 2026 (p. 65–66). O Recenseador deve",
        options: [
          "recenseá-lo normalmente e registrar o motivo (pés novos) no campo Observações do DMC.",
          "excluí-lo do cadastro.",
          "inventar uma colheita mínima.",
          "classificá-lo como lazer.",
          "pular o endereço."
        ],
        answer: 0,
        comment: "Pés novos ou perda climática = recenseia e anota em Observações do DMC (p. 66).",
        tip: "Sem produção por pés novos = recenseia + Observações no DMC."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Censitária — CNQ e CEQ",
        stem: "De acordo com as páginas 12 e 13, o monitoramento da qualidade em nível nacional e em nível estadual cabe, respectivamente, ao",
        options: [
          "CNQ (vinculado à Sede) e ao CEQ (vinculado às SES).",
          "AOR e ao Recenseador.",
          "ACA e ao ACI.",
          "MME e ao DMC.",
          "CNEFE e ao SIGC."
        ],
        answer: 0,
        comment: "CNQ = nível nacional (Sede); CEQ = nível estadual (SES) (p. 12–13).",
        tip: "CNQ = Nacional | CEQ = Estadual."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — Lista Prévia",
        stem: "Ao percorrer o setor com o DMC (p. 21), as três ações possíveis na atualização da lista prévia são",
        options: [
          "confirmar, incluir e excluir endereços.",
          "apagar, imprimir e arquivar.",
          "vender, alugar e transferir.",
          "desenhar, pintar e recortar.",
          "ignorar, pular e fechar."
        ],
        answer: 0,
        comment: "Confirmar os existentes, incluir os novos e excluir os inexistentes (p. 21).",
        tip: "Lista prévia: confirmar + incluir + excluir."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — 5 Partes",
        stem: "Qual opção NÃO faz parte das 5 seções do Descritivo do Setor Censitário (p. 28)?",
        options: [
          "Relação nominal de todos os eleitores do município.",
          "Ponto Inicial e Ponto Final.",
          "Limites.",
          "Setores a serem excluídos.",
          "Acessibilidade e Observações."
        ],
        answer: 0,
        comment: "As 5 partes são: Ponto Inicial e Ponto Final; Limites; Setores a serem excluídos; Estruturas territoriais não setorizadas; e Acessibilidade e Observações (p. 28).",
        tip: "O descritivo trata do território do setor, nunca de lista de eleitores."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Perímetro Inalterável",
        stem: "Se houver divergência entre o limite descrito e a situação encontrada no terreno (p. 30), o Recenseador deve",
        options: [
          "comunicar imediatamente a supervisão, sem nunca alterar o perímetro do setor por conta própria.",
          "redesenhar o perímetro do setor no DMC.",
          "coletar o setor vizinho inteiro.",
          "desistir da entrevista.",
          "apagar o mapa do setor."
        ],
        answer: 0,
        comment: "O recenseador jamais altera o perímetro do setor; comunica imediatamente a supervisão (p. 30).",
        tip: "Perímetro do setor é inalterável pelo recenseador."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Rede Nacional do IBGE",
        stem: "Segundo a página 5, as 27 Superintendências Estaduais (SES) do IBGE localizam-se",
        options: [
          "26 nas capitais dos estados e 1 no Distrito Federal.",
          "todas no interior de São Paulo.",
          "apenas nas regiões Norte e Nordeste.",
          "em 27 municípios escolhidos por sorteio.",
          "exclusivamente nas fronteiras internacionais."
        ],
        answer: 0,
        comment: "26 nas capitais dos estados e 1 no Distrito Federal (p. 5).",
        tip: "27 SES = 26 capitais + 1 DF."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Missão Institucional do IBGE",
        stem: "A missão institucional do IBGE apresentada na página 4 consiste em",
        options: [
          "retratar o Brasil com informações necessárias ao conhecimento de sua realidade e ao exercício da cidadania.",
          "arrecadar tributos federais e estaduais.",
          "julgar processos trabalhistas rurais.",
          "fiscalizar rodovias federais.",
          "administrar hospitais públicos."
        ],
        answer: 0,
        comment: "Definição literal da missão institucional do IBGE na página 4.",
        tip: "Missão do IBGE = retratar o Brasil (conhecimento da realidade + cidadania)."
      }
    ]
  });
})();
