/**
 * AProve — Simulado 07 Completo (15/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S7 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Domicílios recenseados por aglomerado rural">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Domicílios por Aglomerado Rural no Setor</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">50</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">100</text>
        <rect x="86" y="72" width="52" height="96" rx="4" fill="#1D5FD1"/><text x="112" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">80</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Agl. 01</text>
        <rect x="176" y="108" width="52" height="60" rx="4" fill="#0F2D52"/><text x="202" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">50</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Agl. 02</text>
        <rect x="266" y="60" width="52" height="108" rx="4" fill="#1D5FD1"/><text x="292" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">90</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Agl. 03</text>
        <rect x="356" y="120" width="52" height="48" rx="4" fill="#1D5FD1"/><text x="382" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">40</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Agl. 04</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 7,
    title: "Simulado 07",
    date: "15/12/2026",
    focus: "Situação e Tipos de Setores (50m/1km, 15+ e 50+) e Porcentagem Sucessiva",
    texts: {
      T1: {
        title: "Vilarejos, fazendas isoladas e o retrato completo do interior",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Quem viaja pelo interior do país percebe rapidamente que o espaço rural não é todo igual. Em alguns trechos, dezenas de casas se agrupam próximas a uma pequena igreja, escola ou venda, formando povoados cheios de movimento. Em outros, as propriedades ficam distantes quilômetros umas das outras, ligadas apenas por estradas estreitas.",
          "Nos levantamentos estatísticos, distinguir essas diferentes formas de ocupação ajuda a planejar o ritmo da coleta. Um povoado concentrado exige atenção para não pular residências geminadas ou quintais produtivos; já uma região de fazendas dispersas demanda planejamento cuidadoso de deslocamento e combustível.",
          "Além disso, existem comunidades com modos próprios de viver e produzir, como vilas de assentamentos rurais, comunidades quilombolas e aldeias indígenas. Cada uma dessas realidades possui regras de convivência e organização que merecem ser conhecidas antes da chegada das equipes.",
          "Quando o olhar técnico respeita a diversidade do território, os números deixam de apagar as diferenças locais e passam a mostrar o Brasil como ele realmente é."
        ]
      },
      T2: {
        title: "Cálculos simples que evitam grandes distorções",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "No acompanhamento de metas e resultados, porcentagens aparecem em quase todo relatório. Saber interpretar um aumento percentual ou calcular uma redução sobre um valor já modificado é habilidade indispensável tanto na gestão pública quanto no cotidiano.",
          "Um equívoco bastante comum consiste em somar ou subtrair porcentagens diretamente, sem perceber que cada variação incide sobre uma base diferente. Um desconto aplicado depois de um acréscimo, por exemplo, atua sobre o valor já aumentado, e não sobre o preço inicial.",
          "Por isso, fazer as contas etapa por etapa garante exatidão e evita conclusões enganosas."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o segundo parágrafo do Texto I, distinguir povoados concentrados de regiões com fazendas dispersas é importante porque",
        options: [
          "ajuda a planejar o ritmo da coleta, seja para não pular unidades próximas, seja para organizar deslocamentos longos.",
          "elimina a necessidade de visitar propriedades situadas a quilômetros de distância.",
          "permite classificar todas as áreas do interior como centros urbanos.",
          "dispensa o planejamento de combustível nas regiões mais afastadas.",
          "impede que quintais produtivos sejam incluídos nos levantamentos."
        ],
        answer: 0,
        comment: "O segundo parágrafo mostra que distinguir essas formas de ocupação ajuda a planejar a coleta: não pular unidades próximas nos povoados e planejar deslocamento/combustível nas áreas dispersas.",
        tip: "Localize no 2º parágrafo os dois cuidados distintos citados pelo autor."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de apontar que vilas de assentamentos, comunidades quilombolas e aldeias indígenas possuem regras próprias que merecem ser conhecidas (parágrafo 3), o autor",
        options: [
          "conclui que, quando o olhar técnico respeita a diversidade territorial, os números retratam o Brasil como ele realmente é.",
          "afirma que as estradas estreitas impedem qualquer levantamento no interior.",
          "descreve a arquitetura de igrejas e escolas urbanas.",
          "critica a realização de levantamentos estatísticos em comunidades tradicionais.",
          "defende que todas as comunidades sejam tratadas sem considerar suas diferenças."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto afirmando que o respeito à diversidade permite que os números mostrem o Brasil como ele realmente é.",
        tip: "O 4º parágrafo funciona como síntese conclusiva logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No primeiro parágrafo do Texto I, em \"Em outros, as propriedades ficam distantes quilômetros umas das outras\", o vocábulo \"outros\" retoma",
        options: [
          "\"trechos\" (do interior do país).",
          "\"quilômetros\".",
          "\"levantamentos estatísticos\".",
          "\"quintais produtivos\".",
          "\"números\"."
        ],
        answer: 0,
        comment: "'Em outros' estabelece paralelismo com 'Em alguns trechos', retomando o substantivo 'trechos'.",
        tip: "Observe a correlação 'Em alguns trechos... Em outros [trechos]...'."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, a expressão inicial \"Além disso\" introduz uma ideia de",
        options: [
          "adição / acréscimo de argumento.",
          "oposição direta.",
          "condição hipotética.",
          "tempo anterior.",
          "conclusão final."
        ],
        answer: 0,
        comment: "'Além disso' soma a existência de comunidades tradicionais com modos próprios de viver ao que já havia sido exposto sobre povoados e fazendas.",
        tip: "'Além disso' = acréscimo de informação relevante."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, o adjetivo \"dispersas\" (em \"região de fazendas dispersas\") tem sentido equivalente a",
        options: [
          "espalhadas.",
          "amontoadas.",
          "geminadas.",
          "urbanizadas.",
          "fechadas."
        ],
        answer: 0,
        comment: "Em oposição a 'concentrado', 'dispersas' significa espalhadas, distantes umas das outras.",
        tip: "Note o contraste no parágrafo: povoado 'concentrado' × fazendas 'dispersas' (espalhadas)."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "A equipe chegou à aldeia indígena no início da manhã.",
          "Os agentes foram à pé pela trilha até o povoado.",
          "Eles não fizeram referência à nenhuma comunidade específica.",
          "O comunicado foi enviado à eles antes da viagem.",
          "O percurso começa à partir do trevo principal."
        ],
        answer: 0,
        comment: "'Chegou à aldeia' une a preposição 'a' (exigida por chegar a) + artigo feminino 'a' ('a aldeia'). Não há crase antes de 'pé', 'nenhuma', pronome 'eles' nem em 'a partir de'.",
        tip: "Quem chega, chega A algum lugar: 'chegou ao povoado' (masc.) → 'chegou à aldeia' (fem.)."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "As propriedades rurais, ficam distantes umas das outras.",
          "Em alguns trechos, dezenas de casas se agrupam próximas à igreja.",
          "O planejamento cuidadoso, evita atrasos na coleta.",
          "As comunidades tradicionais, merecem respeito e escuta.",
          "Os levantamentos estatísticos, mostram a diversidade do país."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar deslocado ('Em alguns trechos'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Nunca use uma vírgula separando sujeito e verbo."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem comunidades com modos próprios de viver e produzir.",
          "Fazem muitos anos que aquela vila foi fundada.",
          "Houveram dúvidas sobre o acesso ao povoado distante.",
          "Falta informações sobre o deslocamento até a fazenda.",
          "Devem haver poucas casas isoladas naquele trecho."
        ],
        answer: 0,
        comment: "'Existem comunidades' concorda no plural com o sujeito 'comunidades'. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda com o sujeito ('Existem comunidades'); 'haver' impessoal fica no singular ('Há comunidades' / 'Deve haver')."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "Segundo o Texto II, o equívoco comum ao lidar com variações percentuais sucessivas é",
        options: [
          "somar ou subtrair porcentagens diretamente, ignorando que cada variação incide sobre uma base diferente.",
          "calcular o resultado etapa por etapa sobre cada novo valor.",
          "utilizar porcentagens em relatórios de gestão pública.",
          "aplicar um desconto sobre o valor já aumentado.",
          "conferir as contas antes de divulgar resultados."
        ],
        answer: 0,
        comment: "O segundo parágrafo explica exatamente que somar ou subtrair porcentagens diretamente desconsidera a mudança de base.",
        tip: "A resposta correta reproduz o erro apontado no 2º parágrafo."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A mensagem principal do Texto II é que",
        options: [
          "calcular variações percentuais etapa por etapa garante exatidão e evita conclusões enganosas.",
          "um desconto de 10% após um aumento de 10% sempre devolve o preço original.",
          "porcentagens devem ser evitadas em relatórios técnicos.",
          "bases de cálculo não se alteram após acréscimos sucessivos.",
          "fazer contas etapa por etapa aumenta a chance de erro."
        ],
        answer: 0,
        comment: "O terceiro parágrafo conclui que calcular etapa por etapa garante exatidão e evita conclusões enganosas.",
        tip: "Busque a alternativa que sintetiza a recomendação final do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, a expressão \"por exemplo\" (em \"Um desconto aplicado depois de um acréscimo, por exemplo, atua sobre o valor já aumentado\") introduz",
        options: [
          "uma exemplificação / ilustração do raciocínio anterior.",
          "uma oposição ao que foi afirmado antes.",
          "uma condição obrigatória.",
          "uma relação de tempo passado.",
          "uma negação da frase anterior."
        ],
        answer: 0,
        comment: "'Por exemplo' ilustra concretamente a afirmação de que cada variação incide sobre uma base diferente.",
        tip: "'Por exemplo' introduz caso ilustrativo para esclarecer uma ideia geral."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "relatório — cálculo — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "gestão — dêem — saude"
        ],
        answer: 0,
        comment: "'Relatório' (paroxítona em ditongo), 'cálculo' (proparoxítona) e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acentos abolidos ('vôo', 'idéia', 'crêem', 'dêem') ou ausência de acento ('saúde').",
        tip: "Paroxítonas terminadas em ditongo crescente ('relatório') e proparoxítonas ('cálculo') são acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A análise começou _______ trinta minutos e o manual esclarece _______ das variações percentuais.\"",
        options: [
          "há — acerca",
          "a — há cerca",
          "há — à cerca",
          "a — acerca",
          "há cerca — a cerca"
        ],
        answer: 0,
        comment: "'Há trinta minutos' indica tempo passado; 'acerca das variações' equivale a 'sobre as variações'.",
        tip: "'Há' (tempo decorrido) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "O domínio dos cálculos contribui para a precisão dos relatórios.",
          "Os técnicos assistiram o curso de atualização no auditório.",
          "Eles obedeceram todas as orientações do coordenador.",
          "O gestor preferiu revisar a tabela do que publicar com erro.",
          "A equipe informou os supervisores sobre o prazo final."
        ],
        answer: 0,
        comment: "'Contribui para a precisão' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a regência de 'assistir a', 'obedecer a' e 'preferir X a Y'."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No primeiro parágrafo do Texto II, em \"é habilidade indispensável\", o vocábulo \"indispensável\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Indispensável' qualifica o substantivo 'habilidade', funcionando como adjetivo.",
        tip: "Palavra que caracteriza um substantivo ('habilidade indispensável') é adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Porcentagem Sucessiva",
        stem: "Um lote de 500 estabelecimentos teve 20% visitados na primeira semana. Na segunda semana, foram visitados 25% dos estabelecimentos que ainda restavam. Quantos estabelecimentos ainda faltam visitar após a segunda semana?",
        options: [
          "250.",
          "275.",
          "300.",
          "325.",
          "350."
        ],
        answer: 2,
        comment: "1ª semana: 20% de 500 = 100 → restam 400. 2ª semana: 25% de 400 = 100 → faltam 400 - 100 = 300.",
        tip: "Aplique 25% sobre os 400 restantes, e não sobre 500."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Porcentagem Sucessiva",
        stem: "O valor de uma taxa de R$ 250,00 sofreu dois aumentos sucessivos: primeiro de 20% e depois de 10% sobre o novo valor. O valor final após os dois aumentos é",
        options: [
          "R$ 325,00.",
          "R$ 330,00.",
          "R$ 335,00.",
          "R$ 340,00.",
          "R$ 350,00."
        ],
        answer: 1,
        comment: "1º aumento: 250 × 1,20 = R$ 300,00. 2º aumento: 300 × 1,10 = R$ 330,00.",
        tip: "Aumentos sucessivos de 20% e 10% equivalem a × 1,32 (250 × 1,32 = 330)."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Porcentagem Sucessiva",
        stem: "Um equipamento de R$ 800,00 teve dois descontos sucessivos de 10% e 20%. O preço final do equipamento após os dois descontos foi",
        options: [
          "R$ 560,00.",
          "R$ 576,00.",
          "R$ 584,00.",
          "R$ 600,00.",
          "R$ 640,00."
        ],
        answer: 1,
        comment: "1º desconto (10%): 800 × 0,90 = R$ 720,00. 2º desconto (20% sobre 720): 720 × 0,80 = R$ 576,00.",
        tip: "Descontos sucessivos de 10% e 20% não somam 30%: 0,90 × 0,80 = 0,72 → 800 × 0,72 = 576."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De 420 questionários, 3/7 já foram revisados e, dos restantes, 1/4 está em análise. Quantos questionários ainda não entraram em análise nem foram revisados?",
        options: [
          "120.",
          "150.",
          "180.",
          "210.",
          "240."
        ],
        answer: 2,
        comment: "Revisados: 3/7 de 420 = 180 → restam 240. Em análise: 1/4 de 240 = 60 → faltam 240 - 60 = 180.",
        tip: "420 - 180 = 240 restantes; 1/4 de 240 = 60; 240 - 60 = 180."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Um veículo percorre 168 km com 14 litros de combustível. Mantendo o mesmo consumo, quantos litros serão necessários para percorrer 240 km?",
        options: [
          "18 litros.",
          "19 litros.",
          "20 litros.",
          "21 litros.",
          "22 litros."
        ],
        answer: 2,
        comment: "168 / 14 = 12 km/L. Para 240 km: 240 / 12 = 20 litros.",
        tip: "Ache quantos km o carro faz por litro (168 / 14 = 12) e divida 240 por 12."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O quádruplo de um número diminuído de 15 é igual ao dobro desse número somado a 19. Qual é esse número?",
        options: [
          "14.",
          "15.",
          "16.",
          "17.",
          "18."
        ],
        answer: 3,
        comment: "4x - 15 = 2x + 19 → 4x - 2x = 19 + 15 → 2x = 34 → x = 17.",
        tip: "Passe 2x para a esquerda e -15 para a direita: 2x = 34 → x = 17."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma área de 2,75 km² equivale, em hectares (1 km² = 100 ha), a",
        options: [
          "27,5 ha.",
          "275 ha.",
          "2.750 ha.",
          "27.500 ha.",
          "0,275 ha."
        ],
        answer: 1,
        comment: "2,75 × 100 = 275 hectares.",
        tip: "Multiplique por 100 para converter km² em ha."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Área e Perímetro",
        stem: "Um terreno quadrado tem área igual a 196 m². Qual é o perímetro desse terreno?",
        options: [
          "48 m.",
          "52 m.",
          "56 m.",
          "64 m.",
          "98 m."
        ],
        answer: 2,
        comment: "Lado = √196 = 14 m. Perímetro = 4 × 14 = 56 m.",
        tip: "14 × 14 = 196 → lado = 14 m → perímetro = 4 × 14 = 56 m."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um tanque cúbico tem 1,5 m de aresta interna. Sabendo que 1 m³ = 1.000 litros, sua capacidade total em litros é",
        options: [
          "1.500 litros.",
          "2.250 litros.",
          "3.000 litros.",
          "3.375 litros.",
          "4.500 litros."
        ],
        answer: 3,
        comment: "Volume = 1,5³ = 1,5 × 1,5 × 1,5 = 3,375 m³ = 3.375 litros.",
        tip: "15³ = 3.375 → com três casas decimais, 3,375 m³ = 3.375 L."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um produtor comprou 8 sacos de ração a R$ 38,50 cada. Quanto pagou ao todo?",
        options: [
          "R$ 296,00.",
          "R$ 302,00.",
          "R$ 308,00.",
          "R$ 312,00.",
          "R$ 318,00."
        ],
        answer: 2,
        comment: "8 × 38,50 = 8 × 38 + 8 × 0,50 = 304 + 4 = R$ 308,00.",
        tip: "Multiplique 8 × 38 = 304 e some 8 × 0,50 = 4 → R$ 308,00."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Porcentagem",
        stem: `Com base no gráfico de domicílios por aglomerado rural: ${SVG_BAR_S7} o total de domicílios do Agl. 03 supera o do Agl. 02 em`,
        options: [
          "30 domicílios.",
          "40 domicílios.",
          "45 domicílios.",
          "50 domicílios.",
          "60 domicílios."
        ],
        answer: 1,
        comment: "Agl. 03 = 90; Agl. 02 = 50. Diferença: 90 - 50 = 40 domicílios.",
        tip: "Leia os valores no topo das barras (90 e 50) e subtraia."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "Em cinco setores, os números de domicílios encontrados foram: 32, 45, 28, 50 e 45. A média aritmética e a mediana desses valores são, respectivamente,",
        options: [
          "40 e 45.",
          "40 e 28.",
          "42 e 45.",
          "40 e 50.",
          "45 e 40."
        ],
        answer: 0,
        comment: "Soma = 32 + 45 + 28 + 50 + 45 = 200 → Média = 200 / 5 = 40. Ordem crescente: 28, 32, [45], 45, 50 → Mediana = 45.",
        tip: "Ordene: 28, 32, 45, 45, 50 → mediana = 45; média = 200 / 5 = 40."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:100.000, a distância entre dois povoados é de 11,5 cm. Na realidade, essa distância corresponde a",
        options: [
          "1,15 km.",
          "11,5 km.",
          "115 km.",
          "1.150 km.",
          "0,115 km."
        ],
        answer: 1,
        comment: "Na escala 1:100.000, 1 cm = 1 km. Logo, 11,5 cm = 11,5 km.",
        tip: "Escala 1:100.000 → 1 cm no mapa = 1 km real."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Quantas arestas e quantos vértices possui um cubo?",
        options: [
          "6 arestas e 8 vértices.",
          "8 arestas e 12 vértices.",
          "12 arestas e 8 vértices.",
          "12 arestas e 6 vértices.",
          "8 arestas e 6 vértices."
        ],
        answer: 2,
        comment: "Um cubo possui 6 faces, 12 arestas e 8 vértices.",
        tip: "Cubo: 6 faces, 12 arestas e 8 vértices."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em uma equipe de 45 agentes, a razão entre os que atuam em área rural e os que atuam em área urbana é de 7 para 2. Quantos agentes atuam em área rural?",
        options: [
          "10.",
          "25.",
          "30.",
          "35.",
          "40."
        ],
        answer: 3,
        comment: "Total de partes = 7 + 2 = 9. Cada parte = 45 / 9 = 5. Área rural = 7 × 5 = 35 agentes.",
        tip: "45 / 9 = 5 por parte → 7 × 5 = 35."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Classificação por Situação — Quadro Geral",
        stem: "De acordo com a apostila (p. 36), os setores censitários são classificados quanto à situação em Área urbana, Área rural e",
        options: [
          "Massas d'água (que não constituem áreas de coleta).",
          "Zonas industriais federais.",
          "Distritos financeiros.",
          "Parques de diversões.",
          "Áreas de estacionamento."
        ],
        answer: 0,
        comment: "O quadro da página 36 apresenta Área urbana, Área rural e Massas d'água.",
        tip: "Situação: Área urbana, Área rural e Massas d'água."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Situação — Área Urbana de Alta vs. Baixa Densidade",
        stem: "Segundo o quadro da página 36, dentro da categoria \"Área urbana\", distinguem-se",
        options: [
          "área urbana de alta densidade de edificações, área urbana de baixa densidade de edificações e núcleo urbano.",
          "apenas centros comerciais e favelas.",
          "aglomerado rural e fazendas isoladas.",
          "rios, lagos e represas.",
          "agrovilas e terras indígenas."
        ],
        answer: 0,
        comment: "São exatamente essas três subdivisões da Área urbana na página 36.",
        tip: "Área urbana = alta densidade + baixa densidade + núcleo urbano."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Situação — Critério do Núcleo Urbano (1 km)",
        stem: "Conforme a página 36, o \"Núcleo urbano\" compreende aglomerações urbanas separadas de cidades e vilas por",
        options: [
          "menos de 1 km ou que, superando essa distância, apresentem características urbanas (como loteamentos, conjuntos habitacionais ou condomínios).",
          "mais de 50 km sem nenhuma construção.",
          "menos de 50 metros de uma fazenda de gado.",
          "exatamente 10 km de uma rodovia federal.",
          "mais de 100 km da capital."
        ],
        answer: 0,
        comment: "A definição literal de Núcleo urbano na página 36 envolve < 1 km de cidades/vilas ou > 1 km com características urbanas.",
        tip: "Núcleo urbano: < 1 km de cidade/vila ou > 1 km com cara urbana (loteamentos/condomínios)."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Situação — Critério do Aglomerado Rural (50 m e 1 km)",
        stem: "De acordo com a página 36, o \"Aglomerado rural\" caracteriza-se por domicílios agrupados normalmente distantes entre si",
        options: [
          "não mais que 50 metros e separados da franja das cidades e vilas por mais de 1 km.",
          "mais de 500 metros e dentro do centro da cidade.",
          "até 10 metros e colados à prefeitura.",
          "mais de 2 km entre cada casa.",
          "menos de 100 metros da capital."
        ],
        answer: 0,
        comment: "Os dois números-chave do aglomerado rural na página 36 são <= 50 m entre domicílios e > 1 km da franja urbana.",
        tip: "Aglomerado rural = casas a <= 50 m entre si e a > 1 km de cidade/vila."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Agrupamento Indígena e Quilombola (15+)",
        stem: "Segundo a página 37, o \"Agrupamento Indígena\" e o \"Agrupamento Quilombola\" são tipos especiais de setores associados a conjuntos de",
        options: [
          "15 ou mais indivíduos residentes com vínculo indígena ou quilombola.",
          "500 ou mais prédios comerciais.",
          "no máximo 5 habitantes.",
          "mais de 1.000 hectares de soja.",
          "apenas áreas urbanas centrais."
        ],
        answer: 0,
        comment: "O patamar numérico de 15 ou mais indivíduos aparece expressamente na página 37.",
        tip: "Indígena e Quilombola = 15 ou mais indivíduos."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Agrovila (> 50 domicílios)",
        stem: "De acordo com a página 38, \"Agrovila\" é o tipo especial de setor censitário definido como",
        options: [
          "setor censitário com mais de 50 domicílios associados a Projetos de Assentamento.",
          "qualquer bairro urbano com comércio intenso.",
          "uma unidade prisional estadual.",
          "um quartel militar com 15 soldados.",
          "uma massa d'água navegável."
        ],
        answer: 0,
        comment: "A definição exata da página 38 é: setor censitário com mais de 50 domicílios associados a Projetos de Assentamento.",
        tip: "Agrovila = > 50 domicílios ligados a Projetos de Assentamento."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — ILPI e IACA",
        stem: "Nas siglas usadas nos tipos especiais de setores censitários (p. 37–38), ILPI e IACA correspondem, respectivamente, a",
        options: [
          "Instituição de Longa Permanência para Idosos e Instituição de Acolhimento de Crianças e Adolescentes.",
          "Instituto Legal de Pesquisa Industrial e Instituto Agrícola de Cultivo Aquático.",
          "Índice Local de Produção Interna e Índice Anual de Coleta Agropecuária.",
          "Informação Limite de Perímetro Interno e Identificação de Área Comunitária.",
          "Inspetoria Local de Postos Indígenas e Inspetoria de Assentamentos."
        ],
        answer: 0,
        comment: "ILPI = Idosos (substituiu termos antigos como asilo); IACA = Crianças e Adolescentes (substituiu termos antigos como orfanato) (p. 37–38).",
        tip: "ILPI = Idosos | IACA = Crianças e Adolescentes."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Quartel, Alojamento e Unidade Prisional",
        stem: "De acordo com as páginas 37 e 38, Quartel/Base Militar, Alojamento/Acampamento e Unidade Prisional têm como referência o critério mínimo de",
        options: [
          "50 habitantes/presos (com permanência superior a um ano nos casos especificados na apostila).",
          "5 habitantes.",
          "15 habitantes.",
          "500 habitantes.",
          "1.000 habitantes."
        ],
        answer: 0,
        comment: "Todos esses tipos especiais na apostila utilizam o patamar de 50.",
        tip: "15+ = Indígena/Quilombola | 50 = demais tipos especiais."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Setor com Baixo Patamar Domiciliar",
        stem: "O \"Setor com Baixo Patamar Domiciliar\" (p. 38) demanda atenção especial do Recenseador porque",
        options: [
          "possui pequena quantidade de domicílios/unidades, e qualquer omissão compromete fortemente a cobertura estatística da área.",
          "contém mais de 5.000 prédios.",
          "não precisa ser percorrido em campo.",
          "pertence sempre à área urbana de alta densidade.",
          "dispensa o uso do DMC."
        ],
        answer: 0,
        comment: "Por ter poucas unidades, qualquer unidade deixada de fora tem grande peso relativo na cobertura (p. 38).",
        tip: "Poucas casas no setor = atenção redobrada para não pular nenhuma."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs e Autodeclaração",
        stem: "Sobre o reconhecimento de Povos e Comunidades Tradicionais no 12º Censo Agropecuário (p. 39–40),",
        options: [
          "baseia-se na autodeclaração do informante, admitindo-se inclusive multiplicidade de identidades.",
          "exige certidão emitida pelo cartório eleitoral.",
          "permite apenas uma única identidade por família.",
          "cabe ao recenseador escolher a identidade pela aparência.",
          "é proibido em áreas rurais."
        ],
        answer: 0,
        comment: "Autodeclaração e multiplicidade de identidades são princípios centrais nas páginas 39–40.",
        tip: "PCTs = autodeclaração + multiplicidade aceita."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "AIOs e Convenção 169 da OIT",
        stem: "A consulta prévia às lideranças de Povos e Comunidades Tradicionais antes da entrada em campo (p. 41–42) tem respaldo na",
        options: [
          "Convenção nº 169 da Organização Internacional do Trabalho (OIT).",
          "Lei de Zoneamento Urbano Municipal.",
          "Tabela de Conversão de Hectares.",
          "Portaria de Trânsito Estadual.",
          "Norma de Construção Civil."
        ],
        answer: 0,
        comment: "A Convenção nº 169 da OIT fundamenta a consulta prévia às lideranças comunitárias (p. 41–42).",
        tip: "Consulta prévia = Convenção 169 da OIT."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Guia-Intérprete em Terras Indígenas",
        stem: "Segundo a apostila (p. 42), em Terras Indígenas, como nem toda a população fala português (cerca de 67,1% falam português), quando necessário conta-se com o apoio de",
        options: [
          "guia-intérprete (com articulação junto a órgãos como FUNAI e SESAI).",
          "tradutor juramentado de inglês.",
          "oficial de justiça da capital.",
          "motorista de transporte escolar.",
          "engenheiro de tráfego."
        ],
        answer: 0,
        comment: "A página 42 cita o dado de 67,1% e o apoio de guia-intérprete com articulação junto a FUNAI e SESAI.",
        tip: "67,1% falam português → apoio de guia-intérprete (FUNAI/SESAI)."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE — 7 Componentes",
        stem: "Entre os 7 componentes do endereço no CNEFE (p. 43), aquele que diferencia unidades dentro de um mesmo número ou propriedade (como casa, lote, gleba, apartamento) é o",
        options: [
          "Complemento.",
          "CEP.",
          "Logradouro.",
          "Geocódigo.",
          "Estado."
        ],
        answer: 0,
        comment: "O Complemento diferencia unidades dentro de um mesmo número/propriedade (p. 46).",
        tip: "Modificador acompanha o número (KM, B); Complemento diferencia unidades (lote, casa, gleba)."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Sigilo Estatístico no Endereço",
        stem: "Ao registrar um ponto de referência rural (p. 47), qual opção respeita o sigilo estatístico e as normas do CNEFE?",
        options: [
          "\"200 metros após a escola municipal rural.\"",
          "\"Em frente ao sítio do Sr. Antônio Pereira.\"",
          "\"Ao lado da casa da Dona Lurdes.\"",
          "\"Fazenda do neto do ex-prefeito.\"",
          "\"Rancho do compadre Zé.\""
        ],
        answer: 0,
        comment: "Usar marcos físicos públicos ou permanentes sem identificar pessoas respeita o sigilo estatístico (p. 47).",
        tip: "Marco público/físico = correto; nome/apelido de pessoa = proibido."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas — Latitude e Longitude",
        stem: "No Brasil, ao conferir as coordenadas geográficas capturadas manualmente na sede de um estabelecimento rural (p. 48–50), espera-se encontrar",
        options: [
          "latitude negativa (Sul) na quase totalidade do território e longitude negativa (Oeste) em todo o território.",
          "latitude positiva e longitude positiva em todo o país.",
          "latitude maior que 90°.",
          "longitude maior que 180°.",
          "coordenadas iguais em todos os municípios."
        ],
        answer: 0,
        comment: "Brasil = Sul do Equador (lat -, 0° a 90°) e Oeste de Greenwich (lon -, 0° a 180°).",
        tip: "Brasil: Sul (lat -) e Oeste (lon -)."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Data e Período de Referência",
        stem: "No 12º Censo Agropecuário, o estoque de animais existentes na propriedade é investigado na data de referência (__________), enquanto a produção colhida ao longo do ano refere-se ao período de __________ (p. 51).",
        options: [
          "31/12/2026 — 01/01/2026 a 31/12/2026.",
          "31/12/2027 — 01/01/2027 a 31/12/2027.",
          "01/01/2026 — 01/01/2025 a 31/12/2025.",
          "30/06/2026 — 01/01/2026 a 30/06/2026.",
          "31/12/2025 — 01/01/2026 a 31/12/2026."
        ],
        answer: 0,
        comment: "Data de referência = 31/12/2026; Período de referência = 01/01/2026 a 31/12/2026 (p. 51).",
        tip: "Data: 31/12/2026 | Período: 01/01/2026 a 31/12/2026."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Subsistência vs. Lazer",
        stem: "Sobre o critério de enquadramento de unidades produtivas (p. 52–54), assinale a alternativa correta.",
        options: [
          "Produção voltada à venda/troca ou à subsistência vital da família é recenseável; produção exclusiva para lazer, passatempo ou deleite não é recenseável.",
          "Toda horta de lazer em casa de veraneio é recenseável.",
          "A produção de subsistência não é recenseável.",
          "Apenas fazendas com mais de 50 hectares são recenseáveis.",
          "O recenseador decide pela aparência externa sem aplicar a abordagem inicial."
        ],
        answer: 0,
        comment: "As páginas 52 a 54 distinguem subsistência/comercialização (recenseável) de lazer/passatempo (não recenseável).",
        tip: "Subsistência ou venda = recenseável; lazer/passatempo = não recenseável."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Unidades Excluídas",
        stem: "Qual das unidades abaixo NÃO é recenseável no 12º Censo Agropecuário (p. 54–55)?",
        options: [
          "Hotel-fazenda sem atividade agropecuária produtiva comercial/subsistência, estação experimental e prisão.",
          "Sítio familiar produtor de mandioca para consumo próprio.",
          "Estabelecimento urbano de hidroponia comercial.",
          "Criação comercial de camarões em viveiro.",
          "Extrativismo de açaí em mata nativa para venda."
        ],
        answer: 0,
        comment: "Hotel-fazenda, estação experimental, prisão, hospital, convento, escola profissionalizante e animais de laboratório/vacinas são excluídos (p. 54).",
        tip: "Hotel-fazenda, estação experimental e prisão = excluídos."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Um apicultor que instala colmeias em matas de terceiros sem possuir terra própria (p. 57) é classificado como",
        options: [
          "produtor sem área, respondendo ao questionário sobre sua atividade.",
          "unidade não recenseável.",
          "estabelecimento industrial.",
          "agrupamento urbano.",
          "massa d'água."
        ],
        answer: 0,
        comment: "Produtor de mel que instala colmeias em matas ou terras de terceiros é exemplo expresso de produtor sem área na página 57.",
        tip: "Apicultor em terras de terceiros sem área própria = produtor sem área."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel e Animais de Terceiros",
        stem: "Em um boitel (confinamento de gado), se houver 100 bovinos próprios do boitel e 150 bovinos pertencentes a outros produtores (p. 59),",
        options: [
          "o boitel é recenseado com seus 100 bovinos próprios, e os 150 bovinos de terceiros são computados nos estabelecimentos de seus respectivos proprietários.",
          "o boitel registra os 250 bovinos como próprios.",
          "os 150 bovinos de terceiros são ignorados.",
          "o boitel não é recenseado.",
          "os 100 bovinos próprios são excluídos."
        ],
        answer: 0,
        comment: "O boitel com animais próprios é estabelecimento para seus animais, enquanto os de terceiros vão para os respectivos donos (p. 59).",
        tip: "Cada animal conta no estabelecimento do seu verdadeiro proprietário."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "De acordo com a página 60, quando dois irmãos exploram separadamente metades distintas de uma mesma fazenda herdada, cada um gerindo e colhendo sua própria produção,",
        options: [
          "existem dois estabelecimentos agropecuários distintos dentro da mesma propriedade rural.",
          "existe apenas um estabelecimento.",
          "nenhum dos dois é recenseado.",
          "ambos são produtores sem área.",
          "a fazenda é excluída por falta de escritura individual."
        ],
        answer: 0,
        comment: "Uma única propriedade rural pode conter mais de um estabelecimento quando produtores distintos exploram partes separadas com produção própria (p. 60).",
        tip: "Explorações autônomas distintas na mesma propriedade = estabelecimentos separados."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede vs. Maior Parte das Terras",
        stem: "Uma propriedade contínua estende-se por dois setores censitários do mesmo município. A Sede fica no Setor 0010 e 80% das terras ficam no Setor 0011 (p. 61). Onde ela deve ser recenseada?",
        options: [
          "No Setor 0010, onde está localizada a Sede.",
          "No Setor 0011, onde está a maior parte das terras.",
          "Em ambos os setores.",
          "Em nenhum dos setores.",
          "Na prefeitura."
        ],
        answer: 0,
        comment: "Existindo Sede localizada na área do estabelecimento, prevalece o setor da Sede (p. 61).",
        tip: "Tem Sede? Prevalece sempre o setor/município da Sede."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — 4 Condições",
        stem: "Para que duas áreas não contínuas exploradas pelo mesmo produtor sejam consideradas um único estabelecimento (p. 61–63), devem estar no mesmo município, utilizar os mesmos recursos técnicos, utilizar os mesmos recursos humanos e",
        options: [
          "estar subordinadas a uma única administração.",
          "ter exatamente a mesma área em hectares.",
          "estar separadas por menos de 50 metros.",
          "cultivar apenas milho.",
          "possuir CNPJ distinto."
        ],
        answer: 0,
        comment: "A quarta condição é estar subordinada a uma única administração (p. 61).",
        tip: "4 condições: Mesmo Município + Rec. Técnicos + Rec. Humanos + Administração Única."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Quando um estabelecimento está em partilha e há consenso entre todos os herdeiros sobre a exploração conjunta (p. 65),",
        options: [
          "recenseia-se como um único estabelecimento, com dados informados pelo inventariante, representante legal ou condômino responsável.",
          "abre-se um questionário separado para cada herdeiro.",
          "suspende-se a entrevista até a sentença.",
          "classifica-se como unidade de lazer.",
          "exclui-se o estabelecimento."
        ],
        answer: 0,
        comment: "Consenso entre herdeiros = um único estabelecimento (p. 65).",
        tip: "Consenso = 1 estabelecimento."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "De acordo com a página 66, um estabelecimento que não teve colheita em 2026 devido a geada severa (perda climática) deve",
        options: [
          "ser recenseado, registrando-se o motivo no campo Observações do DMC.",
          "ser excluído da lista prévia.",
          "ter colheita inventada no questionário.",
          "ser transferido para outro município.",
          "ser classificado como unidade prisional."
        ],
        answer: 0,
        comment: "Perda climática não exclui o estabelecimento: recenseia-se e anota-se o motivo em Observações do DMC (p. 66).",
        tip: "Perda climática = recenseia + anota em Observações do DMC."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária",
        stem: "Em uma comunidade tradicional onde cada família decide o que plantar em sua parcela e o destino de sua própria produção (p. 66), preenche-se",
        options: [
          "um questionário para cada família.",
          "apenas um questionário para toda a comunidade.",
          "nenhum questionário.",
          "um questionário para o município.",
          "dois questionários por pessoa."
        ],
        answer: 0,
        comment: "Produção individual por família em área comunitária = um questionário para cada família (p. 66).",
        tip: "Produção individual = 1 questionário por família."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Hierarquia e Atribuições no Posto",
        stem: "No Posto Censitário, quem apoia o AOR nas tarefas administrativas e quem apoia o AOR nas questões de tecnologia da informação são, respectivamente, o",
        options: [
          "ACA e o ACI.",
          "ACS e o ACR.",
          "ACR e o ACS.",
          "ACI e o ACA.",
          "Recenseador e o ACS."
        ],
        answer: 0,
        comment: "ACA = Agente Censitário Administrativo; ACI = Agente Censitário de Informática (p. 15).",
        tip: "ACA = Administrativo | ACI = Informática."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — Ponto Inicial",
        stem: "Se o Ponto Inicial indicado no Descritivo do Setor estiver bloqueado ou inacessível (p. 28), o Recenseador deve",
        options: [
          "adotar outro ponto de mais fácil acesso para iniciar o trabalho e comunicar sempre o Supervisor.",
          "cancelar o setor inteiro.",
          "alterar os limites externos do setor no mapa.",
          "invadir o setor vizinho.",
          "aguardar o fim do prazo sem coletar."
        ],
        answer: 0,
        comment: "Pode adotar outro ponto de mais fácil acesso, comunicando sempre o Supervisor (p. 28).",
        tip: "Troca de ponto inicial = permitida se avisar sempre o Supervisor."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa — Criação de Distritos",
        stem: "De acordo com as páginas 32 e 33, os municípios são criados por lei estadual, enquanto os distritos são criados por",
        options: [
          "legislação municipal (sem autonomia administrativa).",
          "decreto presidencial.",
          "resolução da FAO.",
          "portaria do posto censitário.",
          "lei internacional."
        ],
        answer: 0,
        comment: "Municípios = lei estadual; Distritos = legislação municipal (sem autonomia administrativa) (p. 32–33).",
        tip: "Município = lei estadual | Distrito = lei municipal."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo — Sequência Hierárquica",
        stem: "No geocódigo do setor censitário (p. 34), os dois primeiros dígitos identificam",
        options: [
          "o Estado (Unidade da Federação).",
          "o Setor censitário.",
          "o Subdistrito.",
          "o CEP da rua.",
          "o número de estabelecimentos."
        ],
        answer: 0,
        comment: "Os dois primeiros dígitos do geocódigo representam o código da Unidade da Federação (Estado/DF) (p. 34).",
        tip: "Início do geocódigo = UF (2 dígitos)."
      }
    ]
  });
})();
