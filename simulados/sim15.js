/**
 * AProve — Simulado 15 Completo (23/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S15 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Propriedades e estabelecimentos levantados por setor">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Estabelecimentos Agropecuários por Setor</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">30</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">60</text>
        <rect x="86" y="78" width="52" height="90" rx="4" fill="#1D5FD1"/><text x="112" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">45</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Setor A</text>
        <rect x="176" y="98" width="52" height="70" rx="4" fill="#0F2D52"/><text x="202" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">35</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Setor B</text>
        <rect x="266" y="58" width="52" height="110" rx="4" fill="#1D5FD1"/><text x="292" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">55</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Setor C</text>
        <rect x="356" y="118" width="52" height="50" rx="4" fill="#10B981"/><text x="382" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">25</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Setor D</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 15,
    title: "Simulado 15",
    date: "23/12/2026",
    focus: "Propriedade Rural vs. Estabelecimento e Semântica/Coesão Cesgranrio",
    texts: {
      T1: {
        title: "A terra no papel e o trabalho que dá vida ao estabelecimento",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "No cotidiano do campo, é comum chamar qualquer terreno cercado de propriedade rural. Para a estatística agropecuária, porém, o olhar vai além do documento de registro em cartório: o que realmente importa é como a terra é organizada e explorada para produzir.",
          "Assim, uma única propriedade pode abrigar mais de um estabelecimento quando diferentes produtores exploram partes separadas dela, cada um cuidando da própria lavoura ou criação. Inversamente, duas ou três propriedades vizinhas exploradas em conjunto pelo mesmo produtor, sob administração única e com os mesmos recursos, formam um único estabelecimento.",
          "Compreender essa diferença evita que o levantamento fique preso apenas às escrituras e permite retratar com fidelidade quem de fato administra a produção.",
          "Desse modo, cada unidade produtiva recebe o registro adequado à sua realidade concreta no campo."
        ]
      },
      T2: {
        title: "Palavras que conectam ideias e dão clareza ao texto",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Um texto bem construído não é um simples amontoado de frases soltas. Para que o leitor acompanhe o raciocínio sem tropeços, os períodos precisam estar ligados por palavras que indicam causa, oposição, acréscimo ou conclusão.",
          "Além dos conectivos, pronomes e expressões que retomam termos já mencionados evitam repetições cansativas e mantêm a unidade do assunto ao longo dos parágrafos.",
          "Observar essas relações de sentido é o caminho mais seguro para compreender qualquer texto com precisão."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o segundo parágrafo do Texto I, duas ou três propriedades vizinhas formam um único estabelecimento quando",
        options: [
          "são exploradas em conjunto pelo mesmo produtor, sob administração única e com os mesmos recursos.",
          "possuem escrituras emitidas em cartórios de estados diferentes.",
          "são divididas entre produtores distintos sem ligação entre si.",
          "ficam abandonadas sem nenhuma produção ou administração.",
          "pertencem a prefeituras de municípios diferentes."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma literalmente que duas ou três propriedades vizinhas exploradas em conjunto pelo mesmo produtor, sob administração única e com os mesmos recursos, formam um único estabelecimento.",
        tip: "Localize no 2º parágrafo as condições para várias propriedades formarem 1 estabelecimento."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de explicar como uma propriedade pode ter mais de um estabelecimento ou várias propriedades formarem um único estabelecimento (parágrafo 2), o autor",
        options: [
          "mostra que compreender essa diferença evita prender-se apenas às escrituras e permite retratar quem administra a produção.",
          "afirma que apenas propriedades com escritura única são pesquisadas.",
          "critica a divisão de terras entre produtores familiares.",
          "descreve os impostos cobrados sobre propriedades rurais.",
          "conclui que propriedade e estabelecimento são sempre sinônimos."
        ],
        answer: 0,
        comment: "O terceiro parágrafo explica o benefício metodológico dessa distinção.",
        tip: "Leia o 3º parágrafo logo após o 2º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"Compreender essa diferença evita que o levantamento fique preso apenas às escrituras\", a expressão \"essa diferença\" retoma",
        options: [
          "a distinção entre propriedade rural (registro no papel) e estabelecimento agropecuário (unidade de exploração/produção).",
          "a separação entre cidades e rios.",
          "a distância entre dois cartórios.",
          "a diferença de preço entre grãos.",
          "a divisão entre estados e distritos."
        ],
        answer: 0,
        comment: "'Essa diferença' retoma o contraste entre propriedade rural e estabelecimento explicado nos dois primeiros parágrafos.",
        tip: "'Essa diferença' sintetiza o tema central dos parágrafos 1 e 2."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No último parágrafo do Texto I, a expressão inicial \"Desse modo\" introduz uma ideia de",
        options: [
          "conclusão / síntese.",
          "oposição.",
          "condição.",
          "causa exclusiva.",
          "tempo passado."
        ],
        answer: 0,
        comment: "'Desse modo' (= assim, portanto) introduz o fechamento conclusivo do texto.",
        tip: "'Desse modo' no último parágrafo marca conclusão."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, o advérbio \"Inversamente\" (em \"Inversamente, duas ou três propriedades vizinhas...\") tem sentido equivalente a",
        options: [
          "ao contrário / em sentido oposto.",
          "igualmente.",
          "rapidamente.",
          "raramente.",
          "provisoriamente."
        ],
        answer: 0,
        comment: "'Inversamente' introduz a situação inversa/oposta à descrita na frase anterior (1 propriedade com >1 estabelecimento × >1 propriedade formando 1 estabelecimento).",
        tip: "Inversamente = ao contrário."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "Cada unidade produtiva recebe o registro adequado à sua realidade concreta.",
          "Os produtores foram à pé até o escritório do cartório.",
          "Não houve referência à nenhuma escritura antiga.",
          "O documento foi entregue à ele no posto.",
          "A entrevista começa à partir das nove horas."
        ],
        answer: 0,
        comment: "'Adequado à sua realidade' reúne preposição 'a' + artigo feminino 'a' (crase facultativa antes de possessivo feminino singular, perfeitamente correta). Nas demais, a crase é proibida.",
        tip: "Antes de pronome possessivo feminino singular ('sua realidade'), a crase é facultativa (correta); antes de 'pé', 'nenhuma', 'ele' e 'partir', é proibida."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "Uma única propriedade rural, pode abrigar mais de um estabelecimento.",
          "No cotidiano do campo, é comum chamar qualquer terreno cercado de propriedade rural.",
          "Os produtores distintos, exploram partes separadas da área.",
          "A administração única, reúne as propriedades vizinhas.",
          "O levantamento estatístico, retrata quem administra a produção."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar/tempo deslocado ('No cotidiano do campo'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Nunca separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem situações em que uma propriedade abriga mais de um estabelecimento.",
          "Fazem muitos anos que aquelas duas propriedades foram unidas.",
          "Houveram dúvidas sobre quem administrava a produção.",
          "Falta informações sobre os recursos utilizados na área.",
          "Devem haver poucos casos semelhantes nesse distrito."
        ],
        answer: 0,
        comment: "'Existem situações' concorda com o sujeito plural 'situações'. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, pronomes e expressões que retomam termos já mencionados contribuem para",
        options: [
          "evitar repetições cansativas e manter a unidade do assunto ao longo dos parágrafos.",
          "transformar o texto em um amontoado de frases soltas.",
          "eliminar a necessidade de conectivos entre as orações.",
          "dificultar o acompanhamento do raciocínio pelo leitor.",
          "substituir o sentido principal do texto."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma literalmente que esses recursos evitam repetições cansativas e mantêm a unidade do assunto.",
        tip: "Localize no 2º parágrafo a dupla função da coesão referencial."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "conectivos e mecanismos de retomada garantem coesão, unidade e clareza na leitura de qualquer texto.",
          "frases soltas sem ligação facilitam a compreensão.",
          "repetir as mesmas palavras em todas as linhas melhora a clareza.",
          "conectivos servem apenas para indicar tempo passado.",
          "a coesão textual dispensa pronomes e expressões de retomada."
        ],
        answer: 0,
        comment: "Os três parágrafos convergem para a importância da coesão sequencial (conectivos) e referencial (retomadas).",
        tip: "A síntese central reúne conectivos + retomadas = clareza e unidade."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, a locução inicial \"Além dos conectivos\" estabelece ideia de",
        options: [
          "adição / acréscimo.",
          "oposição.",
          "condição.",
          "tempo passado.",
          "conclusão."
        ],
        answer: 0,
        comment: "'Além de...' acrescenta os pronomes e expressões de retomada aos conectivos citados no primeiro parágrafo.",
        tip: "'Além de' = acréscimo."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "raciocínio — parágrafos — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "unidade — dêem — saude"
        ],
        answer: 0,
        comment: "'Raciocínio' (paroxítona em ditongo), 'parágrafos' (proparoxítona) e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('parágrafos') são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A aula começou _______ meia hora e trata _______ da coesão textual.\"",
        options: [
          "há — acerca",
          "a — há cerca",
          "há — à cerca",
          "a — acerca",
          "há cerca — a cerca"
        ],
        answer: 0,
        comment: "'Há meia hora' = tempo passado; 'acerca da coesão' = sobre a coesão.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A atenção às ligações entre as frases facilita a leitura.",
          "Os estudantes assistiram a palestra sobre interpretação.",
          "Eles obedeceram todas as orientações do professor.",
          "O leitor preferiu pular o parágrafo do que reler com calma.",
          "A equipe informou os candidatos sobre o gabarito."
        ],
        answer: 0,
        comment: "'Atenção às ligações' está correto (atenção a + as). 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "'Atenção a + as = atenção às'."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"evitam repetições cansativas\", o vocábulo \"cansativas\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Cansativas' qualifica o substantivo 'repetições', sendo um adjetivo.",
        tip: "Palavra que qualifica substantivo ('repetições cansativas') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em um município com 280 propriedades rurais, 15% abrigam mais de um estabelecimento agropecuário. Quantas propriedades abrigam mais de um estabelecimento?",
        options: [
          "28.",
          "35.",
          "42.",
          "48.",
          "56."
        ],
        answer: 2,
        comment: "10% de 280 = 28; 5% de 280 = 14; 28 + 14 = 42 propriedades.",
        tip: "15% = 10% + 5% = 28 + 14 = 42."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De uma área total de 720 hectares, 1/4 pertence ao Produtor A e, do restante, 2/3 pertencem ao Produtor B. Quantos hectares ficam com o Produtor C (o que sobrou)?",
        options: [
          "120 ha.",
          "180 ha.",
          "240 ha.",
          "300 ha.",
          "360 ha."
        ],
        answer: 1,
        comment: "Produtor A: 1/4 de 720 = 180 ha → restam 540 ha. Produtor B: 2/3 de 540 = 360 ha → sobram 540 - 360 = 180 ha.",
        tip: "720 - 180 = 540 ha restantes; sobra 1/3 de 540 = 180 ha."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Um agente visita 16 estabelecimentos em 2 dias de campo. Mantendo o mesmo ritmo, quantos estabelecimentos visitará em 7 dias de campo?",
        options: [
          "48.",
          "52.",
          "56.",
          "60.",
          "64."
        ],
        answer: 2,
        comment: "16 / 2 = 8 por dia → 7 × 8 = 56 estabelecimentos.",
        tip: "8 por dia × 7 dias = 56."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "A soma de dois números é 110, e o maior deles é igual ao quádruplo do menor. Qual é o valor do maior número?",
        options: [
          "22.",
          "44.",
          "66.",
          "88.",
          "90."
        ],
        answer: 3,
        comment: "x + 4x = 110 → 5x = 110 → x = 22. Maior = 4 × 22 = 88.",
        tip: "110 / 5 = 22 (menor) → maior = 4 × 22 = 88."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Duas propriedades vizinhas possuem, respectivamente, 140 hectares e 210 hectares. Juntas, formam um único estabelecimento cuja área em km² (1 km² = 100 ha) é",
        options: [
          "0,35 km².",
          "3,5 km².",
          "35 km².",
          "350 km².",
          "3.500 km²."
        ],
        answer: 1,
        comment: "140 + 210 = 350 ha → 350 / 100 = 3,5 km².",
        tip: "Some (350 ha) e divida por 100 → 3,5 km²."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um terreno retangular tem 90 m de comprimento e 40 m de largura. Sua área, em hectares (1 ha = 10.000 m²), é",
        options: [
          "0,036 ha.",
          "0,36 ha.",
          "3,6 ha.",
          "36 ha.",
          "360 ha."
        ],
        answer: 1,
        comment: "90 × 40 = 3.600 m² → 3.600 / 10.000 = 0,36 ha.",
        tip: "3.600 m² / 10.000 = 0,36 ha."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um reservatório tem 3,5 m³ de volume. Em litros (1 m³ = 1.000 L), esse volume é",
        options: [
          "35 litros.",
          "350 litros.",
          "3.500 litros.",
          "35.000 litros.",
          "0,35 litro."
        ],
        answer: 2,
        comment: "3,5 × 1.000 = 3.500 litros.",
        tip: "Multiplique m³ por 1.000."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Dois produtores dividiram igualmente uma despesa de R$ 475,50 com manutenção de estrada. Quanto cada um pagou?",
        options: [
          "R$ 235,25.",
          "R$ 237,25.",
          "R$ 237,75.",
          "R$ 238,25.",
          "R$ 238,75."
        ],
        answer: 2,
        comment: "475,50 / 2 = 237,75.",
        tip: "474 / 2 = 237; 1,50 / 2 = 0,75 → R$ 237,75."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Gráficos e Média",
        stem: `Com base no gráfico de estabelecimentos agropecuários por setor: ${SVG_BAR_S15} a média aritmética por setor é`,
        options: [
          "35.",
          "38.",
          "40.",
          "42.",
          "45."
        ],
        answer: 2,
        comment: "(45 + 35 + 55 + 25) / 4 = 160 / 4 = 40.",
        tip: "(45 + 35) + (55 + 25) = 80 + 80 = 160; 160 / 4 = 40."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Mediana",
        stem: "As áreas em hectares de cinco estabelecimentos são: 14, 28, 19, 42 e 23. A mediana dessas áreas é",
        options: [
          "19 ha.",
          "23 ha.",
          "25 ha.",
          "28 ha.",
          "42 ha."
        ],
        answer: 1,
        comment: "Ordem crescente: 14, 19, [23], 28, 42 → Mediana = 23 ha.",
        tip: "Ordene: 14, 19, 23, 28, 42 → termo central = 23."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:100.000, a distância entre duas sedes é de 6,4 cm. Na realidade, essa distância é",
        options: [
          "0,64 km.",
          "3,2 km.",
          "6,4 km.",
          "12,8 km.",
          "64 km."
        ],
        answer: 2,
        comment: "Na escala 1:100.000, 1 cm = 1 km → 6,4 cm = 6,4 km.",
        tip: "1:100.000 → 1 cm = 1 km."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um cubo tem aresta de 6 cm. Seu volume, em cm³, é",
        options: [
          "36 cm³.",
          "72 cm³.",
          "108 cm³.",
          "216 cm³.",
          "324 cm³."
        ],
        answer: 3,
        comment: "6³ = 6 × 6 × 6 = 216 cm³.",
        tip: "6 × 6 = 36; 36 × 6 = 216 cm³."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um setor com 96 propriedades, a razão entre propriedades com 1 estabelecimento e propriedades com mais de 1 estabelecimento é de 5 para 1. Quantas possuem apenas 1 estabelecimento?",
        options: [
          "16.",
          "48.",
          "64.",
          "80.",
          "90."
        ],
        answer: 3,
        comment: "Total de partes = 5 + 1 = 6. Cada parte = 96 / 6 = 16. Com 1 estabelecimento = 5 × 16 = 80.",
        tip: "96 / 6 = 16 por parte → 5 × 16 = 80."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "MDC",
        stem: "Dois terrenos retangulares têm comprimentos de 42 m e 56 m e serão divididos em lotes de mesmo comprimento máximo, sem sobras. Qual será esse comprimento máximo?",
        options: [
          "6 m.",
          "7 m.",
          "8 m.",
          "14 m.",
          "21 m."
        ],
        answer: 3,
        comment: "MDC(42, 56) = 14 m (pois 42 = 3 × 14 e 56 = 4 × 14).",
        tip: "14 divide 42 (3) e 56 (4) → MDC = 14 m."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Sistema do 1º Grau",
        stem: "A soma de dois números é 75, e a diferença entre eles é 19. Qual é o maior número?",
        options: [
          "28.",
          "37.",
          "47.",
          "56.",
          "66."
        ],
        answer: 2,
        comment: "(75 + 19) / 2 = 94 / 2 = 47.",
        tip: "Maior = (Soma + Diferença) / 2 = (75 + 19) / 2 = 47."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "De acordo com a página 60 da apostila, sobre a relação entre propriedade rural e estabelecimento agropecuário, é correto afirmar que",
        options: [
          "nem toda propriedade rural é um estabelecimento agropecuário; uma propriedade pode conter mais de um estabelecimento (produtores distintos com produção própria) e mais de uma propriedade pode formar um único estabelecimento.",
          "toda propriedade rural é obrigatoriamente um único estabelecimento agropecuário.",
          "uma propriedade rural nunca pode ter dois estabelecimentos.",
          "duas propriedades nunca podem formar um único estabelecimento.",
          "propriedades sem escritura não entram no Censo Agropecuário."
        ],
        answer: 0,
        comment: "Página 60.",
        tip: "Propriedade rural ≠ Estabelecimento agropecuário."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Uma Propriedade com Mais de Um Estabelecimento",
        stem: "Quando dentro de uma mesma fazenda dois produtores distintos exploram partes separadas da área, cada qual com sua própria lavoura/rebanho e gestão autônoma (p. 60),",
        options: [
          "cada exploração constitui um estabelecimento agropecuário diferente.",
          "aplica-se apenas um questionário somando tudo.",
          "nenhum dos dois é recenseado.",
          "ambos são classificados como produtores sem área.",
          "a fazenda é excluída da coleta."
        ],
        answer: 0,
        comment: "Página 60.",
        tip: "Explorações autônomas distintas na mesma propriedade = estabelecimentos separados."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Várias Propriedades Formando Um Único Estabelecimento",
        stem: "Quando o mesmo produtor explora continuamente duas propriedades rurais vizinhas sob administração única e com os mesmos recursos (p. 60),",
        options: [
          "elas formam um único estabelecimento agropecuário.",
          "formam obrigatoriamente dois estabelecimentos separados.",
          "são tratadas como unidades de lazer.",
          "não são recenseadas.",
          "dividem-se em dois municípios."
        ],
        answer: 0,
        comment: "Página 60.",
        tip: "Mais de 1 propriedade sob mesma exploração contínua = 1 estabelecimento."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede vs. Maior Parte das Terras",
        stem: "Um estabelecimento contínuo estende-se por dois municípios: a Sede fica no Município X e 75% das terras ficam no Município Y (p. 61). Ele será recenseado",
        options: [
          "no Município X (onde está a Sede), computando-se toda a produção no Município X.",
          "no Município Y (maior parte das terras).",
          "em ambos os municípios.",
          "em nenhum município.",
          "na capital."
        ],
        answer: 0,
        comment: "Página 61.",
        tip: "Com Sede → prevalece sempre a Sede."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — 4 Condições",
        stem: "Para formar um único estabelecimento a partir de áreas não contínuas (p. 61–63), é obrigatório que estejam no mesmo município, usem os mesmos recursos técnicos, usem os mesmos recursos humanos e",
        options: [
          "estejam subordinadas a uma única administração.",
          "tenham a mesma área em hectares.",
          "estejam separadas por menos de 10 metros.",
          "cultivem a mesma planta.",
          "tenham o mesmo número de tratores."
        ],
        answer: 0,
        comment: "Página 61.",
        tip: "4 condições: Mesmo Município + Rec. Técnicos + Rec. Humanos + Administração Única."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Na partilha com consenso = 1 estabelecimento; com cada herdeiro ocupando e explorando sua parte = estabelecimentos diferentes; e no litígio judicial (p. 65),",
        options: [
          "considera-se produtor quem era responsável economicamente pela exploração na data de referência (31/12/2026).",
          "o juiz é o produtor.",
          "não se aplica questionário.",
          "o prefeito responde.",
          "preenchem-se dois questionários iguais."
        ],
        answer: 0,
        comment: "Página 65.",
        tip: "Litígio = responsável econômico em 31/12/2026."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "Estabelecimentos com pés novos ou perda climática em 2026 (p. 65–66) devem",
        options: [
          "ser recenseados normalmente, registrando o motivo no campo Observações do DMC.",
          "ser excluídos do censo.",
          "ser classificados como lazer.",
          "ter colheita inventada.",
          "ser ignorados."
        ],
        answer: 0,
        comment: "Página 66.",
        tip: "Sem produção por pés novos ou clima = recenseia + Observações no DMC."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária",
        stem: "Na exploração comunitária (p. 66), preenche-se 1 questionário quando a produção é __________, e 1 questionário por família quando a produção é __________.",
        options: [
          "coletiva — individual.",
          "individual — coletiva.",
          "urbana — rural.",
          "permanente — temporária.",
          "aquícola — florestal."
        ],
        answer: 0,
        comment: "Página 66.",
        tip: "Coletiva = 1 | Individual = 1 por família."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Data e Período de Referência",
        stem: "No 12º Censo Agropecuário, a data de referência é __________ e o período de referência é __________ (p. 51).",
        options: [
          "31/12/2026 — 01/01/2026 a 31/12/2026.",
          "31/12/2027 — 01/01/2027 a 31/12/2027.",
          "01/01/2026 — 01/01/2025 a 31/12/2025.",
          "31/12/2025 — 01/01/2026 a 31/12/2026.",
          "01/07/2026 — 01/07/2026 a 31/12/2026."
        ],
        answer: 0,
        comment: "Página 51.",
        tip: "Data: 31/12/2026 | Período: 01/01/2026 a 31/12/2026."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Subsistência vs. Lazer e Excluídos",
        stem: "De acordo com as páginas 52 a 54, qual unidade é recenseável?",
        options: [
          "Sítio familiar que produz mandioca e cria aves para subsistência vital da família.",
          "Casa de campo com horta exclusiva para lazer e passatempo.",
          "Hotel-fazenda sem atividade agropecuária enquadrada.",
          "Estação experimental ou prisão.",
          "Criação doméstica de cães e gatos."
        ],
        answer: 0,
        comment: "Páginas 52 a 54.",
        tip: "Subsistência = recenseável; lazer/pets/excluídos = não."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Apicultores em matas de terceiros, extrativistas sem terra própria, criadores em beira de estrada e produtores que saíram de terras arrendadas antes de 31/12/2026 (p. 57–58)",
        options: [
          "são recenseados como produtores sem área e respondem ao questionário.",
          "são excluídos do censo.",
          "são classificados como unidades de lazer.",
          "não respondem a nenhum questionário.",
          "são registrados como indústrias."
        ],
        answer: 0,
        comment: "Páginas 57 e 58.",
        tip: "Produtor sem área responde ao questionário."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel e Indústrias",
        stem: "Sobre boitel e estabelecimentos de indústrias (p. 59), assinale a alternativa correta.",
        options: [
          "No boitel, animais de terceiros contam nos estabelecimentos de seus respectivos donos; na indústria, investiga-se somente a parte agropecuária/florestal/aquícola.",
          "No boitel, animais de terceiros contam como próprios do boitel.",
          "Na indústria, toda a produção fabril entra no Censo Agropecuário.",
          "Boitel nunca é recenseado.",
          "Indústrias são totalmente excluídas."
        ],
        answer: 0,
        comment: "Página 59.",
        tip: "Boitel: terceiros vão para o dono. Indústria: só a parte agro/florestal/aquícola."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Hierarquia no Posto Censitário",
        stem: "A ordem hierárquica ascendente no Posto Censitário (p. 14–16) é:",
        options: [
          "Recenseador → ACS → ACR → AOR.",
          "AOR → ACR → ACS → Recenseador.",
          "ACA → ACI → ACS → AOR.",
          "ACS → Recenseador → ACR → AOR.",
          "ACR → ACS → AOR → Recenseador."
        ],
        answer: 0,
        comment: "Páginas 14 a 16.",
        tip: "Subindo: Recenseador → ACS → ACR → AOR."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — MME e Verso do Mapa do Setor",
        stem: "O MME fica fixado no posto para localizar o setor no município, enquanto a descrição textual dos limites do setor consta no Descritivo e no verso do (p. 20)",
        options: [
          "Mapa do Setor Censitário.",
          "questionário eletrônico.",
          "crachá funcional.",
          "manual de informática.",
          "cartão de ponto."
        ],
        answer: 0,
        comment: "Página 20.",
        tip: "Verso do Mapa do Setor = descrição dos limites."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — Ponto Inicial",
        stem: "Se o Ponto Inicial previsto no Descritivo do Setor não for de fácil acesso (p. 28), o Recenseador",
        options: [
          "pode adotar outro ponto de mais fácil acesso, comunicando sempre o Supervisor.",
          "deve alterar o perímetro externo do setor.",
          "deve abandonar o setor.",
          "deve coletar o setor vizinho.",
          "não comunica ninguém."
        ],
        answer: 0,
        comment: "Página 28.",
        tip: "Troca de ponto inicial = comunique sempre o Supervisor."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Perímetro Inalterável",
        stem: "Em hipótese alguma o Recenseador pode alterar o perímetro do setor censitário (p. 30). Se houver dúvida sobre o limite em campo, deve",
        options: [
          "comunicar imediatamente a supervisão.",
          "redesenhar o mapa no DMC.",
          "excluir o setor.",
          "invadir o setor vizinho.",
          "apagar o descritivo."
        ],
        answer: 0,
        comment: "Página 30.",
        tip: "Perímetro inalterável."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa",
        stem: "Segundo a apostila (p. 32–33), existem no Brasil 27 UFs, 5.569 municípios, 10.744 distritos e cerca de",
        options: [
          "645 subdistritos.",
          "566 subdistritos.",
          "27 subdistritos.",
          "1.000 subdistritos.",
          "10.744 subdistritos."
        ],
        answer: 0,
        comment: "Página 33.",
        tip: "27 UFs | 5.569 Municípios | 10.744 Distritos | ~645 Subdistritos."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo",
        stem: "No geocódigo do setor censitário (p. 34), a sequência hierárquica vai do maior para o menor:",
        options: [
          "Estado, Município, Distrito, Subdistrito e Setor.",
          "Setor, Subdistrito, Distrito, Município e Estado.",
          "Município, Estado, Distrito, Subdistrito e Setor.",
          "Estado, Distrito, Município, Subdistrito e Setor.",
          "Região, Estado, Município, Distrito e Setor."
        ],
        answer: 0,
        comment: "Página 34.",
        tip: "UF → Município → Distrito → Subdistrito → Setor."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Situação e Tipos Especiais",
        stem: "Agrupamento Indígena/Quilombola exigem __________ indivíduos; Agrovila exige mais de __________ domicílios em Projetos de Assentamento (p. 37–38).",
        options: [
          "15 ou mais — 50.",
          "50 ou mais — 15.",
          "100 ou mais — 10.",
          "5 ou mais — 500.",
          "25 ou mais — 25."
        ],
        answer: 0,
        comment: "Páginas 37 e 38.",
        tip: "15+ e > 50."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs e AIOs",
        stem: "Quando um setor está inserido em uma Área de Interesse Operacional (AIO) de PCTs (p. 41),",
        options: [
          "o DMC carrega a área e apresenta automaticamente perguntas específicas.",
          "o setor é cancelado.",
          "não se aplica questionário.",
          "o sigilo estatístico é dispensado.",
          "o recenseador ignora a AIO."
        ],
        answer: 0,
        comment: "Página 41.",
        tip: "AIO = perguntas específicas automáticas no DMC."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE e Sigilo",
        stem: "No CNEFE (p. 43–47), incluir nome ou apelido de moradores no endereço ou ponto de referência é proibido porque fere",
        options: [
          "o sigilo estatístico.",
          "a escala do mapa.",
          "o geocódigo.",
          "a lei de trânsito.",
          "o horário de coleta."
        ],
        answer: 0,
        comment: "Página 47.",
        tip: "Sigilo estatístico proíbe nomes de pessoas no endereço."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas",
        stem: "Em áreas rurais, a captura de coordenadas geográficas (p. 49–50) deve ser realizada",
        options: [
          "manualmente, preferencialmente na entrada da sede do estabelecimento.",
          "de dentro de um veículo em movimento.",
          "na praça central da capital.",
          "sem conferir no mapa.",
          "apenas em áreas urbanas."
        ],
        answer: 0,
        comment: "Página 50.",
        tip: "Rural = captura manual na entrada da sede."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Rede Nacional do IBGE",
        stem: "A rede nacional permanente do IBGE (p. 5) possui 27 Superintendências Estaduais e",
        options: [
          "566 Agências municipais.",
          "5.569 Agências municipais.",
          "10.744 Agências municipais.",
          "645 Agências municipais.",
          "27 Agências municipais."
        ],
        answer: 0,
        comment: "Página 5.",
        tip: "27 SES + 566 Agências."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "CNQ e CEQ",
        stem: "O monitoramento da qualidade dos dados em nível nacional e estadual cabe, respectivamente, ao (p. 12–13)",
        options: [
          "CNQ e ao CEQ.",
          "MME e ao DMC.",
          "ACA e ao ACI.",
          "CNEFE e ao SIGC.",
          "Pronaf e à FAO."
        ],
        answer: 0,
        comment: "Páginas 12 e 13.",
        tip: "CNQ = Nacional | CEQ = Estadual."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Pesque-Pague e Hidroponia",
        stem: "Sobre pesque-pague e hidroponia (p. 56), assinale a alternativa correta.",
        options: [
          "O pesque-pague entra quando há criação e engorda de peixes no local; a hidroponia comercial também é recenseável, mesmo em área urbana.",
          "O pesque-pague entra mesmo sem criação nem engorda.",
          "Hidroponia é excluída.",
          "Atividades em área urbana são sempre excluídas.",
          "Pesque-pague é sempre excluído."
        ],
        answer: 0,
        comment: "Página 56.",
        tip: "Pesque-pague com criação/engorda = sim; hidroponia = sim."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Lavoura Temporária vs. Permanente",
        stem: "São exemplos de lavoura temporária e lavoura permanente, respectivamente (p. 55–56):",
        options: [
          "milho/feijão/arroz/soja e café/laranja/uva.",
          "café/laranja/uva e milho/feijão/arroz/soja.",
          "hidroponia e boitel.",
          "aquicultura e extrativismo.",
          "lazer e subsistência."
        ],
        answer: 0,
        comment: "Páginas 55 e 56.",
        tip: "Temporária = replanta; Permanente = dura anos."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "SIGC",
        stem: "O sistema utilizado pelos supervisores para acompanhar indicadores e alertas de desempenho da coleta é o (p. 15 e 17)",
        options: [
          "SIGC.",
          "Pronaf.",
          "MME.",
          "CNEFE.",
          "ILPI."
        ],
        answer: 0,
        comment: "Páginas 15 e 17.",
        tip: "SIGC = indicadores e alertas."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Lista Prévia no DMC",
        stem: "Atualizar a lista prévia no DMC (p. 21) envolve três ações:",
        options: [
          "confirmar, incluir e excluir endereços.",
          "apagar, imprimir e arquivar.",
          "vender, alugar e transferir.",
          "desenhar, pintar e recortar.",
          "ignorar, pular e fechar."
        ],
        answer: 0,
        comment: "Página 21.",
        tip: "Lista prévia: confirmar + incluir + excluir."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Estruturas Não Setorizadas",
        stem: "Estruturas territoriais não setorizadas mencionadas no Descritivo do Setor (p. 31)",
        options: [
          "devem ser recenseadas normalmente dentro do setor, com atenção ao acesso e à abordagem.",
          "não devem ser recenseadas.",
          "pertencem a outro município.",
          "são setores a serem excluídos.",
          "dispensam o DMC."
        ],
        answer: 0,
        comment: "Página 31.",
        tip: "Não setorizado = coleta normalmente."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Concepção e Impactos (FAO e Pronaf)",
        stem: "A concepção do 12º Censo Agropecuário segue recomendações da FAO e subsidia políticas voltadas aos agricultores familiares, como o (p. 10)",
        options: [
          "Pronaf.",
          "CNEFE.",
          "SIGC.",
          "MME.",
          "CNQ."
        ],
        answer: 0,
        comment: "Página 10.",
        tip: "FAO + Pronaf."
      }
    ]
  });
})();
