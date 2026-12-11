/**
 * AProve — Simulado 25 Completo (02/01/2027)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S25 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Entrevistas realizadas em áreas de PCTs por equipe">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Entrevistas em Setores de PCTs por Equipe</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">25</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">50</text>
        <rect x="86" y="68" width="52" height="100" rx="4" fill="#1D5FD1"/><text x="112" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">42</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. Norte</text>
        <rect x="176" y="98" width="52" height="70" rx="4" fill="#0F2D52"/><text x="202" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">28</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. Sul</text>
        <rect x="266" y="83" width="52" height="85" rx="4" fill="#1D5FD1"/><text x="292" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">35</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. Leste</text>
        <rect x="356" y="113" width="52" height="55" rx="4" fill="#10B981"/><text x="382" y="107" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">21</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. Oeste</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 25,
    title: "Simulado 25",
    date: "02/01/2027",
    focus: "AIOs no DMC, Guia-Intérprete (FUNAI/SESAI) e Razão/Proporção",
    texts: {
      T1: {
        title: "Tecnologia adaptada e mediação cultural no encontro entre saberes",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Quando o trabalho de campo alcança territórios ocupados por povos e comunidades tradicionais, a preparação precisa unir tecnologia e sensibilidade humana. Nos aparelhos eletrônicos de coleta, áreas operacionais específicas são previamente demarcadas para acionar perguntas adequadas à realidade daquelas famílias.",
          "No entanto, a ferramenta digital sozinha não resolve todos os desafios do encontro presencial. Em muitas terras indígenas, grande parte dos moradores fala línguas próprias, o que exige o acompanhamento de um guia-intérprete articulado com órgãos indigenistas e de saúde.",
          "Esse mediador não apenas traduz palavras: ajuda a explicar o sentido da pesquisa dentro dos costumes locais, evita mal-entendidos e fortalece o respeito mútuo.",
          "Assim, a combinação entre formulário adaptado, consulta prévia às lideranças e mediação cultural assegura entrevistas mais claras, éticas e fiéis à realidade comunitária."
        ]
      },
      T2: {
        title: "Razão e proporção: comparar grandezas com equilíbrio",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Comparar duas quantidades por meio de uma razão permite enxergar rapidamente como um grupo se divide — por exemplo, quantos estabelecimentos possuem irrigação em relação aos que dependem apenas da chuva.",
          "Quando conhecemos a razão entre duas partes e o total geral do grupo, somar os termos da razão revela em quantas partes iguais o todo foi dividido. A partir do valor de uma única parte, encontra-se imediatamente qualquer parcela procurada.",
          "Esse raciocínio simples resolve com rapidez problemas de divisão proporcional, escalas e produtividade."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o terceiro parágrafo do Texto I, o papel do guia-intérprete vai além de traduzir palavras porque ele",
        options: [
          "ajuda a explicar o sentido da pesquisa dentro dos costumes locais, evita mal-entendidos e fortalece o respeito mútuo.",
          "preenche sozinho todos os questionários sem ouvir os moradores.",
          "substitui a consulta prévia às lideranças comunitárias.",
          "elimina a necessidade de perguntas adaptadas no aparelho.",
          "divulga as respostas individuais para toda a região."
        ],
        answer: 0,
        comment: "O terceiro parágrafo destaca literalmente essas três contribuições culturais e comunicativas do guia-intérprete.",
        tip: "Localize no 3º parágrafo o papel ampliado do guia-intérprete."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de descrever como o guia-intérprete explica o sentido da pesquisa, evita mal-entendidos e fortalece o respeito (parágrafo 3), o autor",
        options: [
          "conclui que combinar formulário adaptado, consulta prévia e mediação cultural assegura entrevistas claras, éticas e fiéis.",
          "afirma que todos os moradores de terras indígenas falam apenas português.",
          "critica o uso de aparelhos eletrônicos em comunidades tradicionais.",
          "descreve a história da criação dos órgãos de saúde.",
          "nega a importância da consulta prévia às lideranças."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto com essa conclusão.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, a expressão \"Esse mediador\" retoma",
        options: [
          "\"guia-intérprete\", mencionado no final do segundo parágrafo.",
          "\"aparelho eletrônico\".",
          "\"formulário adaptado\".",
          "\"respeito mútuo\".",
          "\"território\"."
        ],
        answer: 0,
        comment: "'Esse mediador' retoma diretamente o termo 'guia-intérprete' da frase anterior.",
        tip: "'Esse mediador' = o guia-intérprete."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, a locução inicial \"No entanto\" introduz ideia de",
        options: [
          "oposição / ressalva.",
          "conclusão.",
          "finalidade.",
          "causa exclusiva.",
          "tempo passado."
        ],
        answer: 0,
        comment: "'No entanto' contrapõe o recurso tecnológico (perguntas no aparelho) aos desafios linguísticos que exigem mediação humana.",
        tip: "'No entanto' = contudo, porém, todavia (adversativa)."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, a expressão \"respeito mútuo\" significa respeito",
        options: [
          "recíproco / entre ambas as partes.",
          "unilateral.",
          "provisório.",
          "obrigatório por multa.",
          "ausente."
        ],
        answer: 0,
        comment: "'Mútuo' significa recíproco, compartilhado entre entrevistador e comunidade.",
        tip: "Mútuo = recíproco."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "A consulta prévia às lideranças comunitárias fortalece o diálogo.",
          "Os técnicos foram à pé até a aldeia.",
          "Não houve dúvida quanto à nenhuma pergunta adaptada.",
          "O aparelho foi entregue à ele no posto.",
          "A entrevista começa à partir das nove horas."
        ],
        answer: 0,
        comment: "'Consulta prévia às lideranças' reúne preposição 'a' + artigo feminino plural 'as' ('as lideranças'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'consulta prévia aos líderes' → no feminino, 'às lideranças'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "Os aparelhos eletrônicos de coleta, acionam perguntas específicas.",
          "Em muitas terras indígenas, grande parte dos moradores fala línguas próprias.",
          "O acompanhamento de um guia-intérprete, facilita a comunicação.",
          "A consulta prévia às lideranças, evita mal-entendidos.",
          "As entrevistas realizadas com respeito, retratam a comunidade."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar deslocado ('Em muitas terras indígenas'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem perguntas específicas acionadas automaticamente no aparelho.",
          "Fazem muitos anos que aquela comunidade mantém sua língua própria.",
          "Houveram dúvidas sobre o acesso à área operacional.",
          "Falta informações sobre o horário da reunião com as lideranças.",
          "Devem haver poucos obstáculos na estrada até a aldeia."
        ],
        answer: 0,
        comment: "'Existem perguntas específicas' concorda com o sujeito plural. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, conhecendo a razão entre duas partes e o total geral do grupo, somar os termos da razão permite",
        options: [
          "descobrir em quantas partes iguais o todo foi dividido para achar o valor de uma única parte.",
          "dispensar a divisão do total geral.",
          "multiplicar diretamente o total pelo maior termo da razão.",
          "ignorar a segunda parcela do grupo.",
          "alterar a proporção original."
        ],
        answer: 0,
        comment: "O segundo parágrafo explica passo a passo o método das partes na divisão proporcional.",
        tip: "Soma dos termos da razão = total de partes iguais."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "o método das partes a partir da razão resolve com rapidez e equilíbrio problemas de divisão proporcional.",
          "razões matemáticas só servem para medir áreas urbanas.",
          "não é possível encontrar uma parcela conhecendo a razão e o total.",
          "somar os termos da razão impede calcular o valor de cada parte.",
          "escalas e produtividade não têm relação com proporção."
        ],
        answer: 0,
        comment: "Os três parágrafos convergem para a aplicação prática da razão e da proporção.",
        tip: "Busque a síntese fiel aos três parágrafos do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No primeiro parágrafo do Texto II, a expressão \"por exemplo\" introduz",
        options: [
          "uma situação ilustrativa do uso de razão.",
          "uma oposição.",
          "uma conclusão final.",
          "uma condição negativa.",
          "um tempo passado."
        ],
        answer: 0,
        comment: "'Por exemplo' ilustra a comparação entre estabelecimentos com e sem irrigação.",
        tip: "'Por exemplo' = exemplificação."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "raciocínio — única — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "razão — dêem — saude"
        ],
        answer: 0,
        comment: "'Raciocínio' (paroxítona em ditongo), 'única' (proparoxítona) e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('única') são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A reunião começou _______ quinze minutos e trata _______ divisão proporcional.\"",
        options: [
          "há — acerca da",
          "a — há cerca da",
          "há — à cerca da",
          "a — acerca da",
          "há cerca — a cerca da"
        ],
        answer: 0,
        comment: "'Há quinze minutos' = tempo passado; 'acerca da divisão' = sobre a divisão.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "O domínio das proporções ajuda na resolução de problemas.",
          "Os alunos assistiram a aula sobre razão e proporção.",
          "Eles obedeceram todas as etapas do cálculo.",
          "O candidato preferiu chutar o valor do que somar as partes.",
          "A equipe informou os colegas sobre o resultado."
        ],
        answer: 0,
        comment: "'Ajuda na resolução' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No último parágrafo do Texto II, em \"Esse raciocínio simples\", os vocábulos \"Esse\" e \"simples\" classificam-se, respectivamente, como",
        options: [
          "pronome demonstrativo e adjetivo.",
          "artigo e advérbio.",
          "preposição e substantivo.",
          "conjunção e verbo.",
          "numeral e pronome."
        ],
        answer: 0,
        comment: "'Esse' é pronome demonstrativo e 'simples' qualifica 'raciocínio', sendo um adjetivo.",
        tip: "'Esse' = pronome demonstrativo; 'simples' = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em uma comunidade tradicional com 117 famílias, a razão entre famílias que praticam extrativismo e famílias que praticam agricultura é de 5 para 4. Quantas famílias praticam extrativismo?",
        options: [
          "52.",
          "58.",
          "65.",
          "72.",
          "78."
        ],
        answer: 2,
        comment: "Total de partes = 5 + 4 = 9. Cada parte = 117 / 9 = 13. Extrativismo = 5 × 13 = 65 famílias.",
        tip: "117 / 9 = 13 por parte → 5 × 13 = 65."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "A razão entre a quantidade de supervisores e recenseadores de um posto é de 2 para 15. Sabendo que há 90 recenseadores nesse posto, quantos são os supervisores?",
        options: [
          "10.",
          "12.",
          "14.",
          "15.",
          "18."
        ],
        answer: 1,
        comment: "15 partes = 90 → 1 parte = 90 / 15 = 6. Supervisores = 2 × 6 = 12.",
        tip: "90 / 15 = 6 por parte → 2 × 6 = 12."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Razão e Proporção — Diferença",
        stem: "Em um setor, a razão entre estabelecimentos com energia solar e sem energia solar é de 3 para 8, e a diferença entre esses dois grupos é de 35 estabelecimentos. Quantos estabelecimentos possuem energia solar?",
        options: [
          "15.",
          "21.",
          "24.",
          "49.",
          "56."
        ],
        answer: 1,
        comment: "Diferença de partes = 8 - 3 = 5 partes = 35 → 1 parte = 7. Energia solar = 3 × 7 = 21.",
        tip: "Quando o enunciado dá a DIFERENÇA (35), subtraia as partes da razão (8 - 3 = 5): 35 / 5 = 7 por parte."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em uma Terra Indígena com 200 moradores entrevistados, 67% falavam português. Quantos moradores falavam português?",
        options: [
          "67.",
          "124.",
          "134.",
          "144.",
          "167."
        ],
        answer: 2,
        comment: "67% de 200 = 2 × 67 = 134 moradores.",
        tip: "67% de 200 = dobro de 67 = 134."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De 480 questionários aplicados em áreas de PCTs, 3/8 foram em comunidades quilombolas e, do restante, 2/5 foram em terras indígenas. Quantos questionários foram aplicados nas demais comunidades tradicionais?",
        options: [
          "120.",
          "150.",
          "180.",
          "210.",
          "240."
        ],
        answer: 2,
        comment: "Quilombolas: 3/8 de 480 = 180 → restam 300. Indígenas: 2/5 de 300 = 120 → sobram 300 - 120 = 180.",
        tip: "480 - 180 = 300 restantes; sobram 3/5 de 300 = 180."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Uma equipe realiza 18 entrevistas com apoio de guia-intérprete em 6 horas. Mantendo o ritmo, quantas entrevistas realizará em 10 horas?",
        options: [
          "24.",
          "27.",
          "30.",
          "33.",
          "36."
        ],
        answer: 2,
        comment: "18 / 6 = 3 por hora → 10 × 3 = 30 entrevistas.",
        tip: "3 por hora × 10 horas = 30."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O quádruplo de um número diminuído de 17 é igual a 75. Qual é esse número?",
        options: [
          "19.",
          "21.",
          "23.",
          "25.",
          "27."
        ],
        answer: 2,
        comment: "4x - 17 = 75 → 4x = 92 → x = 23.",
        tip: "75 + 17 = 92; 92 / 4 = 23."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma reserva indígena tem 32,5 km². Em hectares (1 km² = 100 ha), essa área corresponde a",
        options: [
          "325 ha.",
          "3.250 ha.",
          "32.500 ha.",
          "325.000 ha.",
          "3,25 ha."
        ],
        answer: 1,
        comment: "32,5 × 100 = 3.250 ha.",
        tip: "Multiplique km² por 100."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um terreno retangular tem 60 m de comprimento e 28 m de largura. Sua área, em m², é",
        options: [
          "176 m².",
          "840 m².",
          "1.600 m².",
          "1.680 m².",
          "3.360 m²."
        ],
        answer: 3,
        comment: "60 × 28 = 1.680 m².",
        tip: "6 × 28 = 168 → 60 × 28 = 1.680 m²."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um reservatório tem 13.400 litros. Em m³ (1 m³ = 1.000 L), esse volume é",
        options: [
          "1,34 m³.",
          "13,4 m³.",
          "134 m³.",
          "1.340 m³.",
          "0,134 m³."
        ],
        answer: 1,
        comment: "13.400 / 1.000 = 13,4 m³.",
        tip: "Divida litros por 1.000."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Totalização",
        stem: `Com base no gráfico de entrevistas em setores de PCTs: ${SVG_BAR_S25} o total de entrevistas realizadas pelas quatro equipes é`,
        options: [
          "116.",
          "122.",
          "126.",
          "130.",
          "136."
        ],
        answer: 2,
        comment: "42 + 28 + 35 + 21 = 126 entrevistas.",
        tip: "(42 + 28) + (35 + 21) = 70 + 56 = 126."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "Os números de famílias em cinco comunidades são: 15, 23, 12, 30 e 20. A média aritmética e a mediana desses valores são, respectivamente,",
        options: [
          "20 e 20.",
          "20 e 23.",
          "19 e 20.",
          "21 e 20.",
          "20 e 15."
        ],
        answer: 0,
        comment: "Soma = 15 + 23 + 12 + 30 + 20 = 100 → Média = 100 / 5 = 20. Ordem crescente: 12, 15, [20], 23, 30 → Mediana = 20.",
        tip: "Ordene: 12, 15, 20, 23, 30 → mediana = 20; média = 100 / 5 = 20."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:250.000, a distância entre duas comunidades mede 5,2 cm. Na realidade, essa distância é",
        options: [
          "1,3 km.",
          "5,2 km.",
          "10,4 km.",
          "13 km.",
          "52 km."
        ],
        answer: 3,
        comment: "5,2 × 250.000 = 1.300.000 cm = 13.000 m = 13 km.",
        tip: "Na escala 1:250.000, 1 cm = 2,5 km → 5,2 × 2,5 = 13 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um bloco retangular tem 8 cm de comprimento, 4 cm de largura e 3 cm de altura. Seu volume, em cm³, é",
        options: [
          "15 cm³.",
          "32 cm³.",
          "96 cm³.",
          "136 cm³.",
          "192 cm³."
        ],
        answer: 2,
        comment: "8 × 4 × 3 = 96 cm³.",
        tip: "8 × 4 = 32; 32 × 3 = 96 cm³."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um posto pagou R$ 195,50 de transporte fluvial e R$ 144,50 de alimentação. Qual foi o total gasto?",
        options: [
          "R$ 330,00.",
          "R$ 335,00.",
          "R$ 340,00.",
          "R$ 345,00.",
          "R$ 350,00."
        ],
        answer: 2,
        comment: "195,50 + 144,50 = R$ 340,00.",
        tip: "0,50 + 0,50 = 1,00 → 195 + 144 + 1 = 340."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas de Interesse Operacional (AIOs) no DMC",
        stem: "De acordo com a página 41 da apostila, quando o setor censitário pertence total ou parcialmente a uma Área de Interesse Operacional (AIO) de Povos e Comunidades Tradicionais,",
        options: [
          "a AIO é carregada automaticamente no mapa do setor digital e aciona perguntas específicas automaticamente no DMC.",
          "o setor é cancelado e não passa por entrevista.",
          "a AIO sempre coincide exatamente com os limites de um único setor.",
          "o recenseador deve ignorar as perguntas específicas.",
          "o sigilo estatístico deixa de ser aplicado."
        ],
        answer: 0,
        comment: "Página 41.",
        tip: "AIO = independente da setorização + carrega no mapa digital + ativa perguntas específicas no DMC."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Guia-Intérprete e Articulação (FUNAI / SESAI)",
        stem: "Segundo a página 42, em Terras Indígenas, cerca de 67,1% da população fala português; quando necessário apoio linguístico ou cultural na abordagem, conta-se com",
        options: [
          "guia-intérprete, em articulação com órgãos como FUNAI e SESAI.",
          "tradutor juramentado de inglês.",
          "oficial de justiça da capital.",
          "prefeito do estado vizinho.",
          "agente bancário local."
        ],
        answer: 0,
        comment: "Página 42.",
        tip: "67,1% falam português | Apoio: guia-intérprete (FUNAI/SESAI)."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Consulta Prévia — Convenção 169 da OIT",
        stem: "A consulta prévia às lideranças de Povos e Comunidades Tradicionais antes do ingresso em campo (p. 41–42) tem respaldo na",
        options: [
          "Convenção nº 169 da Organização Internacional do Trabalho (OIT).",
          "Lei de Zoneamento Urbano.",
          "Tabela de Conversão de Hectares.",
          "Norma de Edificações.",
          "Portaria de Pesque-Pague."
        ],
        answer: 0,
        comment: "Páginas 41 e 42.",
        tip: "Consulta prévia = Convenção 169 da OIT."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs — Autodeclaração e Multiplicidade",
        stem: "De acordo com a página 40, a identificação de pertencimento a Povos e Comunidades Tradicionais",
        options: [
          "baseia-se na autodeclaração do informante, sem julgamentos ou correções pelo recenseador, admitindo-se inclusive multiplicidade de identidades.",
          "exige certidão de cartório.",
          "permite apenas uma única identidade.",
          "é escolhida pelo recenseador pela aparência.",
          "só vale com autorização judicial."
        ],
        answer: 0,
        comment: "Página 40.",
        tip: "PCTs = autodeclaração + multiplicidade aceita + zero julgamento."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Três Categorias de Áreas de PCTs",
        stem: "No quadro da página 40, as áreas de Povos e Comunidades Tradicionais dividem-se em três categorias:",
        options: [
          "territórios oficialmente reconhecidos pelo Estado brasileiro; agrupamentos identificados pelo IBGE; e Áreas de Interesse Operacional (AIOs) de PCTs.",
          "áreas urbanas de alta densidade; massas d'água; e linhas secas.",
          "estados; municípios; e distritos.",
          "unidades prisionais; quartéis; e hospitais.",
          "lavouras permanentes; temporárias; e hidroponia."
        ],
        answer: 0,
        comment: "Página 40.",
        tip: "3 categorias: oficiais do Estado + agrupamentos do IBGE + AIOs."
      },
      {
        num: 36,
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
        num: 37,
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
        num: 38,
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
        num: 41,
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
        num: 42,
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
        num: 43,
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
        num: 44,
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
        num: 45,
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
        num: 46,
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
        num: 47,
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
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Hierarquia no Posto Censitário",
        stem: "No Posto Censitário, a ordem hierárquica descendente é (p. 14–16):",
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
        num: 49,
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
        num: 50,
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
        num: 51,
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
        num: 52,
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
        num: 53,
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
        num: 54,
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
        num: 55,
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
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Rede Nacional do IBGE",
        stem: "Fundado em 1936, o IBGE possui rede nacional permanente composta por (p. 5)",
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
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Concepção e Impactos (FAO e Pronaf)",
        stem: "A concepção do 12º Censo Agropecuário segue recomendações da FAO e subsidia políticas voltadas à agricultura familiar, como o (p. 10)",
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
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Perímetro Inalterável",
        stem: "O Recenseador pode alterar o perímetro do setor censitário (p. 30)?",
        options: [
          "Não, em hipótese alguma; deve comunicar imediatamente a supervisão.",
          "Sim, sempre que achar necessário.",
          "Sim, aos domingos.",
          "Sim, se o vizinho pedir.",
          "Sim, em áreas rurais."
        ],
        answer: 0,
        comment: "Página 30.",
        tip: "Perímetro inalterável."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Agrupamento Indígena e Quilombola",
        stem: "Agrupamento Indígena e Agrupamento Quilombola exigem (p. 37)",
        options: [
          "15 ou mais indivíduos residentes.",
          "500 ou mais prédios.",
          "menos de 5 habitantes.",
          "mais de 1.000 km².",
          "apenas áreas urbanas."
        ],
        answer: 0,
        comment: "Página 37.",
        tip: "15+ indivíduos."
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
