/**
 * AProve — Simulado 20 Completo (28/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S20 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Censos agropecuários e amostras por década">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Estabelecimentos Recenseados por Distrito (Milhares)</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">15</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">30</text>
        <rect x="86" y="76" width="52" height="92" rx="4" fill="#1D5FD1"/><text x="112" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">23</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Reg. Norte</text>
        <rect x="176" y="100" width="52" height="68" rx="4" fill="#0F2D52"/><text x="202" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">17</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Reg. Sul</text>
        <rect x="266" y="60" width="52" height="108" rx="4" fill="#1D5FD1"/><text x="292" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">27</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Reg. Leste</text>
        <rect x="356" y="116" width="52" height="52" rx="4" fill="#10B981"/><text x="382" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">13</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Reg. Oeste</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 20,
    title: "Simulado 20",
    date: "28/12/2026",
    focus: "Histórico dos Censos (1920–2027), FAO/Pronaf e Visualização Espacial",
    texts: {
      T1: {
        title: "Mais de um século retratando a agricultura brasileira",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Desde 1920, quando o primeiro Censo Agropecuário foi realizado no Brasil, o levantamento estatístico do campo acompanha as profundas transformações da sociedade e da economia rural. Ao longo das décadas, os intervalos entre as pesquisas mudaram conforme as necessidades de planejamento do país: foram decenais entre 1940 e 1970, quinquenais entre 1975 e 1985, e retomados em 1996, 2007 e 2017.",
          "Além de registrar quantas propriedades existem e o que cada região produz, os censos modernos incorporam recomendações internacionais — como as da Organização das Nações Unidas para a Alimentação e a Agricultura (FAO) —, permitindo comparar os dados brasileiros com os de outros países.",
          "No plano interno, essas informações orientam políticas públicas essenciais voltadas ao fortalecimento da agricultura familiar, ao crédito rural, à segurança alimentar e ao manejo sustentável dos recursos naturais.",
          "Assim, cada novo levantamento dá continuidade a uma memória histórica indispensável para planejar o futuro do campo brasileiro."
        ]
      },
      T2: {
        title: "Enxergar formas e volumes no espaço",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Na vida prática, caixas de transporte, silos de armazenamento e reservatórios possuem três dimensões: comprimento, largura e altura. Saber visualizar essas formas no espaço facilita o cálculo de quanto material é necessário para construí-las e quanto produto cabe dentro delas.",
          "Quando abrimos uma caixa cúbica e a estendemos sobre uma mesa, vemos exatamente seis quadrados iguais unidos pelas bordas: essa figura plana é a planificação do cubo. Já o espaço ocupado pelo interior da caixa corresponde ao seu volume.",
          "Distinguir a superfície externa (planificação) da capacidade interna (volume) evita confusões entre unidades quadradas e unidades cúbicas."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o segundo parágrafo do Texto I, incorporar recomendações internacionais como as da FAO permite",
        options: [
          "comparar os dados brasileiros com os de outros países.",
          "substituir a coleta presencial no campo por estimativas estrangeiras.",
          "realizar censos agropecuários apenas a cada vinte anos.",
          "eliminar o apoio às políticas voltadas à agricultura familiar.",
          "restringir os levantamentos às grandes fazendas exportadoras."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma literalmente que incorporar recomendações como as da FAO permite comparar os dados brasileiros com os de outros países.",
        tip: "Localize no 2º parágrafo o efeito direto de seguir recomendações internacionais."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de mencionar que no plano interno as informações orientam políticas voltadas à agricultura familiar, ao crédito rural e à segurança alimentar (parágrafo 3), o autor",
        options: [
          "conclui que cada novo levantamento dá continuidade a uma memória histórica indispensável para planejar o futuro do campo brasileiro.",
          "afirma que o primeiro Censo Agropecuário ocorreu em 1996.",
          "critica a realização de censos quinquenais entre 1975 e 1985.",
          "descreve a estrutura administrativa das agências municipais.",
          "nega a importância da sustentabilidade no meio rural."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto com essa conclusão histórica.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, a expressão \"essas informações\" retoma",
        options: [
          "os dados levantados pelos censos agropecuários mencionados nos parágrafos anteriores.",
          "apenas os intervalos entre 1940 e 1970.",
          "as fronteiras políticas entre países vizinhos.",
          "as mudas jovens de lavouras permanentes.",
          "os equipamentos industriais de transporte."
        ],
        answer: 0,
        comment: "'Essas informações' retoma os dados estatísticos produzidos pelos censos agropecuários.",
        tip: "'Essas informações' remete ao conteúdo central dos parágrafos 1 e 2."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, a expressão inicial \"Além de\" (em \"Além de registrar quantas propriedades existem...\") estabelece ideia de",
        options: [
          "adição / acréscimo de função.",
          "oposição direta.",
          "condição negativa.",
          "tempo passado.",
          "conclusão final."
        ],
        answer: 0,
        comment: "'Além de...' acrescenta a comparabilidade internacional ao registro nacional das propriedades.",
        tip: "'Além de' = acréscimo."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No último parágrafo do Texto I, o adjetivo \"indispensável\" (em \"uma memória histórica indispensável\") tem sentido equivalente a",
        options: [
          "essencial / imprescindível.",
          "dispensável.",
          "provisória.",
          "secundária.",
          "inútil."
        ],
        answer: 0,
        comment: "'Indispensável' significa essencial, necessária, que não pode ser dispensada.",
        tip: "Descarte antônimos como 'dispensável', 'secundária' e 'inútil'."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "Cada novo levantamento dá continuidade à memória histórica do campo.",
          "Os pesquisadores foram à pé até a estação de coleta.",
          "Não houve referência à nenhuma pesquisa anterior.",
          "O relatório foi entregue à ela no posto.",
          "O censo começa à partir do próximo semestre."
        ],
        answer: 0,
        comment: "'Dá continuidade à memória' reúne preposição 'a' + artigo feminino 'a' ('a memória'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'dá continuidade ao registro' → no feminino, 'à memória'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "Os censos agropecuários modernos, incorporam recomendações internacionais.",
          "No plano interno, essas informações orientam políticas públicas essenciais.",
          "O levantamento estatístico do campo, acompanha as transformações do país.",
          "As políticas de crédito rural, fortalecem a agricultura familiar.",
          "A memória histórica do setor, orienta o planejamento futuro."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial deslocado ('No plano interno'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem políticas públicas voltadas ao fortalecimento da agricultura familiar.",
          "Fazem mais de cem anos que o primeiro censo agropecuário ocorreu.",
          "Houveram mudanças nos intervalos entre os levantamentos.",
          "Falta dados comparativos sobre aquela década.",
          "Devem haver poucas exceções na série histórica."
        ],
        answer: 0,
        comment: "'Existem políticas públicas' concorda com o sujeito plural. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam dados'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, a planificação de um cubo corresponde a",
        options: [
          "seis quadrados iguais unidos pelas bordas quando a caixa cúbica é aberta e estendida sobre um plano.",
          "o espaço interno ocupado pelo volume da caixa.",
          "quatro triângulos unidos pelo vértice.",
          "apenas a base inferior da caixa.",
          "a soma das três dimensões em metros cúbicos."
        ],
        answer: 0,
        comment: "O segundo parágrafo define literalmente a planificação do cubo como seis quadrados iguais unidos pelas bordas.",
        tip: "Cubo planificado = 6 quadrados iguais (6 faces)."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "visualizar formas no espaço e distinguir superfície externa (planificação) de capacidade interna (volume) evita erros entre unidades quadradas e cúbicas.",
          "planificação e volume são medidas expressas na mesma unidade.",
          "caixas cúbicas possuem apenas quatro faces quadradas.",
          "silos e reservatórios têm apenas duas dimensões.",
          "unidades cúbicas medem o contorno plano de uma mesa."
        ],
        answer: 0,
        comment: "Os três parágrafos convergem para a distinção entre superfície planificada (unidades quadradas) e volume interno (unidades cúbicas).",
        tip: "Busque a síntese fiel aos três parágrafos do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"Já o espaço ocupado pelo interior da caixa corresponde ao seu volume\", o vocábulo \"Já\" estabelece",
        options: [
          "contraste / distinção entre volume e planificação.",
          "tempo passado.",
          "causa exclusiva.",
          "finalidade.",
          "condição negativa."
        ],
        answer: 0,
        comment: "'Já' contrapõe o volume (espaço interno) à planificação (superfície externa).",
        tip: "'Já' no início da oração contrapõe conceitos."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "cúbica — superfície — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "sólido — dêem — saude"
        ],
        answer: 0,
        comment: "'Cúbica' (proparoxítona), 'superfície' (paroxítona em ditongo) e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('cúbica') e paroxítonas em ditongo ('superfície') são acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A aula começou _______ quinze minutos e trata _______ geometria espacial.\"",
        options: [
          "há — acerca da",
          "a — há cerca da",
          "há — à cerca da",
          "a — acerca da",
          "há cerca — a cerca da"
        ],
        answer: 0,
        comment: "'Há quinze minutos' = tempo passado; 'acerca da geometria' = sobre a geometria.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A visualização espacial facilita o cálculo de materiais e volumes.",
          "Os alunos assistiram a aula sobre planificação de sólidos.",
          "Eles obedeceram todas as medidas indicadas no projeto.",
          "O técnico preferiu estimar o volume do que multiplicar as dimensões.",
          "A equipe informou os produtores sobre o levantamento."
        ],
        answer: 0,
        comment: "'Facilita o cálculo' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"seis quadrados iguais unidos pelas bordas\", o vocábulo \"iguais\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Iguais' qualifica o substantivo 'quadrados', sendo um adjetivo.",
        tip: "Palavra que qualifica substantivo ('quadrados iguais') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Visualização Espacial / Planificação",
        stem: "Uma caixa fechada tem formato de cubo de aresta 8 cm. Qual é a área total de papelão necessária para montar sua planificação (as 6 faces quadradas)?",
        options: [
          "64 cm².",
          "192 cm².",
          "256 cm².",
          "384 cm².",
          "512 cm²."
        ],
        answer: 3,
        comment: "Área de 1 face = 8² = 64 cm². Área das 6 faces = 6 × 64 = 384 cm².",
        tip: "Planificação do cubo = 6 × a² = 6 × 64 = 384 cm²."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Visualização Espacial / Volume",
        stem: "Um silo em formato de paralelepípedo reto-retângulo mede 5 m de comprimento, 4 m de largura e 3,5 m de altura. Qual é o volume interno desse silo, em m³?",
        options: [
          "12,5 m³.",
          "35 m³.",
          "60 m³.",
          "70 m³.",
          "103 m³."
        ],
        answer: 3,
        comment: "Volume = 5 × 4 × 3,5 = 20 × 3,5 = 70 m³.",
        tip: "5 × 4 = 20; 20 × 3,5 = 70 m³."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Visualização Espacial / Faces, Arestas e Vértices",
        stem: "Um paralelepípedo reto-retângulo (bloco retangular) possui quantas faces, quantas arestas e quantos vértices, respectivamente?",
        options: [
          "6 faces, 12 arestas e 8 vértices.",
          "6 faces, 8 arestas e 12 vértices.",
          "8 faces, 12 arestas e 6 vértices.",
          "4 faces, 8 arestas e 6 vértices.",
          "6 faces, 6 arestas e 8 vértices."
        ],
        answer: 0,
        comment: "Tanto o cubo quanto o paralelepípedo possuem 6 faces, 12 arestas e 8 vértices.",
        tip: "Bloco retangular / Cubo: 6 faces, 12 arestas e 8 vértices."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em uma série histórica com 40 pesquisas realizadas, 30% foram censos agropecuários. Quantas pesquisas NÃO foram censos agropecuários?",
        options: [
          "12.",
          "20.",
          "24.",
          "28.",
          "32."
        ],
        answer: 3,
        comment: "100% - 30% = 70%. 70% de 40 = 0,70 × 40 = 28 pesquisas.",
        tip: "7 × 4 = 28."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De 720 relatórios históricos digitalizados, 1/4 é anterior a 1970 e, do restante, 2/3 são do período de 1975 a 1996. Quantos relatórios são posteriores a 1996 (o que sobrou)?",
        options: [
          "120.",
          "180.",
          "240.",
          "300.",
          "360."
        ],
        answer: 1,
        comment: "Anteriores a 1970: 1/4 de 720 = 180 → restam 540. De 1975 a 1996: 2/3 de 540 = 360 → sobram 540 - 360 = 180.",
        tip: "720 - 180 = 540 restantes; sobra 1/3 de 540 = 180."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Uma equipe digitaliza 45 fichas históricas em 3 horas. Mantendo o mesmo ritmo, quantas fichas digitalizará em 7 horas?",
        options: [
          "90.",
          "95.",
          "100.",
          "105.",
          "120."
        ],
        answer: 3,
        comment: "45 / 3 = 15 por hora → 7 × 15 = 105 fichas.",
        tip: "15 por hora × 7 horas = 105."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O quádruplo de um número diminuído de 9 é igual a 79. Qual é esse número?",
        options: [
          "17,5.",
          "20.",
          "22.",
          "24.",
          "26."
        ],
        answer: 2,
        comment: "4x - 9 = 79 → 4x = 88 → x = 22.",
        tip: "79 + 9 = 88; 88 / 4 = 22."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma área de 6,2 km² equivale, em hectares (1 km² = 100 ha), a",
        options: [
          "62 ha.",
          "620 ha.",
          "6.200 ha.",
          "62.000 ha.",
          "0,62 ha."
        ],
        answer: 1,
        comment: "6,2 × 100 = 620 hectares.",
        tip: "Multiplique km² por 100."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um lote retangular tem 65 m de comprimento e 30 m de largura. A área desse lote, em m², é",
        options: [
          "190 m².",
          "975 m².",
          "1.850 m².",
          "1.950 m².",
          "3.900 m²."
        ],
        answer: 3,
        comment: "65 × 30 = 1.950 m².",
        tip: "65 × 3 = 195 → 65 × 30 = 1.950 m²."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um reservatório tem 11.200 litros de água. Em metros cúbicos (1 m³ = 1.000 L), esse volume é",
        options: [
          "1,12 m³.",
          "11,2 m³.",
          "112 m³.",
          "1.120 m³.",
          "0,112 m³."
        ],
        answer: 1,
        comment: "11.200 / 1.000 = 11,2 m³.",
        tip: "Divida litros por 1.000."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Média",
        stem: `Com base no gráfico de estabelecimentos recenseados por região (em milhares): ${SVG_BAR_S20} qual é a média aritmética por região?`,
        options: [
          "18 mil.",
          "19 mil.",
          "20 mil.",
          "21 mil.",
          "22 mil."
        ],
        answer: 2,
        comment: "(23 + 17 + 27 + 13) / 4 = 80 / 4 = 20 mil.",
        tip: "(23 + 17) + (27 + 13) = 40 + 40 = 80; 80 / 4 = 20 mil."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Mediana",
        stem: "Os anos de realização dos cinco últimos Censos Agropecuários já concluídos foram: 1985, 1996, 2007, 2017 e 1980. A mediana desses cinco anos é",
        options: [
          "1985.",
          "1996.",
          "2007.",
          "2017.",
          "1980."
        ],
        answer: 1,
        comment: "Ordem crescente: 1980, 1985, [1996], 2007, 2017 → Mediana = 1996.",
        tip: "Ordene: 1980, 1985, 1996, 2007, 2017 → termo central = 1996."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:100.000, a distância entre duas cidades mede 16,5 cm. Na realidade, essa distância é",
        options: [
          "1,65 km.",
          "8,25 km.",
          "16,5 km.",
          "33 km.",
          "165 km."
        ],
        answer: 2,
        comment: "Na escala 1:100.000, 1 cm = 1 km → 16,5 cm = 16,5 km.",
        tip: "1:100.000 → 1 cm = 1 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um posto adquiriu 6 caixas organizadoras a R$ 42,50 cada. Quanto gastou no total?",
        options: [
          "R$ 245,00.",
          "R$ 250,00.",
          "R$ 255,00.",
          "R$ 260,00.",
          "R$ 265,00."
        ],
        answer: 2,
        comment: "6 × 42,50 = 6 × 42 + 6 × 0,50 = 252 + 3 = R$ 255,00.",
        tip: "6 × 42 = 252; 6 × 0,50 = 3 → R$ 255,00."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um arquivo com 105 documentos, a razão entre relatórios digitais e impressos é de 4 para 3. Quantos são digitais?",
        options: [
          "45.",
          "50.",
          "55.",
          "60.",
          "75."
        ],
        answer: 3,
        comment: "Total de partes = 4 + 3 = 7. Cada parte = 105 / 7 = 15. Digitais = 4 × 15 = 60.",
        tip: "105 / 7 = 15 por parte → 4 × 15 = 60."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Histórico dos Censos Agropecuários — Série Completa",
        stem: "De acordo com a página 8 da apostila, a sequência cronológica dos Censos Agropecuários já realizados no Brasil antes do 12º Censo é:",
        options: [
          "1920, 1940, 1950, 1960, 1970, 1975, 1980, 1985, 1996, 2007 e 2017.",
          "1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010 e 2022.",
          "1936, 1946, 1956, 1966, 1976, 1986, 1996, 2006 e 2016.",
          "1950, 1960, 1970, 1980, 1990, 2000 e 2010.",
          "1920, 1950, 1975, 1990, 2007 e 2022."
        ],
        answer: 0,
        comment: "Página 8: 1º em 1920; decenal de 1940 a 1970; quinquenal em 1975, 1980 e 1985; depois 1996, 2007 e 2017 (11 censos anteriores).",
        tip: "Série exata: 1920 → 40/50/60/70 → 75/80/85 → 1996 → 2007 → 2017 → 2027 (12º)."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "12º Censo Agropecuário — Edição e Referência",
        stem: "O Censo Agropecuário, Florestal e Aquícola com coleta em 2027 e referência ao ano de 2026 corresponde à (p. 8–9)",
        options: [
          "12ª edição (12º Censo Agropecuário, Florestal e Aquícola).",
          "10ª edição.",
          "11ª edição.",
          "15ª edição.",
          "20ª edição."
        ],
        answer: 0,
        comment: "Páginas 8 e 9: após 11 edições (1920 a 2017), realiza-se o 12º Censo Agropecuário em 2027.",
        tip: "12º Censo Agropecuário = coleta em 2027, referência 2026."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Concepção e Impactos — FAO e Pronaf",
        stem: "De acordo com a página 10 da apostila, a concepção do 12º Censo Agropecuário segue recomendações da __________, e seus resultados permitem avaliar políticas voltadas aos agricultores familiares, como o __________.",
        options: [
          "FAO — Pronaf.",
          "OIT — SIGC.",
          "FUNAI — CNEFE.",
          "SESAI — MME.",
          "DGC — CNQ."
        ],
        answer: 0,
        comment: "Página 10: FAO (Organização das Nações Unidas para a Alimentação e a Agricultura) e Pronaf (Programa Nacional de Fortalecimento da Agricultura Familiar).",
        tip: "FAO + Pronaf (p. 10)."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "IBGE — Fundação e Rede Nacional",
        stem: "Fundado em 1936, o IBGE possui uma rede nacional permanente composta por (p. 5)",
        options: [
          "27 Superintendências Estaduais (26 nas capitais e 1 no DF) e 566 Agências municipais.",
          "26 Superintendências e 5.569 Agências.",
          "5 Superintendências e 645 Agências.",
          "27 Postos Censitários e 566 Distritos.",
          "566 Superintendências e 27 Agências."
        ],
        answer: 0,
        comment: "Página 5.",
        tip: "27 SES + 566 Agências."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Conceitos: Agropecuário, Florestal e Aquícola",
        stem: "De acordo com a página 7, as três grandes vertentes investigadas no 12º Censo são:",
        options: [
          "agropecuária (agricultura e pecuária), florestal (cultivo, manejo ou exploração de florestas/matas nativas ou plantadas e extrativismo florestal) e aquícola (criação e multiplicação em meio aquático).",
          "mineração, siderurgia e transporte.",
          "comércio varejista, bancos e turismo.",
          "construção civil, telecomunicações e energia.",
          "hotelaria, saúde e educação."
        ],
        answer: 0,
        comment: "Página 7.",
        tip: "Agropecuária + Florestal + Aquícola."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Permanente vs. Temporária",
        stem: "Pertencem à estrutura temporária do 12º Censo Agropecuário (p. 12–13):",
        options: [
          "CNQ, CEQ e Postos Censitários.",
          "Sede e Superintendências Estaduais (SES).",
          "DGC e DPE/COAGRO.",
          "Presidência do IBGE e Agências municipais.",
          "SES e Agências municipais."
        ],
        answer: 0,
        comment: "Páginas 12 e 13.",
        tip: "Temporários = CNQ + CEQ + Postos Censitários."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Hierarquia no Posto Censitário",
        stem: "No Posto Censitário, a linha hierárquica descendente é (p. 14–16):",
        options: [
          "AOR → ACR → ACS → Recenseador.",
          "Recenseador → ACS → ACR → AOR.",
          "ACS → AOR → ACR → Recenseador.",
          "ACR → AOR → Recenseador → ACS.",
          "ACI → ACA → ACS → AOR."
        ],
        answer: 0,
        comment: "Páginas 14 a 16.",
        tip: "AOR → ACR → ACS → Recenseador."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — MME, Mapa do Setor e DMC",
        stem: "Sobre os instrumentos de trabalho (p. 20–21), assinale a alternativa correta.",
        options: [
          "O MME fica fixado no posto para localizar o setor no município; o Mapa do Setor (com descrição dos limites no verso) e o Descritivo orientam dentro do setor; e o DMC contém a lista prévia e o questionário eletrônico.",
          "O DMC é um mapa em papel fixado na parede.",
          "O MME mostra apenas um único lote.",
          "A lista prévia não pode ser atualizada em campo.",
          "O verso do Mapa do Setor é em branco."
        ],
        answer: 0,
        comment: "Páginas 20 e 21.",
        tip: "MME + Mapa do Setor + Descritivo + DMC."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor e Limites",
        stem: "O Descritivo do Setor tem 5 partes, e o Recenseador jamais pode alterar o perímetro do setor (p. 28–30). Se o Ponto Inicial não for de fácil acesso, pode",
        options: [
          "adotar outro ponto de mais fácil acesso, comunicando sempre o Supervisor.",
          "alterar os limites externos do setor.",
          "abandonar o setor.",
          "invadir o setor vizinho.",
          "apagar o descritivo."
        ],
        answer: 0,
        comment: "Páginas 28 e 30.",
        tip: "Troca de ponto inicial = avisa sempre o Supervisor."
      },
      {
        num: 40,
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
        num: 41,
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
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Situação e Tipos Especiais",
        stem: "Agrupamento Indígena e Quilombola exigem __________ indivíduos; Agrovila exige mais de __________ domicílios em Projetos de Assentamento (p. 37–38).",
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
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs e AIOs",
        stem: "Sobre PCTs e AIOs (p. 39–42), assinale a alternativa correta.",
        options: [
          "A autodeclaração admite multiplicidade de identidades, a consulta prévia respalda-se na Convenção 169 da OIT, e as AIOs ativam perguntas específicas no DMC.",
          "A autodeclaração exige documento de cartório.",
          "As AIOs coincidem sempre com um município inteiro.",
          "Em Terras Indígenas 100% falam português.",
          "O sigilo não se aplica a PCTs."
        ],
        answer: 0,
        comment: "Páginas 39 a 42.",
        tip: "Autodeclaração + OIT 169 + AIO no DMC + Sigilo."
      },
      {
        num: 44,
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
        num: 45,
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
        num: 46,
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
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Subsistência vs. Lazer e Excluídos",
        stem: "São excluídos da coleta do 12º Censo Agropecuário (p. 53–54):",
        options: [
          "animais de estimação, lazer/passatempo exclusivo, laboratório/vacinas, estações experimentais, hortos, hotéis-fazenda, conventos, hospitais, escolas profissionalizantes e prisões.",
          "sítios familiares de subsistência.",
          "hidroponia urbana comercial.",
          "criação comercial de abelhas.",
          "lavouras permanentes."
        ],
        answer: 0,
        comment: "Páginas 53 e 54.",
        tip: "Subsistência = sim; lazer/pets/excluídos = não."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Apicultores em matas de terceiros, extrativistas sem terra própria e produtores que saíram de terras arrendadas antes de 31/12/2026 (p. 57–58)",
        options: [
          "são recenseados como produtores sem área e respondem ao questionário.",
          "são excluídos do censo.",
          "são classificados como hotéis-fazenda.",
          "não respondem a nenhum questionário.",
          "são registrados como indústrias."
        ],
        answer: 0,
        comment: "Páginas 57 e 58.",
        tip: "Produtor sem área responde ao questionário."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel e Indústrias",
        stem: "Sobre boitel e estabelecimentos pertencentes a indústrias (p. 59),",
        options: [
          "no boitel, animais de terceiros contam nos estabelecimentos de seus respectivos donos; na indústria, investiga-se somente a parte agropecuária/florestal/aquícola.",
          "o boitel registra animais de terceiros como próprios.",
          "a indústria tem toda a produção fabril somada ao Censo Agro.",
          "boitel com animais próprios é excluído.",
          "indústrias são totalmente excluídas."
        ],
        answer: 0,
        comment: "Página 59.",
        tip: "Boitel: terceiros vão para o dono. Indústria: só a parte agro/florestal/aquícola."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "De acordo com a página 60, propriedade rural e estabelecimento agropecuário",
        options: [
          "não são sinônimos: uma propriedade pode conter mais de um estabelecimento (produtores distintos com produção própria) e mais de uma propriedade pode formar um único estabelecimento.",
          "são sempre a mesma coisa.",
          "nunca coincidem.",
          "exigem escritura emitida em 2026.",
          "só existem fora de áreas urbanas."
        ],
        answer: 0,
        comment: "Página 60.",
        tip: "Propriedade ≠ Estabelecimento."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede vs. Maior Parte das Terras",
        stem: "Quando um estabelecimento contínuo abrange terras em dois municípios: havendo Sede, prevalece o município da Sede; sem Sede, prevalece (p. 61)",
        options: [
          "o município onde está localizada a maior parte de suas terras.",
          "o município de menor área.",
          "a divisão ao meio.",
          "a capital do estado.",
          "o município mais populoso."
        ],
        answer: 0,
        comment: "Página 61.",
        tip: "Com Sede → Sede | Sem Sede → Maior parte das terras."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — 4 Condições",
        stem: "Para que áreas não contínuas do mesmo produtor formem um único estabelecimento (p. 61–63), devem estar no mesmo município, usar os mesmos recursos técnicos, usar os mesmos recursos humanos e",
        options: [
          "estar subordinadas a uma única administração.",
          "ter exatamente a mesma área.",
          "estar separadas por menos de 50 metros.",
          "cultivar apenas milho.",
          "ter escrituras iguais."
        ],
        answer: 0,
        comment: "Página 61.",
        tip: "4 condições: Mesmo Município + Rec. Técnicos + Rec. Humanos + Administração Única."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Na partilha com consenso = 1 estabelecimento; quando cada herdeiro ocupa e explora sua parte = estabelecimentos diferentes; e no litígio judicial (p. 65),",
        options: [
          "considera-se produtor quem era responsável economicamente pela exploração na data de referência (31/12/2026).",
          "o juiz é considerado produtor.",
          "a área não é recenseada.",
          "o prefeito responde.",
          "preenchem-se dois questionários iguais."
        ],
        answer: 0,
        comment: "Página 65.",
        tip: "Litígio = responsável econômico em 31/12/2026."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "Estabelecimentos com pés novos ou perda climática em 2026 (p. 65–66)",
        options: [
          "devem ser recenseados normalmente, anotando-se o motivo no campo Observações do DMC.",
          "devem ser excluídos da lista prévia.",
          "devem ser classificados como lazer.",
          "não respondem ao questionário.",
          "devem ser transferidos para outro município."
        ],
        answer: 0,
        comment: "Página 66.",
        tip: "Sem produção por pés novos ou clima = recenseia + Observações no DMC."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária",
        stem: "Na exploração comunitária (p. 66), preenche-se 1 questionário quando a produção é __________, e 1 questionário por família quando a produção é __________.",
        options: [
          "coletiva — individual.",
          "individual — coletiva.",
          "urbana — rural.",
          "temporária — permanente.",
          "aquícola — florestal."
        ],
        answer: 0,
        comment: "Página 66.",
        tip: "Coletiva = 1 | Individual = 1 por família."
      },
      {
        num: 56,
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
        num: 57,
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
        num: 58,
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
        num: 59,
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
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Missão do IBGE",
        stem: "A missão institucional do IBGE (p. 4) consiste em retratar o Brasil com informações necessárias ao conhecimento de sua realidade e",
        options: [
          "ao exercício da cidadania.",
          "à cobrança de impostos.",
          "ao julgamento de processos.",
          "à fiscalização policial.",
          "à venda de terras."
        ],
        answer: 0,
        comment: "Página 4.",
        tip: "Conhecimento da realidade + exercício da cidadania."
      }
    ]
  });
})();
