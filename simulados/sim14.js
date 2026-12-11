/**
 * AProve — Simulado 14 Completo (22/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S14 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Cabeças de gado confinadas por lote">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Animais Confinados no Boitel por Lote</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">50</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">100</text>
        <rect x="86" y="68" width="52" height="100" rx="4" fill="#0F2D52"/><text x="112" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">85</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Próprio</text>
        <rect x="176" y="88" width="52" height="80" rx="4" fill="#1D5FD1"/><text x="202" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">65</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Terc. A</text>
        <rect x="266" y="108" width="52" height="60" rx="4" fill="#1D5FD1"/><text x="292" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">50</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Terc. B</text>
        <rect x="356" y="128" width="52" height="40" rx="4" fill="#1D5FD1"/><text x="382" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">35</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Terc. C</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 14,
    title: "Simulado 14",
    date: "22/12/2026",
    focus: "Estabelecimentos de Indústrias, Boitel e Geometria Plana (Áreas/Perímetros)",
    texts: {
      T1: {
        title: "Quando a indústria e o campo se encontram na mesma unidade",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "No Brasil moderno, a fronteira entre o setor agrícola e a atividade industrial aparece cada vez mais integrada. Existem usinas que mantêm lavouras próprias para abastecer suas fábricas, agroindústrias que criam animais em grande escala e unidades especializadas em engordar rebanhos pertencentes a diferentes produtores.",
          "Para que os levantamentos estatísticos retratem cada atividade sem duplicações, é essencial separar o que cabe a cada pesquisa. Quando uma indústria possui área de cultivo ou criação, a investigação agropecuária concentra-se exclusivamente na produção vegetal, animal, florestal ou aquícola, deixando os dados fabris para levantamentos industriais específicos.",
          "O mesmo cuidado vale para os espaços de confinamento que recebem gado de terceiros para engorda. Contar o mesmo animal tanto no curral de engorda quanto na fazenda do verdadeiro proprietário distorceria o tamanho real do rebanho do país.",
          "Por isso, regras claras de atribuição garantem que cada cabeça de gado e cada hectare cultivado sejam registrados uma única vez e no lugar certo."
        ]
      },
      T2: {
        title: "Medir contornos e superfícies para planejar o espaço",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Cercar um pasto, calcular a área de um viveiro ou estimar a quantidade de insumos para um canteiro são tarefas que exigem distinguir duas noções geométricas básicas: o contorno e a superfície.",
          "O perímetro corresponde à soma de todos os lados que cercam uma figura plana, sendo medido em unidades lineares como o metro. Já a área mede o espaço interno ocupado pela superfície, sendo expressa em unidades quadradas como o metro quadrado ou o hectare.",
          "Confundir contorno com superfície leva a erros práticos imediatos — como comprar arame suficiente apenas para a medida da área ou adquirir sementes insuficientes para cobrir todo o terreno."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o terceiro parágrafo do Texto I, o cuidado ao registrar rebanhos de terceiros em espaços de confinamento visa a",
        options: [
          "evitar a dupla contagem do mesmo animal no curral de engorda e na fazenda do proprietário.",
          "excluir todos os rebanhos confinados das estatísticas oficiais.",
          "somar em dobro o rebanho nacional para ampliar investimentos.",
          "impedir que agroindústrias criem animais em grande escala.",
          "substituir as pesquisas industriais por levantamentos rurais."
        ],
        answer: 0,
        comment: "O terceiro parágrafo explica que contar o mesmo animal nos dois locais distorceria o tamanho real do rebanho do país.",
        tip: "Localize no 3º parágrafo o motivo da regra de atribuição dos animais de terceiros."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de explicar o tratamento dado aos espaços de confinamento que recebem gado de terceiros (parágrafo 3), o autor",
        options: [
          "conclui que regras claras garantem o registro único e correto de cada cabeça de gado e de cada hectare cultivado.",
          "afirma que usinas não mantêm lavouras próprias.",
          "critica a modernização das agroindústrias brasileiras.",
          "descreve o transporte ferroviário de grãos.",
          "nega a necessidade de separar pesquisas industriais e agropecuárias."
        ],
        answer: 0,
        comment: "O quarto parágrafo sintetiza a função das regras claras de atribuição.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, a expressão \"O mesmo cuidado\" retoma",
        options: [
          "a separação rigorosa entre o que cabe a cada pesquisa para evitar duplicações, mencionada no segundo parágrafo.",
          "a abertura de novas usinas industriais.",
          "a compra de terras por diferentes proprietários.",
          "a distorção no tamanho real do rebanho.",
          "a substituição de lavouras por fábricas."
        ],
        answer: 0,
        comment: "'O mesmo cuidado' retoma a preocupação de evitar duplicações apresentada no parágrafo anterior.",
        tip: "'O mesmo cuidado' remete à precaução metodológica explicada antes."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, em \"Para que os levantamentos estatísticos retratem cada atividade sem duplicações\", a locução \"Para que\" introduz ideia de",
        options: [
          "finalidade.",
          "concessão.",
          "tempo passado.",
          "oposição.",
          "comparação."
        ],
        answer: 0,
        comment: "'Para que' é locução conjuntiva subordinativa final, indicando o objetivo da separação metodológica.",
        tip: "'Para que' = a fim de que (finalidade)."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, a palavra \"fabris\" (em \"deixando os dados fabris para levantamentos industriais específicos\") tem sentido equivalente a",
        options: [
          "relativos às fábricas / industriais.",
          "agrícolas.",
          "florestais.",
          "aquáticos.",
          "recreativos."
        ],
        answer: 0,
        comment: "'Fabris' é adjetivo relativo a fábrica, produção industrial.",
        tip: "Fabril = referente a fábrica."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "A investigação agropecuária limita-se à produção vegetal, animal, florestal ou aquícola.",
          "Os técnicos foram à pé até o curral de engorda.",
          "Não houve dúvida quanto à nenhuma cabeça de gado.",
          "O relatório foi entregue à ele no escritório.",
          "O levantamento começa à partir de segunda-feira."
        ],
        answer: 0,
        comment: "'Limita-se à produção' une preposição 'a' + artigo feminino 'a' ('a produção'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'limita-se ao cultivo' → no feminino, 'limita-se à produção'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "As usinas com lavouras próprias, abastecem suas fábricas.",
          "No Brasil moderno, a fronteira entre o setor agrícola e a atividade industrial aparece integrada.",
          "Os espaços de confinamento, recebem gado de diferentes produtores.",
          "As regras claras de atribuição, evitam a dupla contagem.",
          "O tamanho real do rebanho, depende de registros precisos."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar/tempo deslocado ('No Brasil moderno'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não use vírgula única separando sujeito e verbo."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem usinas que mantêm lavouras próprias para abastecer suas fábricas.",
          "Fazem muitos anos que aquele confinamento funciona no município.",
          "Houveram dúvidas sobre a contagem do gado de terceiros.",
          "Falta regras claras naquela anotação improvisada.",
          "Devem haver poucos animais próprios naquele curral."
        ],
        answer: 0,
        comment: "'Existem usinas que mantêm' concorda com o sujeito plural 'usinas' ('mantêm' com circunflexo no plural). 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam regras'.",
        tip: "'Existir' e 'manter' concordam com o sujeito plural ('mantêm'); 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, o perímetro e a área diferenciam-se porque",
        options: [
          "o perímetro é a soma dos lados que cercam a figura (medido em unidades lineares), enquanto a área mede o espaço interno da superfície (expresso em unidades quadradas).",
          "o perímetro é medido em hectares e a área em metros lineares.",
          "ambos representam exatamente a mesma medida geométrica.",
          "o perímetro calcula o volume interno de reservatórios.",
          "a área soma apenas dois lados de um terreno."
        ],
        answer: 0,
        comment: "O segundo parágrafo traz a definição exata de perímetro (contorno, unidade linear) e área (superfície interna, unidade quadrada).",
        tip: "Perímetro = contorno (m); Área = superfície (m², ha)."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "distinguir perímetro de área é essencial para realizar medições corretas e evitar erros práticos no campo.",
          "arame para cerca deve ser comprado com base na área em hectares.",
          "unidades lineares e quadradas podem ser usadas de forma indistinta.",
          "canteiros e viveiros não precisam de medição.",
          "o contorno de um terreno é sempre igual à sua superfície."
        ],
        answer: 0,
        comment: "Os três parágrafos convergem para a importância de diferenciar contorno (perímetro) e superfície (área).",
        tip: "A síntese central une a distinção geométrica com a aplicação prática sem erros."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"Já a área mede o espaço interno ocupado pela superfície\", o vocábulo \"Já\" estabelece",
        options: [
          "contraste / distinção entre área e perímetro.",
          "tempo passado.",
          "causa exclusiva.",
          "condição.",
          "finalidade."
        ],
        answer: 0,
        comment: "'Já' atua como conector de contraste/oposição entre o conceito de perímetro e o de área.",
        tip: "'Já' no início da oração frequentemente contrapõe dois conceitos."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "perímetro — geométricas — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "área — dêem — saude"
        ],
        answer: 0,
        comment: "'Perímetro' e 'geométricas' são proparoxítonas; 'possível' é paroxítona em 'l'. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('perímetro', 'geométricas') são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A medição começou _______ quinze minutos e o texto trata _______ da diferença entre área e perímetro.\"",
        options: [
          "há — acerca",
          "a — há cerca",
          "há — à cerca",
          "a — acerca",
          "há cerca — a cerca"
        ],
        answer: 0,
        comment: "'Há quinze minutos' = tempo passado; 'acerca da diferença' = sobre a diferença.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A confusão entre contorno e superfície leva a erros práticos.",
          "Os produtores assistiram a palestra sobre medição de terras.",
          "Eles obedeceram todas as instruções do técnico.",
          "O agricultor preferiu estimar a área do que medir os lados.",
          "A equipe informou os moradores sobre o levantamento."
        ],
        answer: 0,
        comment: "'Leva a erros práticos' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No primeiro parágrafo do Texto II, em \"duas noções geométricas básicas\", os termos \"geométricas\" e \"básicas\" classificam-se como",
        options: [
          "adjetivos.",
          "advérbios.",
          "substantivos.",
          "preposições.",
          "conjunções."
        ],
        answer: 0,
        comment: "Ambos qualificam o substantivo 'noções', sendo adjetivos.",
        tip: "Palavras que caracterizam o substantivo ('noções geométricas básicas') são adjetivos."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Área e Perímetro de Retângulo",
        stem: "Um pasto retangular tem 120 m de comprimento e 75 m de largura. Qual é o perímetro desse pasto e qual é a sua área, respectivamente?",
        options: [
          "195 m e 9.000 m².",
          "390 m e 9.000 m².",
          "390 m e 4.500 m².",
          "195 m e 4.500 m².",
          "780 m e 9.000 m²."
        ],
        answer: 1,
        comment: "Perímetro = 2 × (120 + 75) = 2 × 195 = 390 m. Área = 120 × 75 = 9.000 m².",
        tip: "Perímetro = soma dos 4 lados (390 m); Área = base × altura (9.000 m²)."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Área de Trapézio",
        stem: "Um talhão de cultivo tem formato trapezoidal com base maior de 60 m, base menor de 40 m e altura de 35 m. Qual é a área desse talhão, em m²?",
        options: [
          "1.400 m².",
          "1.550 m².",
          "1.750 m².",
          "2.100 m².",
          "3.500 m²."
        ],
        answer: 2,
        comment: "Área = [(60 + 40) × 35] / 2 = (100 × 35) / 2 = 50 × 35 = 1.750 m².",
        tip: "(60 + 40) / 2 = 50; 50 × 35 = 1.750 m²."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Área de Triângulo",
        stem: "Um terreno triangular tem 50 m de base e 28 m de altura. A área desse terreno, em m², é",
        options: [
          "350 m².",
          "700 m².",
          "1.050 m².",
          "1.400 m².",
          "2.800 m²."
        ],
        answer: 1,
        comment: "Área = (50 × 28) / 2 = 50 × 14 = 700 m².",
        tip: "50 × 14 = 700 m²."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Perímetro e Cerca",
        stem: "Um terreno quadrado tem área de 625 m². Se o proprietário vai cercá-lo com 4 voltas de arame, quantos metros de arame serão necessários no mínimo?",
        options: [
          "100 m.",
          "200 m.",
          "300 m.",
          "400 m.",
          "500 m."
        ],
        answer: 3,
        comment: "Lado = √625 = 25 m. Perímetro = 4 × 25 = 100 m. Em 4 voltas: 4 × 100 = 400 m.",
        tip: "25 × 25 = 625 → perímetro = 100 m → 4 voltas = 400 m."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em um boitel com 250 cabeças de gado, 36% são animais próprios do estabelecimento e os demais pertencem a terceiros. Quantos animais pertencem a terceiros?",
        options: [
          "90.",
          "140.",
          "150.",
          "160.",
          "175."
        ],
        answer: 3,
        comment: "100% - 36% = 64%. 64% de 250 = 0,64 × 250 = 160 animais.",
        tip: "64% de 250 = 250% de 64 = 2,5 × 64 = 160."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De uma safra de 1.000 toneladas de cana, 3/5 foram processadas na própria usina e, do restante, 1/4 foi vendido para outro produtor. Quantas toneladas sobraram?",
        options: [
          "200 t.",
          "250 t.",
          "300 t.",
          "350 t.",
          "400 t."
        ],
        answer: 2,
        comment: "Usina: 3/5 de 1.000 = 600 t → restam 400 t. Venda: 1/4 de 400 = 100 t → sobram 400 - 100 = 300 t.",
        tip: "1.000 - 600 = 400 t restantes; sobram 3/4 de 400 = 300 t."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Para engordar 40 bovinos durante 15 dias, um confinamento consome 1.800 kg de ração. Mantendo o consumo por animal/dia, quantos quilogramas serão consumidos por esses mesmos 40 bovinos em 25 dias?",
        options: [
          "2.400 kg.",
          "2.700 kg.",
          "3.000 kg.",
          "3.200 kg.",
          "3.600 kg."
        ],
        answer: 2,
        comment: "1.800 / 15 = 120 kg/dia → 25 × 120 = 3.000 kg.",
        tip: "120 kg/dia × 25 dias = 3.000 kg."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O triplo de um número somado a 25 é igual a 100. Qual é esse número?",
        options: [
          "15.",
          "20.",
          "25.",
          "30.",
          "35."
        ],
        answer: 2,
        comment: "3x + 25 = 100 → 3x = 75 → x = 25.",
        tip: "100 - 25 = 75; 75 / 3 = 25."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma área de 3,4 km² equivale, em hectares (1 km² = 100 ha), a",
        options: [
          "34 ha.",
          "340 ha.",
          "3.400 ha.",
          "34.000 ha.",
          "0,34 ha."
        ],
        answer: 1,
        comment: "3,4 × 100 = 340 ha.",
        tip: "Multiplique km² por 100."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um reservatório cilíndrico ou retangular com capacidade de 22.000 litros equivale, em metros cúbicos (1 m³ = 1.000 L), a",
        options: [
          "2,2 m³.",
          "22 m³.",
          "220 m³.",
          "2.200 m³.",
          "0,22 m³."
        ],
        answer: 1,
        comment: "22.000 / 1.000 = 22 m³.",
        tip: "Divida litros por 1.000."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Operações",
        stem: `Com base no gráfico de animais confinados no boitel: ${SVG_BAR_S14} quantos animais pertencem a terceiros (Terc. A + Terc. B + Terc. C) ao todo?`,
        options: [
          "130.",
          "140.",
          "150.",
          "165.",
          "235."
        ],
        answer: 2,
        comment: "Terc. A (65) + Terc. B (50) + Terc. C (35) = 150 animais de terceiros.",
        tip: "65 + 35 = 100; 100 + 50 = 150."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "As áreas em hectares de cinco lotes industriais agrícolas são: 40, 25, 60, 35 e 40. A média aritmética e a mediana dessas áreas são, respectivamente,",
        options: [
          "40 e 40.",
          "40 e 35.",
          "38 e 40.",
          "42 e 40.",
          "40 e 60."
        ],
        answer: 0,
        comment: "Soma = 40 + 25 + 60 + 35 + 40 = 200 → Média = 200 / 5 = 40. Ordem crescente: 25, 35, [40], 40, 60 → Mediana = 40.",
        tip: "Ordene: 25, 35, 40, 40, 60 → mediana = 40; média = 200 / 5 = 40."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:50.000, o comprimento de uma fazenda mede 15 cm. Na realidade, esse comprimento é de",
        options: [
          "3 km.",
          "7,5 km.",
          "15 km.",
          "30 km.",
          "75 km."
        ],
        answer: 1,
        comment: "15 × 50.000 = 750.000 cm = 7.500 m = 7,5 km.",
        tip: "Na escala 1:50.000, 1 cm = 0,5 km → metade de 15 = 7,5 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um bloco retangular tem 7 cm de comprimento, 4 cm de largura e 3 cm de altura. Seu volume, em cm³, é",
        options: [
          "14 cm³.",
          "28 cm³.",
          "84 cm³.",
          "122 cm³.",
          "168 cm³."
        ],
        answer: 2,
        comment: "7 × 4 × 3 = 84 cm³.",
        tip: "7 × 4 = 28; 28 × 3 = 84 cm³."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um confinamento com 135 bovinos, a razão entre animais próprios e de terceiros é de 4 para 5. Quantos são os animais próprios?",
        options: [
          "45.",
          "60.",
          "75.",
          "80.",
          "90."
        ],
        answer: 1,
        comment: "Total de partes = 4 + 5 = 9. Cada parte = 135 / 9 = 15. Próprios = 4 × 15 = 60.",
        tip: "135 / 9 = 15 por parte → 4 × 15 = 60."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimentos Pertencentes a Indústrias",
        stem: "De acordo com a página 59 da apostila, quando um estabelecimento agropecuário pertence a uma indústria cuja atividade principal é a própria indústria,",
        options: [
          "o Censo Agropecuário investiga somente a parte diretamente ligada à atividade agropecuária, florestal e aquícola (a atividade industrial cabe a outras pesquisas do IBGE).",
          "o Censo Agropecuário registra toda a produção fabril e as vendas da indústria.",
          "o estabelecimento é totalmente excluído da coleta.",
          "apenas os salários dos operários da fábrica são coletados.",
          "a parte agrícola é ignorada."
        ],
        answer: 0,
        comment: "Página 59.",
        tip: "Indústria: Censo Agro investiga só a parte agropecuária/florestal/aquícola."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Confinamento de Gado (Boitel) — Regra Geral",
        stem: "Segundo a página 59, uma unidade especializada em confinamento de gado (boitel) é considerada estabelecimento agropecuário",
        options: [
          "somente se possuir animais próprios ou desenvolver outra atividade agropecuária.",
          "sempre, mesmo sem animais próprios e sem outra atividade agropecuária.",
          "nunca, pois confinamento não entra no Censo Agropecuário.",
          "apenas se estiver dentro da área urbana.",
          "somente se tiver mais de 1.000 cabeças."
        ],
        answer: 0,
        comment: "Página 59.",
        tip: "Boitel só é estabelecimento se tiver animais próprios ou outra atividade agro."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel — Destino dos Animais de Terceiros",
        stem: "No confinamento de gado (boitel), onde são computados os animais pertencentes a terceiros ali confinados na data de referência (p. 59)?",
        options: [
          "Nos estabelecimentos de seus respectivos proprietários.",
          "No próprio boitel, somados ao rebanho próprio.",
          "Em nenhum estabelecimento.",
          "Na prefeitura do município.",
          "Em dobro nos dois lugares."
        ],
        answer: 0,
        comment: "Página 59.",
        tip: "Animais de terceiros no boitel = computados nos respectivos proprietários."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "De acordo com a página 60, propriedade rural e estabelecimento agropecuário",
        options: [
          "não são sinônimos: uma propriedade pode conter mais de um estabelecimento (quando diferentes produtores exploram partes distintas com produção própria) e mais de uma propriedade pode formar um único estabelecimento.",
          "são sempre a mesma coisa.",
          "nunca coincidem.",
          "exigem escritura registrada em 2026.",
          "só existem em áreas rurais."
        ],
        answer: 0,
        comment: "Página 60.",
        tip: "Propriedade ≠ Estabelecimento."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede vs. Maior Parte das Terras",
        stem: "Um estabelecimento contínuo abrange terras em dois municípios. Se houver Sede na área do estabelecimento, ele é recenseado no município da Sede; se NÃO houver Sede, é recenseado (p. 61)",
        options: [
          "no município onde está localizada a maior parte de suas terras.",
          "no município de maior população.",
          "em ambos os municípios.",
          "em nenhum município.",
          "na capital do estado."
        ],
        answer: 0,
        comment: "Página 61.",
        tip: "Com Sede → Sede | Sem Sede → Maior parte das terras."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — Elementos que Cortam as Terras",
        stem: "Rios, estradas ou ferrovias que cortam as terras de um estabelecimento agropecuário (p. 62)",
        options: [
          "não caracterizam descontinuidade da área.",
          "dividem o estabelecimento em duas unidades diferentes.",
          "impedem o recenseamento.",
          "transformam o produtor em produtor sem área.",
          "exigem dois questionários."
        ],
        answer: 0,
        comment: "Página 62.",
        tip: "Rio, estrada e ferrovia NÃO dividem área contínua."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — 4 Condições",
        stem: "Para que duas áreas não contínuas exploradas pelo mesmo produtor sejam consideradas um único estabelecimento (p. 61–63), devem estar no mesmo município, utilizar os mesmos recursos técnicos, utilizar os mesmos recursos humanos e",
        options: [
          "estar subordinadas a uma única administração.",
          "ter a mesma área em hectares.",
          "estar separadas por menos de 50 metros.",
          "cultivar apenas soja.",
          "ter o mesmo número de empregados em cada gleba."
        ],
        answer: 0,
        comment: "Página 61.",
        tip: "4 condições: Mesmo Município + Rec. Técnicos + Rec. Humanos + Administração Única."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Em caso de partilha com consenso = 1 estabelecimento; quando cada herdeiro ocupa e explora separadamente sua parte = estabelecimentos diferentes; e em caso de litígio (p. 65),",
        options: [
          "recenseia-se considerando como produtor quem era responsável economicamente pela exploração na data de referência (31/12/2026).",
          "o juiz responde como produtor.",
          "a área não é recenseada.",
          "o prefeito responde.",
          "preenchem-se dois questionários iguais."
        ],
        answer: 0,
        comment: "Página 65.",
        tip: "Litígio = responsável econômico em 31/12/2026."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "Estabelecimentos com pés novos ou perda climática em 2026 (p. 65–66)",
        options: [
          "são recenseados normalmente, anotando-se o motivo no campo Observações do DMC.",
          "são excluídos da lista prévia.",
          "são classificados como lazer.",
          "não respondem ao questionário.",
          "são transferidos para outro município."
        ],
        answer: 0,
        comment: "Página 66.",
        tip: "Pés novos ou perda climática = recenseia + Observações no DMC."
      },
      {
        num: 40,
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
        num: 41,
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
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Subsistência vs. Lazer e Excluídos",
        stem: "São excluídos da coleta do 12º Censo Agropecuário (p. 53–54):",
        options: [
          "animais domésticos de estimação, atividades exclusivas de lazer/passatempo, laboratório/vacinas, estações experimentais, hortos, hotéis-fazenda, conventos, hospitais, escolas profissionalizantes e prisões.",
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
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Um produtor que atuou em 2026 em terras arrendadas e saiu antes de 31/12/2026 (p. 57–58) deve",
        options: [
          "ser recenseado como produtor sem área referente à sua produção no período de referência.",
          "ser excluído do censo.",
          "ser registrado como hotel-fazenda.",
          "ser classificado como massa d'água.",
          "não responder ao questionário."
        ],
        answer: 0,
        comment: "Páginas 57 e 58.",
        tip: "Produziu em 2026 e saiu antes de 31/12/2026 = produtor sem área."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Pesque-Pague",
        stem: "O pesque-pague é recenseável quando (p. 56)",
        options: [
          "há criação e engorda de peixes no local.",
          "há apenas compra de peixes já criados.",
          "funciona apenas como restaurante.",
          "não tem nenhum peixe.",
          "está dentro de um hospital."
        ],
        answer: 0,
        comment: "Página 56.",
        tip: "Pesque-pague com criação e engorda = sim."
      },
      {
        num: 45,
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
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — MME e DMC",
        stem: "O MME fica fixado no posto para localizar o setor no município, enquanto o DMC contém (p. 20–21)",
        options: [
          "a lista prévia de endereços e o questionário eletrônico.",
          "apenas o mapa mundi.",
          "o orçamento da união.",
          "a lista de eleitores.",
          "o contrato de aluguel do posto."
        ],
        answer: 0,
        comment: "Páginas 20 e 21.",
        tip: "DMC = lista prévia + questionário eletrônico."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor",
        stem: "O Descritivo do Setor Censitário é dividido em quantas partes principais (p. 28)?",
        options: [
          "5 partes.",
          "2 partes.",
          "3 partes.",
          "4 partes.",
          "7 partes."
        ],
        answer: 0,
        comment: "5 partes: Ponto Inicial/Final, Limites, Setores a excluir, Estruturas não setorizadas e Acessibilidade/Observações (p. 28).",
        tip: "Descritivo = 5 partes."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Perímetro Inalterável",
        stem: "O Recenseador pode alterar os limites ou o perímetro do setor censitário (p. 30)?",
        options: [
          "Não, em hipótese alguma; deve comunicar imediatamente a supervisão.",
          "Sim, sempre que achar necessário.",
          "Sim, em dias de chuva.",
          "Sim, se o vizinho concordar.",
          "Sim, aos domingos."
        ],
        answer: 0,
        comment: "Página 30.",
        tip: "Perímetro inalterável."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa",
        stem: "De acordo com as páginas 32 e 33, existem no Brasil 27 UFs, 5.569 municípios, 10.744 distritos e cerca de",
        options: [
          "645 subdistritos.",
          "566 subdistritos.",
          "27 subdistritos.",
          "1.500 subdistritos.",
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
        stem: "No geocódigo do setor censitário (p. 34), a sequência dos códigos é:",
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
        topic: "Situação e Tipos Especiais",
        stem: "No aglomerado rural (p. 36), os domicílios distam entre si <= 50 m e ficam separados das cidades e vilas por",
        options: [
          "mais de 1 km.",
          "menos de 100 metros.",
          "menos de 500 metros.",
          "exatamente 50 metros.",
          "zero metro."
        ],
        answer: 0,
        comment: "Página 36.",
        tip: "Aglomerado rural: <= 50 m e > 1 km."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Agrovila e Indígena/Quilombola",
        stem: "Agrupamento Indígena e Quilombola exigem __________ indivíduos; Agrovila exige mais de __________ domicílios em Projetos de Assentamento (p. 37–38).",
        options: [
          "15 ou mais — 50.",
          "50 ou mais — 15.",
          "100 ou mais — 10.",
          "5 ou mais — 500.",
          "20 ou mais — 20."
        ],
        answer: 0,
        comment: "Páginas 37 e 38.",
        tip: "15+ e > 50."
      },
      {
        num: 53,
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
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE — 7 Componentes",
        stem: "Os 7 componentes do endereço CNEFE (p. 43) são:",
        options: [
          "Logradouro, Localidade, CEP, Número e modificador, Complemento, Ponto de referência e Coordenadas geográficas.",
          "Nome, CPF, RG, Rua, Número, Bairro e Estado.",
          "Geocódigo, Setor, Distrito, Subdistrito, Município, UF e País.",
          "Latitude, Longitude, Altitude, Solo, Clima, Relevo e Água.",
          "Logradouro, Número, Telefone, E-mail, CEP, Bairro e Cidade."
        ],
        answer: 0,
        comment: "Página 43.",
        tip: "7 componentes do CNEFE."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Sigilo Estatístico no Endereço",
        stem: "No ponto de referência rural (p. 47), não se deve colocar nome ou apelido de moradores porque isso fere",
        options: [
          "o sigilo estatístico.",
          "a escala do mapa.",
          "o geocódigo.",
          "o horário de verão.",
          "a lei de trânsito."
        ],
        answer: 0,
        comment: "Página 47.",
        tip: "Sigilo estatístico proíbe nomes de pessoas no endereço."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas",
        stem: "Em áreas rurais, as coordenadas geográficas (p. 49–50) são capturadas",
        options: [
          "manualmente, preferencialmente na entrada da sede do estabelecimento.",
          "automaticamente em movimento na estrada.",
          "na sede da prefeitura.",
          "na capital do estado.",
          "sem conferência."
        ],
        answer: 0,
        comment: "Página 50.",
        tip: "Entrada da sede = captura manual rural."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Rede Nacional do IBGE",
        stem: "A rede permanente do IBGE (p. 5) possui 27 Superintendências Estaduais e",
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
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "CNQ e CEQ",
        stem: "O CNQ vincula-se à Sede (nível nacional) e o CEQ vincula-se às Superintendências Estaduais (nível estadual) para monitorar (p. 12–13)",
        options: [
          "a qualidade da operação censitária.",
          "o trânsito rodoviário.",
          "a arrecadação de impostos.",
          "o pagamento de aposentadorias.",
          "a emissão de passaportes."
        ],
        answer: 0,
        comment: "Páginas 12 e 13.",
        tip: "CNQ e CEQ = qualidade nacional e estadual."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Lavoura Temporária vs. Permanente",
        stem: "Milho, feijão, arroz e soja são exemplos de __________, enquanto café, laranja e uva são exemplos de __________ (p. 55–56).",
        options: [
          "lavoura temporária — lavoura permanente.",
          "lavoura permanente — lavoura temporária.",
          "hidroponia — aquicultura.",
          "boitel — extrativismo.",
          "lazer — subsistência."
        ],
        answer: 0,
        comment: "Páginas 55 e 56.",
        tip: "Temporária = replanta; Permanente = dura anos."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Missão do IBGE",
        stem: "A missão do IBGE (p. 4) é retratar o Brasil com informações necessárias ao conhecimento de sua realidade e",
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
