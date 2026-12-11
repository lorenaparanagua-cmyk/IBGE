/**
 * AProve — Simulado 10 Completo (18/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S10 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Distância percorrida por equipe em km">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Distância Percorrida por Equipe (em km)</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">30</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">60</text>
        <rect x="86" y="68" width="52" height="100" rx="4" fill="#1D5FD1"/><text x="112" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">50</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. 1</text>
        <rect x="176" y="98" width="52" height="70" rx="4" fill="#0F2D52"/><text x="202" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">35</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. 2</text>
        <rect x="266" y="58" width="52" height="110" rx="4" fill="#1D5FD1"/><text x="292" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">55</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. 3</text>
        <rect x="356" y="88" width="52" height="80" rx="4" fill="#1D5FD1"/><text x="382" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">40</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. 4</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 10,
    title: "Simulado 10",
    date: "18/12/2026",
    focus: "Coordenadas Geográficas (Latitude/Longitude) e Escala Cartográfica",
    texts: {
      T1: {
        title: "Linhas invisíveis que localizam qualquer ponto da Terra",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Desde as grandes navegações, a humanidade busca maneiras precisas de saber exatamente onde está na superfície terrestre. Para resolver esse desafio, a geografia dividiu o planeta por meio de linhas imaginárias horizontais e verticais que se cruzam formando uma rede global de referência.",
          "As linhas horizontais partem da Linha do Equador e medem a distância para o Norte ou para o Sul. Já as linhas verticais tomam como base o Meridiano de Greenwich e indicam o afastamento para o Leste ou para o Oeste. Com apenas dois números, torna-se possível localizar desde uma grande capital até a porteira de um sítio no interior.",
          "Hoje, aparelhos portáteis captam sinais de satélite e exibem essas coordenadas em segundos. Mesmo assim, a tecnologia não dispensa a atenção humana: obstáculos naturais, árvores fechadas ou falhas momentâneas de sinal podem gerar deslocamentos se o operador não conferir o ponto no mapa.",
          "Por isso, unir o recurso eletrônico à leitura atenta do terreno garante que cada registro geográfico corresponda fielmente ao lugar visitado."
        ]
      },
      T2: {
        title: "Do desenho reduzido à medida real do terreno",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Nenhum mapa conseguiria caber em uma folha de papel se fosse desenhado no tamanho verdadeiro das estradas, rios e fazendas que representa. Para tornar a leitura viável, a cartografia reduz proporcionalmente todas as dimensões do terreno.",
          "A escala indica quantas vezes a realidade foi diminuída para caber no desenho. Quanto maior o número depois dos dois pontos, maior foi a redução aplicada e maior é a área abrangida naquela mesma folha.",
          "Compreender essa proporção permite transformar poucos centímetros medidos com uma régua na distância exata em quilômetros que será percorrida em campo."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o terceiro parágrafo do Texto I, mesmo com aparelhos portáteis que captam sinais de satélite, a conferência humana continua necessária porque",
        options: [
          "obstáculos naturais, árvores fechadas ou falhas de sinal podem causar deslocamentos se o ponto não for conferido no mapa.",
          "os sinais de satélite funcionam apenas em áreas urbanas asfaltadas.",
          "aparelhos portáteis não exibem números de latitude e longitude.",
          "a Linha do Equador muda de posição durante o ano.",
          "os mapas impressos dispensam qualquer referência geográfica."
        ],
        answer: 0,
        comment: "O terceiro parágrafo aponta que obstáculos naturais, árvores fechadas ou falhas momentâneas de sinal podem gerar deslocamentos se o operador não conferir no mapa.",
        tip: "Localize no 3º parágrafo os três fatores que podem interferir no sinal."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de explicar como as linhas horizontais e verticais permitem localizar qualquer ponto com dois números (parágrafo 2), o texto",
        options: [
          "aborda o uso atual de aparelhos portáteis com sinais de satélite e a importância de conferir o ponto no mapa.",
          "descreve a história das grandes navegações marítimas.",
          "afirma que apenas capitais podem ser localizadas por coordenadas.",
          "critica o uso de mapas durante viagens no interior.",
          "nega a existência do Meridiano de Greenwich."
        ],
        answer: 0,
        comment: "O terceiro parágrafo trata exatamente dos aparelhos portáteis e da necessidade de conferência humana.",
        tip: "Leia o 3º parágrafo logo após o 2º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"exibem essas coordenadas em segundos\", a expressão \"essas coordenadas\" retoma",
        options: [
          "os dois números obtidos a partir da Linha do Equador e do Meridiano de Greenwich.",
          "as árvores fechadas e os obstáculos naturais.",
          "as grandes navegações.",
          "as falhas momentâneas de sinal.",
          "as porteiras de madeira."
        ],
        answer: 0,
        comment: "'Essas coordenadas' retoma o par numérico de localização definido no segundo parágrafo.",
        tip: "'Essas' aponta para a referência explicada no parágrafo anterior."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, a locução \"Mesmo assim\" estabelece relação de",
        options: [
          "ressalva / concessão.",
          "causa.",
          "finalidade.",
          "proporção.",
          "comparação."
        ],
        answer: 0,
        comment: "'Mesmo assim' introduz uma ressalva/contraste entre a rapidez dos aparelhos portáteis e a necessidade de conferência humana.",
        tip: "'Mesmo assim' e 'ainda assim' marcam ressalva."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No último parágrafo do Texto I, o advérbio \"fielmente\" (em \"corresponda fielmente ao lugar visitado\") tem sentido equivalente a",
        options: [
          "exatamente.",
          "aproximadamente.",
          "raramente.",
          "lentamente.",
          "duvidosamente."
        ],
        answer: 0,
        comment: "Corresponder 'fielmente' ao lugar visitado significa corresponder com exatidão.",
        tip: "Fielmente = exatamente, com precisão."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "O operador uniu o recurso eletrônico à leitura atenta do terreno.",
          "A equipe seguiu à pé até a porteira do sítio.",
          "Não houve falha atribuída à nenhuma antena local.",
          "O aparelho foi entregue à ele no posto.",
          "A medição começou à partir das sete horas."
        ],
        answer: 0,
        comment: "'Uniu... à leitura atenta' reúne preposição 'a' + artigo feminino 'a' ('a leitura'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'uniu... ao exame atento' → no feminino, 'à leitura atenta'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "As linhas imaginárias horizontais, partem da Linha do Equador.",
          "Desde as grandes navegações, a humanidade busca maneiras precisas de orientação.",
          "Os aparelhos portáteis, captam sinais de satélite em segundos.",
          "A leitura atenta do terreno, evita deslocamentos no registro.",
          "As coordenadas geográficas, localizam qualquer ponto da Terra."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial temporal deslocado ('Desde as grandes navegações'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem linhas imaginárias que cruzam todo o globo terrestre.",
          "Fazem muitos séculos que os navegadores usam coordenadas.",
          "Houveram interferências no sinal perto das árvores fechadas.",
          "Falta referências claras naquele trecho do mapa.",
          "Devem haver poucos obstáculos na entrada da sede."
        ],
        answer: 0,
        comment: "'Existem linhas imaginárias' concorda com o sujeito plural. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam referências'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, quanto maior for o número depois dos dois pontos em uma escala cartográfica,",
        options: [
          "maior foi a redução aplicada e maior é a área abrangida naquela mesma folha.",
          "menor foi a redução aplicada ao desenho.",
          "menor é a extensão territorial representada na folha.",
          "mais próximo do tamanho real está o desenho.",
          "menos quilômetros cabem em cada centímetro do mapa."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma literalmente que quanto maior o número depois dos dois pontos, maior foi a redução aplicada e maior é a área abrangida naquela mesma folha.",
        tip: "Escala 1:250.000 reduz mais e mostra uma área maior do que 1:50.000."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "a escala cartográfica reduz proporcionalmente o terreno e permite calcular distâncias reais a partir do mapa.",
          "mapas só podem ser desenhados no tamanho verdadeiro das estradas.",
          "réguas não servem para medir distâncias em mapas.",
          "quanto menor a redução, maior a área representada.",
          "a cartografia dispensa proporções matemáticas."
        ],
        answer: 0,
        comment: "Os três parágrafos explicam o conceito de redução proporcional e o cálculo de distâncias reais pela escala.",
        tip: "Busque a síntese fiel aos três parágrafos do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No primeiro parágrafo do Texto II, em \"Para tornar a leitura viável, a cartografia reduz proporcionalmente todas as dimensões\", a palavra \"Para\" introduz ideia de",
        options: [
          "finalidade.",
          "oposição.",
          "tempo passado.",
          "conclusão.",
          "condição negativa."
        ],
        answer: 0,
        comment: "'Para tornar a leitura viável' expressa o objetivo/finalidade da redução proporcional.",
        tip: "'Para' + infinitivo geralmente indica finalidade."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "quilômetros — proporção — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "régua — dêem — saude"
        ],
        answer: 0,
        comment: "'Quilômetros' (proparoxítona), 'proporção' (oxítona em 'ão') e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas como 'quilômetros' são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A medição começou _______ dez minutos e o capítulo trata _______ escalas cartográficas.\"",
        options: [
          "há — acerca das",
          "a — há cerca das",
          "há — à cerca das",
          "a — acerca das",
          "há cerca — a cerca das"
        ],
        answer: 0,
        comment: "'Há dez minutos' = tempo passado; 'acerca das escalas' = sobre as escalas.",
        tip: "'Há' (tempo decorrido) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A leitura da escala ajuda no planejamento do percurso.",
          "Os técnicos assistiram a aula de cartografia.",
          "Eles obedeceram todas as orientações do instrutor.",
          "O agente preferiu usar a régua do que estimar no olho.",
          "A equipe informou os colegas sobre a distância."
        ],
        answer: 0,
        comment: "'Ajuda no planejamento' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a regência de 'assistir a', 'obedecer a' e 'preferir X a Y'."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No último parágrafo do Texto II, em \"na distância exata\", o vocábulo \"exata\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Exata' qualifica o substantivo 'distância', sendo um adjetivo.",
        tip: "Palavra que qualifica substantivo ('distância exata') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:250.000, a distância em linha reta entre duas sedes rurais mede 7,2 cm. Na realidade, essa distância é de",
        options: [
          "1,8 km.",
          "7,2 km.",
          "14,4 km.",
          "18 km.",
          "72 km."
        ],
        answer: 3,
        comment: "7,2 × 250.000 = 1.800.000 cm = 18.000 m = 18 km.",
        tip: "Na escala 1:250.000, 1 cm = 2,5 km → 7,2 × 2,5 = 18 km."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Uma estrada real tem 15 km de extensão e foi representada em um mapa por um segmento de 6 cm. Qual é a escala desse mapa?",
        options: [
          "1:25.000.",
          "1:50.000.",
          "1:100.000.",
          "1:250.000.",
          "1:500.000."
        ],
        answer: 3,
        comment: "15 km = 1.500.000 cm. Escala = 6 / 1.500.000 = 1 / 250.000 (1:250.000).",
        tip: "Converta 15 km para cm (1.500.000 cm) e divida por 6 cm → 250.000."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:50.000, uma trilha tem 9 km na realidade. Quantos centímetros essa trilha medirá no mapa?",
        options: [
          "4,5 cm.",
          "9 cm.",
          "12 cm.",
          "18 cm.",
          "45 cm."
        ],
        answer: 3,
        comment: "9 km = 900.000 cm. No mapa: 900.000 / 50.000 = 18 cm.",
        tip: "Na escala 1:50.000, 1 km = 2 cm no mapa → 9 km = 18 cm."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "De 160 pontos geográficos conferidos em campo, 95% estavam dentro da margem de precisão esperada. Quantos pontos precisaram de nova captura?",
        options: [
          "4.",
          "6.",
          "8.",
          "10.",
          "12."
        ],
        answer: 2,
        comment: "100% - 95% = 5%. 5% de 160 = 0,05 × 160 = 8 pontos.",
        tip: "10% de 160 = 16 → metade (5%) = 8."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De um percurso de 120 km, percorreu-se 2/5 no primeiro dia e 1/3 do restante no segundo dia. Quantos quilômetros ainda faltam?",
        options: [
          "36 km.",
          "42 km.",
          "48 km.",
          "54 km.",
          "60 km."
        ],
        answer: 2,
        comment: "1º dia: 2/5 de 120 = 48 km → restam 72 km. 2º dia: 1/3 de 72 = 24 km → faltam 72 - 24 = 48 km.",
        tip: "120 - 48 = 72 km restantes; 1/3 de 72 = 24 km; sobram 48 km."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Um agente captura 21 coordenadas em 3 horas. Mantendo o mesmo ritmo, quantas coordenadas capturará em 5 horas?",
        options: [
          "28.",
          "30.",
          "35.",
          "40.",
          "42."
        ],
        answer: 2,
        comment: "21 / 3 = 7 por hora → 5 × 7 = 35 coordenadas.",
        tip: "7 por hora × 5 horas = 35."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O quíntuplo de um número somado a 7 é igual a 62. Qual é esse número?",
        options: [
          "9.",
          "10.",
          "11.",
          "12.",
          "13."
        ],
        answer: 2,
        comment: "5x + 7 = 62 → 5x = 55 → x = 11.",
        tip: "62 - 7 = 55; 55 / 5 = 11."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Conversão de Unidades",
        stem: "Uma propriedade mede 4,2 km². Em hectares (1 km² = 100 ha), essa área corresponde a",
        options: [
          "42 ha.",
          "420 ha.",
          "4.200 ha.",
          "42.000 ha.",
          "0,42 ha."
        ],
        answer: 1,
        comment: "4,2 × 100 = 420 ha.",
        tip: "Multiplique km² por 100 para achar hectares."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um terreno triangular tem 30 m de base e 16 m de altura. A área desse terreno, em m², é",
        options: [
          "120 m².",
          "240 m².",
          "360 m².",
          "480 m².",
          "960 m²."
        ],
        answer: 1,
        comment: "Área = (30 × 16) / 2 = 30 × 8 = 240 m².",
        tip: "(Base × Altura) / 2 = (30 × 16) / 2 = 240 m²."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Volume e Litros",
        stem: "Um tanque em formato de bloco retangular mede 2 m × 1,5 m × 1 m. Sua capacidade em litros (1 m³ = 1.000 L) é",
        options: [
          "1.500 litros.",
          "2.000 litros.",
          "2.500 litros.",
          "3.000 litros.",
          "4.500 litros."
        ],
        answer: 3,
        comment: "Volume = 2 × 1,5 × 1 = 3 m³ = 3.000 litros.",
        tip: "2 × 1,5 × 1 = 3 m³ = 3.000 L."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Média",
        stem: `Com base no gráfico de distância percorrida por equipe: ${SVG_BAR_S10} a média aritmética das distâncias percorridas pelas quatro equipes foi`,
        options: [
          "42 km.",
          "44 km.",
          "45 km.",
          "46 km.",
          "48 km."
        ],
        answer: 2,
        comment: "(50 + 35 + 55 + 40) / 4 = 180 / 4 = 45 km.",
        tip: "(50 + 40) + (35 + 55) = 90 + 90 = 180; 180 / 4 = 45."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Mediana",
        stem: "As distâncias percorridas por cinco agentes foram: 19 km, 25 km, 14 km, 30 km e 21 km. A mediana dessas distâncias é",
        options: [
          "19 km.",
          "21 km.",
          "22 km.",
          "25 km.",
          "30 km."
        ],
        answer: 1,
        comment: "Ordem crescente: 14, 19, [21], 25, 30 → Mediana = 21 km.",
        tip: "Ordene: 14, 19, 21, 25, 30 → termo central = 21 km."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um posto gastou R$ 215,50 com mapas e R$ 184,50 com pranchetas. Qual foi o total gasto?",
        options: [
          "R$ 390,00.",
          "R$ 395,00.",
          "R$ 400,00.",
          "R$ 405,00.",
          "R$ 410,00."
        ],
        answer: 2,
        comment: "215,50 + 184,50 = R$ 400,00.",
        tip: "0,50 + 0,50 = 1,00 → 215 + 184 + 1 = 400."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um cubo tem volume igual a 64 cm³. Qual é a medida de cada aresta desse cubo?",
        options: [
          "2 cm.",
          "4 cm.",
          "8 cm.",
          "16 cm.",
          "32 cm."
        ],
        answer: 1,
        comment: "a³ = 64 → a = 4 cm (pois 4 × 4 × 4 = 64).",
        tip: "4³ = 64 → aresta = 4 cm."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em uma equipe de 56 pessoas, a razão entre supervisores e recenseadores é de 1 para 7. Quantos são os recenseadores?",
        options: [
          "7.",
          "8.",
          "42.",
          "48.",
          "49."
        ],
        answer: 4,
        comment: "Total de partes = 1 + 7 = 8. Cada parte = 56 / 8 = 7. Recenseadores = 7 × 7 = 49.",
        tip: "56 / 8 = 7 por parte → 7 × 7 = 49."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas — Latitude",
        stem: "De acordo com a apostila (p. 48), a latitude é medida em graus a partir da Linha do Equador e varia de",
        options: [
          "0° a 90°, podendo ser Norte (positiva) ou Sul (negativa).",
          "0° a 180°, podendo ser Leste ou Oeste.",
          "0° a 360°, sempre positiva.",
          "0° a 45°, apenas no hemisfério norte.",
          "90° a 180°, apenas sobre os oceanos."
        ],
        answer: 0,
        comment: "Latitude = 0° a 90° a partir do Equador, Norte (+) ou Sul (-) (p. 48).",
        tip: "Latitude = Equador (0°–90°, N+ / S-)."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas — Longitude",
        stem: "De acordo com a página 48, a longitude é medida em graus a partir do Meridiano de Greenwich e varia de",
        options: [
          "0° a 180°, podendo ser Leste (positiva) ou Oeste (negativa).",
          "0° a 90°, podendo ser Norte ou Sul.",
          "0° a 360°, apenas no hemisfério sul.",
          "0° a 60°, apenas em capitais.",
          "180° a 360°, sempre negativa."
        ],
        answer: 0,
        comment: "Longitude = 0° a 180° a partir de Greenwich, Leste (+) ou Oeste (-) (p. 48).",
        tip: "Longitude = Greenwich (0°–180°, L+ / O-)."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas no Brasil — Sinais",
        stem: "Como o Brasil está situado quase integralmente ao sul da Linha do Equador e totalmente a oeste do Meridiano de Greenwich (p. 48–49), ao conferir coordenadas geográficas no país espera-se",
        options: [
          "latitude negativa (na quase totalidade do território) e longitude negativa (em todo o território).",
          "latitude positiva e longitude positiva em todos os estados.",
          "latitude zero em todos os municípios.",
          "longitude maior que 180°.",
          "valores sem sinal nem referência."
        ],
        answer: 0,
        comment: "O exemplo da página 49 (Latitude -22.326 e Longitude -42.669) ilustra ambos os valores negativos.",
        tip: "Brasil = Sul (lat -) e Oeste (lon -)."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Captura de Coordenadas em Áreas Rurais",
        stem: "De acordo com as páginas 49 e 50, em áreas rurais a captura de coordenadas geográficas deve ser realizada",
        options: [
          "manualmente, preferencialmente na entrada da sede do estabelecimento agropecuário.",
          "automaticamente enquanto o veículo está em movimento na rodovia.",
          "apenas na sede da prefeitura municipal.",
          "somente após o encerramento do censo.",
          "dispensando a conferência no mapa do setor."
        ],
        answer: 0,
        comment: "A captura rural deve ser manual e preferencialmente na entrada da sede do estabelecimento (p. 50).",
        tip: "Rural = captura manual na entrada da sede."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Navegação — Escala Cartográfica",
        stem: "Na leitura de mapas durante a navegação em campo (p. 24–25), a escala cartográfica representa",
        options: [
          "a proporção entre a medida representada no mapa e a medida real correspondente no terreno.",
          "a quantidade de habitantes do setor.",
          "o número de perguntas do questionário.",
          "o código postal do município.",
          "a data de nascimento do produtor."
        ],
        answer: 0,
        comment: "Escala = relação proporcional entre distância gráfica no mapa e distância real no terreno (p. 24–25).",
        tip: "Escala = proporção mapa : realidade."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Navegação — Imagem de Satélite",
        stem: "Na interpretação de imagens de satélite em campo (p. 26–27), quais elementos visuais ajudam o Recenseador a identificar construções, estradas e cultivos?",
        options: [
          "Forma, tamanho, localização e cores.",
          "Apenas o número do CPF do morador.",
          "Somente o código de barras do aparelho.",
          "Exclusivamente o nome do cartório.",
          "Apenas o som ambiente."
        ],
        answer: 0,
        comment: "Forma, tamanho, localização e cores são os 4 elementos destacados nas páginas 26 e 27.",
        tip: "Imagem de satélite: forma, tamanho, localização e cores."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — MME e Mapa do Setor",
        stem: "Para planejar como chegar até o seu setor censitário dentro do município, o Recenseador consulta no posto o __________, e para percorrer o interior do setor utiliza o __________ e o Descritivo (p. 20).",
        options: [
          "Mapa Municipal Estatístico (MME) — Mapa do Setor Censitário.",
          "CNEFE — SIGC.",
          "CNQ — CEQ.",
          "Pronaf — FAO.",
          "ILPI — IACA."
        ],
        answer: 0,
        comment: "MME = acesso ao setor no município; Mapa do Setor + Descritivo = orientação dentro do setor (p. 20).",
        tip: "MME = município/acesso | Mapa do Setor + Descritivo = dentro do setor."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — Ponto Inicial",
        stem: "Se o Ponto Inicial descrito no Descritivo do Setor estiver inacessível (p. 28), o Recenseador",
        options: [
          "pode adotar outro ponto de mais fácil acesso para iniciar o trabalho, comunicando sempre o Supervisor.",
          "deve alterar o perímetro externo do setor.",
          "deve pular o setor.",
          "deve coletar o setor vizinho.",
          "não precisa avisar ninguém."
        ],
        answer: 0,
        comment: "Pode adotar outro ponto de mais fácil acesso, comunicando sempre o Supervisor (p. 28).",
        tip: "Troca de ponto inicial = comunique sempre o Supervisor."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Perímetro Inalterável",
        stem: "O Recenseador pode alterar o perímetro ou os limites do seu setor censitário (p. 30)?",
        options: [
          "Não, em hipótese alguma; diante de dúvida ou divergência, deve comunicar imediatamente a supervisão.",
          "Sim, sempre que achar que o setor está grande.",
          "Sim, quando uma estrada tiver buracos.",
          "Sim, se o vizinho pedir.",
          "Sim, aos domingos."
        ],
        answer: 0,
        comment: "O perímetro do setor é inalterável pelo recenseador em qualquer hipótese (p. 30).",
        tip: "Perímetro do setor = NUNCA altera."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa",
        stem: "De acordo com as páginas 32 e 33, o Brasil possui 27 Unidades da Federação, 5.569 municípios, 10.744 distritos e cerca de",
        options: [
          "645 subdistritos.",
          "566 subdistritos.",
          "1.000 subdistritos.",
          "2.500 subdistritos.",
          "100 subdistritos."
        ],
        answer: 0,
        comment: "Aproximadamente 645 subdistritos no país (p. 33).",
        tip: "27 UFs | 5.569 Municípios | 10.744 Distritos | ~645 Subdistritos."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo",
        stem: "No geocódigo 51 04104 05 00 0016 (p. 34), os cinco dígitos \"04104\" identificam",
        options: [
          "o Município.",
          "a Unidade da Federação.",
          "o Distrito.",
          "o Subdistrito.",
          "o Setor."
        ],
        answer: 0,
        comment: "UF (2) → Município (5) → Distrito (2) → Subdistrito (2) → Setor (4) (p. 34).",
        tip: "5 dígitos após a UF = código do Município."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Situação e Tipos Especiais",
        stem: "Sobre os critérios numéricos dos tipos especiais de setores (p. 37–38), assinale a alternativa correta.",
        options: [
          "Agrupamento Indígena e Quilombola exigem 15 ou mais indivíduos; Agrovila exige mais de 50 domicílios associados a Projetos de Assentamento.",
          "Agrovila exige menos de 10 domicílios.",
          "Agrupamento Indígena exige 500 domicílios.",
          "ILPI refere-se a crianças e IACA a idosos.",
          "Massas d'água são áreas de coleta domiciliar."
        ],
        answer: 0,
        comment: "15+ para agrupamentos indígena/quilombola; > 50 domicílios em assentamento para agrovila (p. 37–38).",
        tip: "15+ = Indígena/Quilombola | >50 = Agrovila."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs e AIOs",
        stem: "Sobre Povos e Comunidades Tradicionais e AIOs (p. 39–42), assinale a alternativa correta.",
        options: [
          "A autodeclaração admite multiplicidade de identidades, a consulta prévia às lideranças respalda-se na Convenção 169 da OIT, e as AIOs acionam perguntas específicas no DMC.",
          "A autodeclaração só vale com documento cartorário.",
          "As AIOs coincidem sempre com um único setor.",
          "Em Terras Indígenas 100% falam português.",
          "O sigilo estatístico não se aplica em áreas de PCTs."
        ],
        answer: 0,
        comment: "Todos os pontos da alternativa A sintetizam fielmente as páginas 39 a 42.",
        tip: "Autodeclaração + OIT 169 + AIO no DMC + Sigilo."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE e Sigilo",
        stem: "No CNEFE (p. 43–47), quando um endereço rural não tem número nem complemento que permita localizá-lo no logradouro, o ponto de referência é obrigatório e",
        options: [
          "deve usar marcos físicos permanentes sem citar nomes ou apelidos de moradores.",
          "deve conter o nome completo do proprietário.",
          "deve ser deixado em branco.",
          "deve indicar apenas o CEP.",
          "deve repetir o nome do estado."
        ],
        answer: 0,
        comment: "Marcos físicos permanentes sem identificar pessoas preservam o sigilo estatístico (p. 47).",
        tip: "Sem número/complemento = ponto de referência obrigatório (sem nomes de pessoas)."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Data e Período de Referência",
        stem: "No 12º Censo Agropecuário, a data de referência é __________ e o período de referência é __________ (p. 51).",
        options: [
          "31/12/2026 — 01/01/2026 a 31/12/2026.",
          "31/12/2027 — 01/01/2027 a 31/12/2027.",
          "01/01/2026 — 01/01/2025 a 31/12/2025.",
          "31/12/2025 — 01/01/2026 a 31/12/2026.",
          "01/01/2027 — 01/01/2026 a 31/12/2026."
        ],
        answer: 0,
        comment: "Data = 31/12/2026; Período = 01/01/2026 a 31/12/2026 (p. 51).",
        tip: "Data: 31/12/2026 | Período: 01/01/2026 a 31/12/2026."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Subsistência vs. Lazer e Excluídos",
        stem: "De acordo com as páginas 52 a 55, qual situação é recenseável no 12º Censo Agropecuário?",
        options: [
          "Pequena criação de aves e cultivo de mandioca para subsistência da família.",
          "Criação de cães e gatos de estimação.",
          "Pomar cultivado exclusivamente para lazer/passatempo.",
          "Hotel-fazenda sem atividade produtiva enquadrada.",
          "Estação experimental e criação de animais para vacinas."
        ],
        answer: 0,
        comment: "Subsistência familiar e venda/troca são recenseáveis; lazer, pets, hotel-fazenda, estação experimental e vacinas são excluídos.",
        tip: "Subsistência/venda = recenseável; lazer/pets/excluídos = não recenseável."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Pesque-Pague e Hidroponia",
        stem: "Sobre pesque-pague e hidroponia (p. 56), assinale a alternativa correta.",
        options: [
          "O pesque-pague é recenseável quando há criação e engorda de peixes no local; e o cultivo comercial em hidroponia também é recenseável, mesmo em área urbana.",
          "O pesque-pague entra mesmo quando apenas compra peixes prontos sem criar/engordar.",
          "Hidroponia não entra no Censo Agropecuário.",
          "Nenhuma atividade em área urbana pode ser recenseada.",
          "Pesque-pague é sempre excluído."
        ],
        answer: 0,
        comment: "Pesque-pague com criação e engorda + hidroponia comercial = ambos recenseáveis (p. 56).",
        tip: "Pesque-pague com criação/engorda = sim; hidroponia = sim."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Produtores que atuam sem área delimitada — como apicultores em matas de terceiros, extrativistas, criadores em beira de estradas e produtores que saíram de terras arrendadas antes de 31/12/2026 (p. 57–58) —",
        options: [
          "são recenseados como produtores sem área e respondem ao questionário.",
          "são excluídos do censo.",
          "são classificados como unidades de lazer.",
          "são registrados como indústrias.",
          "não têm sua produção investigada."
        ],
        answer: 0,
        comment: "Todos esses casos configuram produtores sem área e respondem ao questionário (p. 57–58).",
        tip: "Produtor sem área responde ao questionário normalmente."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel e Indústrias",
        stem: "Sobre boitel e estabelecimentos pertencentes a indústrias (p. 59),",
        options: [
          "no boitel, animais de terceiros contam nos estabelecimentos de seus respectivos donos; e na indústria, o Censo Agro investiga somente a parte agropecuária/florestal/aquícola.",
          "o boitel registra animais de terceiros como próprios.",
          "o Censo Agro investiga a linha de produção fabril da indústria.",
          "boitel com animais próprios é excluído.",
          "indústrias não têm a parte agrícola investigada."
        ],
        answer: 0,
        comment: "As duas regras da página 59 estão sintetizadas corretamente na alternativa A.",
        tip: "Boitel: terceiros vão para o dono. Indústria: investiga só a parte agro/florestal/aquícola."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Sede vs. Maior Parte das Terras",
        stem: "Um estabelecimento contínuo estende-se por dois municípios: a Sede fica no Município A, enquanto a maior parte das terras fica no Município B (p. 61). Onde será recenseado?",
        options: [
          "No Município A (onde fica a Sede), computando-se toda a produção no Município A.",
          "No Município B (maior parte das terras).",
          "Dividido entre A e B.",
          "Em nenhum município.",
          "Apenas após mudar a Sede."
        ],
        answer: 0,
        comment: "A Sede prevalece sobre a maior parte das terras (p. 61).",
        tip: "Com Sede → município da Sede; Sem Sede → maior parte das terras."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas",
        stem: "Duas áreas não contínuas exploradas pelo mesmo produtor só formam um único estabelecimento se atenderem simultaneamente a quatro condições (p. 61–63):",
        options: [
          "mesmo município, mesmos recursos técnicos, mesmos recursos humanos e administração única.",
          "mesma área, mesmo solo, mesma cultura e mesma escritura.",
          "estados vizinhos, equipes separadas, máquinas próprias e dois gerentes.",
          "distância menor que 10 metros, cerca elétrica, poço e silo.",
          "área urbana, CNPJ próprio, 50 empregados e sede administrativa."
        ],
        answer: 0,
        comment: "As 4 condições simultâneas estão na página 61.",
        tip: "4 condições: Mesmo Município + Rec. Técnicos + Rec. Humanos + Administração Única."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Sobre sucessão, partilha e litígio (p. 65), assinale a alternativa correta.",
        options: [
          "Partilha com consenso = 1 estabelecimento; cada herdeiro ocupando e explorando sua parte = estabelecimentos diferentes; litígio = responsável econômico na data de referência.",
          "Litígio = o juiz responde como produtor.",
          "Partilha com consenso = 1 questionário por herdeiro.",
          "Áreas em litígio são excluídas.",
          "Herdeiros nunca são entrevistados."
        ],
        answer: 0,
        comment: "As três situações da página 65 estão corretas na alternativa A.",
        tip: "Consenso = 1 | Partes separadas = separados | Litígio = responsável econômico em 31/12/2026."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "Quando um estabelecimento não teve produção em 2026 por ter apenas mudas novas ou por perda climática (p. 65–66), o Recenseador deve",
        options: [
          "recenseá-lo normalmente e anotar o motivo no campo Observações do DMC.",
          "excluí-lo da lista prévia.",
          "lançar uma produção média estimada.",
          "classificá-lo como lazer.",
          "pular a visita."
        ],
        answer: 0,
        comment: "Recenseia-se e registra-se o motivo em Observações do DMC (p. 66).",
        tip: "Sem produção por pés novos ou clima = recenseia + Observações no DMC."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária",
        stem: "Na exploração comunitária (p. 66), preenche-se 1 questionário quando a produção é __________, e 1 questionário para cada família quando a produção é __________.",
        options: [
          "coletiva — individual.",
          "individual — coletiva.",
          "urbana — rural.",
          "temporária — permanente.",
          "aquícola — florestal."
        ],
        answer: 0,
        comment: "Produção coletiva = 1 questionário; produção individual = 1 questionário por família (p. 66).",
        tip: "Coletiva = 1 | Individual = 1 por família."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Hierarquia no Posto Censitário",
        stem: "A ordem hierárquica descendente no Posto Censitário (p. 14–16) é:",
        options: [
          "AOR → ACR → ACS → Recenseador.",
          "Recenseador → ACS → ACR → AOR.",
          "ACS → AOR → ACR → Recenseador.",
          "ACR → AOR → Recenseador → ACS.",
          "ACI → ACA → ACS → AOR."
        ],
        answer: 0,
        comment: "Descendo na hierarquia do posto: AOR → ACR → ACS → Recenseador (p. 14–16).",
        tip: "Chefe do posto = AOR → coordena ACR → coordena ACS → supervisiona Recenseador."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Permanente vs. Temporária",
        stem: "São órgãos/unidades da estrutura permanente do IBGE (p. 12):",
        options: [
          "a Sede (com diretorias como DGC e DPE/COAGRO) e as 27 Superintendências Estaduais (SES).",
          "o CNQ, o CEQ e os Postos Censitários.",
          "apenas os Recenseadores temporários.",
          "os Agentes Censitários Supervisores.",
          "os postos de coleta temporários."
        ],
        answer: 0,
        comment: "Sede e SES compõem a estrutura permanente (p. 12).",
        tip: "Permanente = Sede + 27 SES (+ 566 Agências)."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Histórico dos Censos Agropecuários",
        stem: "No século XXI, antes do 12º Censo Agropecuário, foram realizados Censos Agropecuários no Brasil nos anos de (p. 8)",
        options: [
          "2007 e 2017.",
          "2000 e 2010.",
          "2005 e 2015.",
          "2002 e 2012.",
          "2010 e 2022."
        ],
        answer: 0,
        comment: "No século XXI: 2007 e 2017 (2000, 2010 e 2022 foram Censos Demográficos) (p. 8).",
        tip: "Censos Agro do século XXI: 2007, 2017 e agora 2027."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Conceito de Pesquisa Censitária",
        stem: "Uma pesquisa censitária (p. 6) caracteriza-se por",
        options: [
          "investigar todo o universo definido — no caso do 12º Censo Agropecuário, todos os estabelecimentos agropecuários do território nacional.",
          "entrevistar apenas uma pequena amostra de 1% das fazendas.",
          "coletar dados apenas em capitais.",
          "dispensar visitas em campo.",
          "investigar apenas indústrias urbanas."
        ],
        answer: 0,
        comment: "Pesquisa censitária cobre 100% do universo definido (p. 6).",
        tip: "Censo = universo completo."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Atualização da Lista Prévia no DMC",
        stem: "Durante o trabalho de campo com o DMC (p. 21), o Recenseador atualiza a lista prévia ao",
        options: [
          "confirmar os endereços existentes, incluir novos estabelecimentos encontrados e excluir os que não existem mais.",
          "apagar todos os endereços antes de começar.",
          "alterar os limites do setor.",
          "registrar nomes de pessoas no logradouro.",
          "pular estabelecimentos novos."
        ],
        answer: 0,
        comment: "Confirmar, incluir e excluir são as três ações de atualização da lista prévia (p. 21).",
        tip: "Lista prévia: confirmar + incluir + excluir."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "SIGC e Acompanhamento de Indicadores",
        stem: "Na gestão do trabalho de campo (p. 15 e 17), o sistema utilizado para acompanhar indicadores de desempenho e alertas operacionais da coleta é o",
        options: [
          "SIGC (Sistema de Indicadores de Desempenho).",
          "Pronaf.",
          "CNEFE.",
          "MME.",
          "ILPI."
        ],
        answer: 0,
        comment: "O SIGC é o sistema de acompanhamento de indicadores e alertas da coleta (p. 15 e 17).",
        tip: "SIGC = indicadores e alertas de desempenho da coleta."
      }
    ]
  });
})();
