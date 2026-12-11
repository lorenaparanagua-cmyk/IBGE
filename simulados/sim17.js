/**
 * AProve — Simulado 17 Completo (25/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S17 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Áreas não contínuas analisadas por distrito">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Casos de Áreas Não Contínuas Analisados</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">15</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">30</text>
        <rect x="86" y="68" width="52" height="100" rx="4" fill="#1D5FD1"/><text x="112" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">25</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Mesmo Mun.</text>
        <rect x="176" y="108" width="52" height="60" rx="4" fill="#0F2D52"/><text x="202" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">15</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Outro Mun.</text>
        <rect x="266" y="88" width="52" height="80" rx="4" fill="#1D5FD1"/><text x="292" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">20</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Adm. Dist.</text>
        <rect x="356" y="128" width="52" height="40" rx="4" fill="#10B981"/><text x="382" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">10</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Rio/Estrada</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 17,
    title: "Simulado 17",
    date: "25/12/2026",
    focus: "Áreas Não Contínuas (4 Condições) e Rios/Estradas/Ferrovias + Regência Verbal",
    texts: {
      T1: {
        title: "Terrenos separados, administração única: quando as partes formam um todo",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Nem sempre um produtor rural concentra todas as suas terras em um único bloco cercado. Em muitos casos, ele cultiva uma gleba perto da estrada principal e cria gado em outra parcela situada alguns quilômetros adiante, dentro do mesmo município.",
          "Antes de decidir se essas parcelas separadas devem ser registradas juntas ou em separado, é preciso verificar dois pontos fundamentais. Primeiro, rios, estradas ou ferrovias que apenas atravessam uma propriedade não quebram sua continuidade territorial: a terra continua formando uma unidade contínua.",
          "Segundo, quando as parcelas são realmente separadas entre si, elas só constituem um único estabelecimento se atenderem simultaneamente a quatro condições: estarem situadas no mesmo município, utilizarem os mesmos recursos técnicos, contarem com os mesmos recursos humanos e estarem subordinadas a uma única administração.",
          "Se faltar qualquer uma dessas quatro condições — por exemplo, se uma parcela ficar em outro município ou tiver equipe e gerência próprias —, cada exploração deverá ser registrada como um estabelecimento independente."
        ]
      },
      T2: {
        title: "Os verbos e suas preposições na norma-padrão",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Na língua portuguesa, certos verbos exigem preposições específicas para ligar-se corretamente aos seus complementos. Dominar essas exigências evita desvios frequentes na escrita formal e em avaliações objetivas.",
          "Verbos como 'obedecer', 'visar' (no sentido de objetivar) e 'assistir' (no sentido de presenciar ou comparecer) pedem a preposição 'a'. Já o verbo 'preferir' rejeita expressões como 'do que' ou 'mais que', exigindo igualmente a preposição 'a' entre os termos comparados.",
          "Observar a regência adequada torna a frase mais precisa, elegante e fiel ao padrão culto da língua."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o segundo parágrafo do Texto I, rios, estradas ou ferrovias que atravessam uma propriedade rural",
        options: [
          "não quebram sua continuidade territorial, mantendo a terra como uma unidade contínua.",
          "dividem obrigatoriamente a propriedade em dois estabelecimentos diferentes.",
          "impedem o produtor de administrar ambas as margens.",
          "eliminam a necessidade de verificar as quatro condições nas parcelas separadas.",
          "obrigam a registrar cada lado da estrada em municípios distintos."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma expressamente que rios, estradas ou ferrovias que apenas atravessam uma propriedade não quebram sua continuidade territorial.",
        tip: "Localize no 2º parágrafo o efeito de rios, estradas e ferrovias que cortam a propriedade."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de enumerar as quatro condições simultâneas para que parcelas separadas formem um único estabelecimento (parágrafo 3), o autor",
        options: [
          "esclarece que, faltando qualquer uma dessas quatro condições, cada exploração deve ser registrada como estabelecimento independente.",
          "afirma que parcelas em municípios diferentes sempre formam um único estabelecimento.",
          "critica o uso de máquinas agrícolas em mais de uma gleba.",
          "descreve a construção de pontes sobre rios municipais.",
          "conclui que a administração única é dispensável."
        ],
        answer: 0,
        comment: "O quarto parágrafo apresenta a consequência lógica quando falta qualquer uma das quatro condições.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No quarto parágrafo do Texto I, em \"Se faltar qualquer uma dessas quatro condições\", a expressão \"dessas quatro condições\" retoma",
        options: [
          "mesmo município, mesmos recursos técnicos, mesmos recursos humanos e única administração, citadas no terceiro parágrafo.",
          "rios, estradas, ferrovias e cercas.",
          "glebas, pastagens, lavouras e estradas principais.",
          "equipes, gerências, municípios e estados.",
          "produtores, técnicos, supervisores e analistas."
        ],
        answer: 0,
        comment: "'Dessas quatro condições' retoma diretamente os quatro requisitos enumerados no terceiro parágrafo.",
        tip: "'Dessas quatro condições' aponta para a lista exata do parágrafo anterior."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No quarto parágrafo do Texto I, em \"Se faltar qualquer uma dessas quatro condições..., cada exploração deverá ser registrada\", o vocábulo \"Se\" introduz ideia de",
        options: [
          "condição.",
          "concessão.",
          "tempo passado.",
          "conclusão.",
          "comparação."
        ],
        answer: 0,
        comment: "'Se' é conjunção subordinativa condicional, estabelecendo a hipótese em que os estabelecimentos serão independentes.",
        tip: "'Se' = caso (condição)."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, o advérbio \"simultaneamente\" (em \"se atenderem simultaneamente a quatro condições\") tem sentido equivalente a",
        options: [
          "ao mesmo tempo / conjuntamente.",
          "isoladamente.",
          "raramente.",
          "sucessivamente.",
          "provisoriamente."
        ],
        answer: 0,
        comment: "'Simultaneamente' significa ao mesmo tempo, todas em conjunto.",
        tip: "Simultaneamente = todas juntas ao mesmo tempo."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal",
        textId: "T2",
        stem: "Assinale a alternativa em que a regência verbal está inteiramente de acordo com a norma-padrão.",
        options: [
          "Os recenseadores obedeceram às orientações previstas no manual.",
          "A equipe assistiu o treinamento presencial no auditório.",
          "O produtor preferiu vender a safra na feira do que armazenar no silo.",
          "O supervisor visou o aprimoramento da cobertura territorial.",
          "Os técnicos chegaram no posto censitário antes do horário."
        ],
        answer: 0,
        comment: "'Obedeceram às orientações' está correto (obedecer a + as = às). Nas demais: 'assistir ao treinamento', 'preferiu vender... a armazenar', 'visou ao aprimoramento', 'chegaram ao posto'.",
        tip: "Obedecer A + as = obedecer às."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal",
        textId: "T2",
        stem: "Assinale a alternativa que completa corretamente a frase, segundo a norma-padrão: \"Os moradores preferem receber orientações claras _______ responder sem entender o objetivo.\"",
        options: [
          "a",
          "do que",
          "mais que",
          "que",
          "perante"
        ],
        answer: 0,
        comment: "Quem prefere, prefere uma coisa A outra ('preferem receber... a responder...').",
        tip: "Preferir X A Y — nunca use 'do que' nem 'mais que'."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "As parcelas estão subordinadas à mesma administração.",
          "O agente foi à pé até a segunda gleba.",
          "Não houve exceção à nenhuma das quatro condições.",
          "O mapa foi entregue à ele no posto.",
          "A coleta começa à partir das oito horas."
        ],
        answer: 0,
        comment: "'Subordinadas à mesma administração' reúne preposição 'a' + artigo feminino 'a' ('a mesma administração'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'subordinadas ao mesmo comando' → no feminino, 'à mesma administração'."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T2",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "Os verbos da língua portuguesa, exigem preposições específicas.",
          "Na língua portuguesa, certos verbos exigem preposições específicas.",
          "A regência adequada, torna a frase mais precisa e elegante.",
          "O verbo preferir, rejeita expressões como 'do que'.",
          "As avaliações objetivas, cobram o domínio da norma-padrão."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar deslocado ('Na língua portuguesa'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem casos em que o produtor cultiva glebas separadas.",
          "Fazem muitos anos que aquela estrada corta a fazenda.",
          "Houveram dúvidas sobre as quatro condições do manual.",
          "Falta informações sobre os recursos humanos utilizados.",
          "Devem haver poucas parcelas em outro município."
        ],
        answer: 0,
        comment: "'Existem casos' concorda com o sujeito plural 'casos'. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "Segundo o Texto II, o verbo 'visar' exige a preposição 'a' quando empregado no sentido de",
        options: [
          "objetivar / ter por objetivo.",
          "olhar para um alvo físico.",
          "assinar um cheque bancário.",
          "substituir uma preposição.",
          "comparar dois termos."
        ],
        answer: 0,
        comment: "O segundo parágrafo indica expressamente: \"'visar' (no sentido de objetivar)\".",
        tip: "Visar (= objetivar) pede preposição 'a' ('visar ao sucesso')."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "específicas — exigências — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "língua — dêem — saude"
        ],
        answer: 0,
        comment: "'Específicas' (proparoxítona), 'exigências' (paroxítona em ditongo) e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas e paroxítonas em ditongo crescente são acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A aula começou _______ dez minutos e trata _______ regência verbal.\"",
        options: [
          "há — acerca da",
          "a — há cerca da",
          "há — à cerca da",
          "a — acerca da",
          "há cerca — a cerca da"
        ],
        answer: 0,
        comment: "'Há dez minutos' = tempo passado; 'acerca da regência' = sobre a regência.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"Já o verbo 'preferir' rejeita expressões como 'do que'\", o vocábulo \"Já\" estabelece",
        options: [
          "contraste / acréscimo distintivo em relação aos verbos citados anteriormente.",
          "tempo passado.",
          "causa exclusiva.",
          "conclusão final.",
          "condição negativa."
        ],
        answer: 0,
        comment: "'Já' introduz um novo caso de regência em contraste/distinção com o grupo anterior.",
        tip: "'Já' no início da oração marca distinção entre grupos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No último parágrafo do Texto II, em \"torna a frase mais precisa, elegante e fiel\", os termos \"precisa\", \"elegante\" e \"fiel\" classificam-se como",
        options: [
          "adjetivos.",
          "advérbios.",
          "substantivos.",
          "preposições.",
          "conjunções."
        ],
        answer: 0,
        comment: "Os três termos caracterizam 'frase', funcionando como adjetivos.",
        tip: "Palavras que caracterizam substantivos são adjetivos."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Um produtor possui duas glebas no mesmo município: a Gleba 1 tem 180 hectares e a Gleba 2 tem área 25% maior que a da Gleba 1. Qual é a área total das duas glebas juntas?",
        options: [
          "225 ha.",
          "360 ha.",
          "385 ha.",
          "405 ha.",
          "450 ha."
        ],
        answer: 3,
        comment: "Gleba 2 = 180 × 1,25 = 225 ha. Soma = 180 + 225 = 405 hectares.",
        tip: "25% de 180 = 45 → Gleba 2 = 225 ha → Total = 180 + 225 = 405 ha."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De uma propriedade de 640 hectares, 3/8 correspondem à área de pasto e, do restante, 2/5 correspondem à lavoura. Quantos hectares sobram para reserva e benfeitorias?",
        options: [
          "160 ha.",
          "200 ha.",
          "240 ha.",
          "280 ha.",
          "320 ha."
        ],
        answer: 2,
        comment: "Pasto: 3/8 de 640 = 240 ha → restam 400 ha. Lavoura: 2/5 de 400 = 160 ha → sobram 400 - 160 = 240 ha.",
        tip: "640 - 240 = 400 ha restantes; sobram 3/5 de 400 = 240 ha."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Para visitar 18 glebas espalhadas no distrito, um agente percorre 108 km. Mantendo a mesma média de deslocamento por gleba, quantos quilômetros percorrerá para visitar 25 glebas?",
        options: [
          "135 km.",
          "140 km.",
          "145 km.",
          "150 km.",
          "162 km."
        ],
        answer: 3,
        comment: "108 / 18 = 6 km por gleba → 25 × 6 = 150 km.",
        tip: "6 km por gleba × 25 = 150 km."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "A soma das áreas de duas parcelas é 145 hectares, e a maior tem 35 hectares a mais que a menor. Qual é a área da parcela maior?",
        options: [
          "55 ha.",
          "72,5 ha.",
          "80 ha.",
          "90 ha.",
          "110 ha."
        ],
        answer: 3,
        comment: "Maior = (145 + 35) / 2 = 180 / 2 = 90 hectares.",
        tip: "Maior = (Soma + Diferença) / 2 = 180 / 2 = 90 ha."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Duas parcelas no mesmo município medem 1,8 km² e 140 hectares. A área total das duas juntas, em hectares (1 km² = 100 ha), é",
        options: [
          "158 ha.",
          "320 ha.",
          "1.940 ha.",
          "3.200 ha.",
          "18.140 ha."
        ],
        answer: 1,
        comment: "1,8 km² = 180 ha. Soma = 180 + 140 = 320 hectares.",
        tip: "Converta 1,8 km² para 180 ha e some com 140 ha = 320 ha."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um terreno retangular cortado por uma estrada tem 150 m de comprimento total e 60 m de largura. Sua área total, em hectares (1 ha = 10.000 m²), é",
        options: [
          "0,09 ha.",
          "0,9 ha.",
          "9 ha.",
          "90 ha.",
          "900 ha."
        ],
        answer: 1,
        comment: "150 × 60 = 9.000 m² → 9.000 / 10.000 = 0,9 hectare.",
        tip: "9.000 m² / 10.000 = 0,9 ha."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um reservatório tem 8,5 m³ de capacidade. Em litros (1 m³ = 1.000 L), essa capacidade é",
        options: [
          "85 litros.",
          "850 litros.",
          "8.500 litros.",
          "85.000 litros.",
          "0,85 litro."
        ],
        answer: 2,
        comment: "8,5 × 1.000 = 8.500 litros.",
        tip: "Multiplique m³ por 1.000."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um produtor gastou R$ 640,00 com adubo e R$ 385,50 com sementes. Quanto gastou ao todo?",
        options: [
          "R$ 925,50.",
          "R$ 1.015,50.",
          "R$ 1.025,50.",
          "R$ 1.035,50.",
          "R$ 1.125,50."
        ],
        answer: 2,
        comment: "640,00 + 385,50 = R$ 1.025,50.",
        tip: "640 + 385 = 1.025 → R$ 1.025,50."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Gráficos e Totalização",
        stem: `Com base no gráfico de casos de áreas não contínuas analisados: ${SVG_BAR_S17} qual foi o total de casos analisados?`,
        options: [
          "60.",
          "65.",
          "70.",
          "75.",
          "80."
        ],
        answer: 2,
        comment: "25 + 15 + 20 + 10 = 70 casos.",
        tip: "(25 + 15) + (20 + 10) = 40 + 30 = 70."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "As áreas em hectares de cinco glebas são: 18, 32, 24, 40 e 26. A média aritmética e a mediana dessas áreas são, respectivamente,",
        options: [
          "28 e 26.",
          "28 e 24.",
          "26 e 28.",
          "29 e 26.",
          "28 e 32."
        ],
        answer: 0,
        comment: "Soma = 18 + 32 + 24 + 40 + 26 = 140 → Média = 140 / 5 = 28. Ordem crescente: 18, 24, [26], 32, 40 → Mediana = 26.",
        tip: "Ordene: 18, 24, 26, 32, 40 → mediana = 26; média = 140 / 5 = 28."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:250.000, a distância entre duas glebas do mesmo produtor mede 2,4 cm. Na realidade, essa distância é",
        options: [
          "0,6 km.",
          "2,4 km.",
          "4,8 km.",
          "6,0 km.",
          "12 km."
        ],
        answer: 3,
        comment: "2,4 × 250.000 = 600.000 cm = 6.000 m = 6,0 km.",
        tip: "Na escala 1:250.000, 1 cm = 2,5 km → 2,4 × 2,5 = 6 km."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um bloco retangular tem 9 cm de comprimento, 4 cm de largura e 2 cm de altura. Seu volume, em cm³, é",
        options: [
          "15 cm³.",
          "36 cm³.",
          "72 cm³.",
          "124 cm³.",
          "144 cm³."
        ],
        answer: 2,
        comment: "9 × 4 × 2 = 72 cm³.",
        tip: "9 × 4 = 36; 36 × 2 = 72 cm³."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um setor com 88 propriedades, a razão entre propriedades contínuas e não contínuas é de 9 para 2. Quantas são contínuas?",
        options: [
          "16.",
          "44.",
          "64.",
          "72.",
          "80."
        ],
        answer: 3,
        comment: "Total de partes = 9 + 2 = 11. Cada parte = 88 / 11 = 8. Contínuas = 9 × 8 = 72.",
        tip: "88 / 11 = 8 por parte → 9 × 8 = 72."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "MMC",
        stem: "Dois veículos de apoio saem do posto para visitas rurais: um a cada 5 dias e outro a cada 8 dias. Se saíram juntos hoje, daqui a quantos dias sairão juntos novamente?",
        options: [
          "13 dias.",
          "20 dias.",
          "30 dias.",
          "40 dias.",
          "80 dias."
        ],
        answer: 3,
        comment: "MMC(5, 8) = 40 dias.",
        tip: "5 e 8 são primos entre si → MMC = 5 × 8 = 40 dias."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Sistema do 1º Grau",
        stem: "A soma de dois números é 92, e a diferença entre eles é 26. Qual é o menor número?",
        options: [
          "31.",
          "33.",
          "35.",
          "59.",
          "66."
        ],
        answer: 1,
        comment: "(92 - 26) / 2 = 66 / 2 = 33.",
        tip: "Menor = (Soma - Diferença) / 2 = 66 / 2 = 33."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Elementos que Cortam as Terras",
        stem: "De acordo com a página 62 da apostila, rios, estradas ou ferrovias que cortam as terras de um estabelecimento agropecuário",
        options: [
          "não caracterizam a descontinuidade de sua área.",
          "dividem obrigatoriamente a propriedade em dois estabelecimentos distintos.",
          "impedem a realização do questionário.",
          "transformam o produtor em produtor sem área.",
          "exigem dois questionários idênticos."
        ],
        answer: 0,
        comment: "Página 62.",
        tip: "Rio, estrada ou ferrovia cortando a terra NÃO gera descontinuidade."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — As 4 Condições Simultâneas",
        stem: "Para que duas ou mais áreas não contínuas exploradas pelo mesmo produtor sejam consideradas um único estabelecimento (p. 61–63), devem atender simultaneamente a quatro condições:",
        options: [
          "estarem situadas no mesmo município; utilizarem os mesmos recursos técnicos; utilizarem os mesmos recursos humanos; e estarem subordinadas a uma única administração.",
          "terem a mesma área em hectares; o mesmo tipo de solo; a mesma lavoura; e a mesma escritura.",
          "ficarem em municípios vizinhos; terem equipes distintas; e gerentes separados.",
          "estarem separadas por menos de 50 metros; terem cerca elétrica; poço; e silo.",
          "estarem em área urbana; terem CNPJ; 50 empregados; e sede própria."
        ],
        answer: 0,
        comment: "Página 61.",
        tip: "4 condições: Mesmo Município + Rec. Técnicos + Rec. Humanos + Administração Única."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas em Municípios Diferentes",
        stem: "Um produtor explora duas glebas não contínuas com os mesmos tratores, mesmos empregados e administração única, mas uma gleba fica no Município A e a outra no Município B (p. 62). Nesse caso,",
        options: [
          "cada gleba constitui um estabelecimento agropecuário diferente, devendo o Recenseador evitar duplicar informações e contatar o supervisor.",
          "as duas formam um único estabelecimento no Município A.",
          "nenhuma das duas é recenseada.",
          "a gleba do Município B é tratada como lazer.",
          "a produção é somada em dobro nos dois municípios."
        ],
        answer: 0,
        comment: "Situação 1 da página 62: áreas não contínuas em municípios diferentes são estabelecimentos diferentes + contato com supervisor.",
        tip: "Municípios diferentes em área não contínua = estabelecimentos diferentes + avisa supervisor."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas com Administrações ou Recursos Distintos",
        stem: "Duas parcelas não contínuas ficam no mesmo município e pertencem ao mesmo dono, mas cada uma possui equipe de trabalhadores própria e administração independente (p. 63). Elas devem ser recenseadas como",
        options: [
          "dois estabelecimentos agropecuários diferentes.",
          "um único estabelecimento.",
          "unidades não recenseáveis.",
          "produtores sem área.",
          "agrovilas."
        ],
        answer: 0,
        comment: "Página 63.",
        tip: "Faltou qualquer uma das 4 condições = estabelecimentos diferentes."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede vs. Maior Parte das Terras",
        stem: "Quando um estabelecimento contínuo abrange terras em dois municípios, prevalece o município da __________, e na ausência desta, o município onde está a __________ (p. 61).",
        options: [
          "Sede — maior parte das terras.",
          "maior parte das terras — Sede.",
          "capital — prefeitura.",
          "menor área — rodovia.",
          "escola — igreja."
        ],
        answer: 0,
        comment: "Página 61.",
        tip: "1º = Sede | 2º (sem Sede) = Maior parte das terras."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "De acordo com a página 60, quando dentro de uma mesma propriedade rural dois produtores distintos exploram partes separadas, cada qual com produção e gestão próprias,",
        options: [
          "cada exploração constitui um estabelecimento agropecuário diferente.",
          "existe apenas um estabelecimento.",
          "nenhum dos dois é recenseado.",
          "ambos são produtores sem área.",
          "a propriedade é excluída."
        ],
        answer: 0,
        comment: "Página 60.",
        tip: "Produtores distintos com produções próprias na mesma propriedade = estabelecimentos separados."
      },
      {
        num: 37,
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
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "Estabelecimentos com pés novos ou perda climática em 2026 (p. 65–66) devem",
        options: [
          "ser recenseados normalmente, anotando-se o motivo no campo Observações do DMC.",
          "ser excluídos do cadastro.",
          "ser registrados como lazer.",
          "ter produção inventada.",
          "ser ignorados."
        ],
        answer: 0,
        comment: "Página 66.",
        tip: "Sem produção por pés novos ou clima = recenseia + Observações no DMC."
      },
      {
        num: 39,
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
        num: 40,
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
        num: 41,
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
        num: 42,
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
        num: 43,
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
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Hierarquia no Posto Censitário",
        stem: "No Posto Censitário, a ordem hierárquica ascendente é (p. 14–16):",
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
        num: 45,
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
        num: 46,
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
        num: 47,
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
        num: 48,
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
        num: 49,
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
        num: 50,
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
        num: 51,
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
        num: 52,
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
        num: 53,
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
        num: 54,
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
        num: 55,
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
        num: 56,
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
        num: 57,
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
        num: 58,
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
        num: 59,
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
