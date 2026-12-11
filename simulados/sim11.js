/**
 * AProve — Simulado 11 Completo (19/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S11 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Estabelecimentos por finalidade de produção">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Unidades Levantadas por Categoria no Setor</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">30</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">60</text>
        <rect x="86" y="68" width="52" height="100" rx="4" fill="#1D5FD1"/><text x="112" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">50</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Venda</text>
        <rect x="176" y="98" width="52" height="70" rx="4" fill="#0F2D52"/><text x="202" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">35</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Subsist.</text>
        <rect x="266" y="128" width="52" height="40" rx="4" fill="#1D5FD1"/><text x="292" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">20</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Mista</text>
        <rect x="356" y="138" width="52" height="30" rx="4" fill="#10B981"/><text x="382" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">15</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Pés novos</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 11,
    title: "Simulado 11",
    date: "19/12/2026",
    focus: "Estabelecimento Agropecuário: Data/Período de Referência e Subsistência vs. Lazer",
    texts: {
      T1: {
        title: "Produzir para viver, trocar ou vender: o retrato do trabalho rural",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Quando se pensa em produção agropecuária, muita gente imagina apenas grandes fazendas voltadas à exportação de grãos ou à criação extensiva de gado. No entanto, grande parte da realidade rural brasileira é formada por pequenos sítios, chácaras e quintais onde famílias cultivam alimentos para o próprio sustento e vendem ou trocam o excedente na feira local.",
          "Nos levantamentos oficiais sobre o campo, essa produção familiar voltada às necessidades vitais da casa tem tanto valor quanto a produção comercial. Por outro lado, um jardim ornamental ou alguns animais mantidos apenas como companhia ou passatempo não configuram atividade produtiva agropecuária.",
          "Para separar com segurança o que deve ou não ser investigado, o entrevistador não se baseia em palpites nem julga a propriedade apenas pelo tamanho da cerca. Faz perguntas objetivas ao responsável e segue critérios claros definidos previamente.",
          "Além disso, toda informação coletada precisa estar situada no tempo certo: saber o que existia na propriedade em uma data exata e o que foi produzido ao longo de um ano inteiro garante que os números de todo o país possam ser comparados sem distorções."
        ]
      },
      T2: {
        title: "Datas, prazos e a importância da referência temporal",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Comparar dados de lugares diferentes só faz sentido quando todos observam o mesmo recorte de tempo. Se um técnico anota a colheita de um ano inteiro enquanto outro registra apenas o que foi colhido em um único mês, a soma final perde coerência.",
          "Da mesma forma, existem informações que funcionam como uma fotografia tirada em um dia específico — como a quantidade de animais presentes no curral naquela data — e outras que funcionam como um filme de doze meses, reunindo tudo o que foi plantado, colhido ou vendido durante o ano.",
          "Respeitar essa diferença entre data fixa e período anual evita duplicidades, omissões e erros de interpretação nos relatórios finais."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o segundo parágrafo do Texto I, diferencia-se da atividade produtiva agropecuária",
        options: [
          "a manutenção de jardim ornamental ou de alguns animais apenas como companhia ou passatempo.",
          "o cultivo familiar de alimentos voltado às necessidades vitais da casa.",
          "a venda ou troca do excedente produzido em pequenos sítios na feira local.",
          "a produção realizada em chácaras e quintais para o sustento da família.",
          "o trabalho de pequenos produtores em propriedades sem grande extensão."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma expressamente que um jardim ornamental ou animais mantidos apenas como companhia ou passatempo não configuram atividade produtiva agropecuária.",
        tip: "Localize no 2º parágrafo a oposição entre produção familiar vital (valorizada) e companhia/passatempo."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de explicar que o entrevistador faz perguntas objetivas ao responsável sem se basear em palpites nem no tamanho da cerca (parágrafo 3), o autor",
        options: [
          "destaca a necessidade de situar cada informação no tempo certo (data exata e período anual) para comparar os dados sem distorções.",
          "afirma que apenas grandes fazendas exportadoras devem ser visitadas.",
          "critica a venda de excedentes agrícolas em feiras municipais.",
          "descreve os tipos de cercas utilizados em propriedades rurais.",
          "conclui que o tamanho da propriedade define sozinho a coleta."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto tratando exatamente da referência temporal (data exata e período anual).",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, a expressão \"essa produção familiar voltada às necessidades vitais da casa\" retoma",
        options: [
          "o cultivo de alimentos para o próprio sustento em pequenos sítios, chácaras e quintais mencionado no primeiro parágrafo.",
          "a exportação de grãos em grandes fazendas.",
          "os jardins ornamentais e animais de companhia.",
          "os palpites baseados no tamanho da cerca.",
          "as distorções estatísticas entre regiões."
        ],
        answer: 0,
        comment: "'Essa produção familiar' retoma a realidade dos pequenos sítios, chácaras e quintais descrita no primeiro parágrafo.",
        tip: "'Essa' remete ao conceito apresentado imediatamente antes."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, a locução \"Por outro lado\" introduz ideia de",
        options: [
          "contraste / contraposição entre duas situações distintas.",
          "causa exclusiva.",
          "conclusão lógica.",
          "tempo passado.",
          "finalidade."
        ],
        answer: 0,
        comment: "'Por outro lado' contrapõe o que é atividade produtiva (subsistência/venda) ao que não é (jardim ornamental/passatempo).",
        tip: "'Por outro lado' marca contraste entre dois lados de uma análise."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No primeiro parágrafo do Texto I, o substantivo \"excedente\" (em \"vendem ou trocam o excedente na feira local\") significa",
        options: [
          "a parte que sobra além do consumo próprio.",
          "a perda total da lavoura.",
          "o equipamento comprado na cidade.",
          "o imposto cobrado pela prefeitura.",
          "a área sem cultivo."
        ],
        answer: 0,
        comment: "'Excedente' é aquilo que excede ou sobra após atender às necessidades de consumo da família.",
        tip: "Excedente = sobra produtiva além do consumo familiar."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "A produção familiar atende às necessidades vitais da casa.",
          "O entrevistador foi à pé até o quintal da propriedade.",
          "Não houve dúvida quanto à nenhuma pergunta do formulário.",
          "O questionário foi aplicado à ela no início da tarde.",
          "O período de coleta começa à partir do próximo mês."
        ],
        answer: 0,
        comment: "'Atende às necessidades' une preposição 'a' (de atender a) + artigo feminino plural 'as' ('as necessidades'). Não há crase antes de 'pé', 'nenhuma', pronome 'ela' nem em 'a partir de'.",
        tip: "Teste masculino: 'atende aos requisitos' → no feminino, 'atende às necessidades'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "Os pequenos sítios e chácaras, produzem alimentos para a feira local.",
          "Para separar com segurança o que deve ser investigado, o entrevistador faz perguntas objetivas.",
          "O jardim ornamental da residência, não configura atividade agropecuária.",
          "As informações coletadas em campo, precisam de referência temporal.",
          "Os critérios claros do manual, orientam a classificação inicial."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola a oração subordinada adverbial final anteposta ('Para separar com segurança...'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem critérios claros para distinguir subsistência e lazer.",
          "Fazem muitos anos que aquela família cultiva hortaliças.",
          "Houveram dúvidas sobre a finalidade da criação de aves.",
          "Falta informações sobre a data exata do levantamento.",
          "Devem haver poucas unidades excluidas nesse setor."
        ],
        answer: 0,
        comment: "'Existem critérios claros' concorda com o sujeito plural 'critérios'. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda com o sujeito; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, a comparação com \"uma fotografia tirada em um dia específico\" ilustra",
        options: [
          "informações de estoque/existência em uma data exata, como a quantidade de animais no curral naquele dia.",
          "o total acumulado de vendas realizadas ao longo de doze meses.",
          "a soma de colheitas de vários anos diferentes.",
          "a proibição de registrar animais em propriedades rurais.",
          "o uso de câmeras fotográficas em vez de questionários."
        ],
        answer: 0,
        comment: "O segundo parágrafo compara à fotografia os dados de uma data específica (como animais presentes no curral naquela data), e ao filme os fluxos de doze meses.",
        tip: "Fotografia = data fixa (estoque/existência); Filme = período de 12 meses (fluxo)."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "respeitar o mesmo recorte temporal e distinguir data fixa de período anual garante coerência e evita erros nos relatórios.",
          "dados de um mês podem ser somados sem critério aos de um ano inteiro.",
          "não há diferença entre estoque em um dia e produção anual.",
          "relatórios finais dispensam referência de tempo.",
          "comparar lugares diferentes é impossível em estatística."
        ],
        answer: 0,
        comment: "Os três parágrafos convergem para a importância de respeitar data fixa e período anual para assegurar coerência.",
        tip: "Busque a síntese que abrange os três parágrafos do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, a locução inicial \"Da mesma forma\" estabelece ideia de",
        options: [
          "semelhança / paralelismo com o raciocínio anterior.",
          "oposição direta.",
          "condição negativa.",
          "tempo passado.",
          "conclusão final."
        ],
        answer: 0,
        comment: "'Da mesma forma' introduz uma ideia paralela e complementar à necessidade de recorte temporal apresentada no primeiro parágrafo.",
        tip: "'Da mesma forma' = semelhantemente, do mesmo modo."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "específico — coerência — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "fotografia — dêem — saude"
        ],
        answer: 0,
        comment: "'Específico' (proparoxítona), 'coerência' (paroxítona em ditongo) e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('específico') são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A entrevista começou _______ vinte minutos e tratou _______ da produção anual.\"",
        options: [
          "há — acerca",
          "a — há cerca",
          "há — à cerca",
          "a — acerca",
          "há cerca — a cerca"
        ],
        answer: 0,
        comment: "'Há vinte minutos' = tempo passado; 'acerca da produção' = sobre a produção.",
        tip: "'Há' (passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A observância dos prazos evita erros de interpretação.",
          "Os técnicos assistiram o seminário sobre referência temporal.",
          "Eles obedeceram todas as regras do manual.",
          "O agente preferiu anotar no caderno do que usar o DMC.",
          "A equipe informou os produtores sobre a data de referência."
        ],
        answer: 0,
        comment: "'Observância dos prazos' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos e nomes."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No primeiro parágrafo do Texto II, em \"Comparar dados de lugares diferentes\", o adjetivo \"diferentes\" concorda em número com",
        options: [
          "\"lugares\".",
          "\"dados\".",
          "\"sentido\".",
          "\"tempo\".",
          "\"soma\"."
        ],
        answer: 0,
        comment: "'Diferentes' está no plural para concordar com o substantivo 'lugares' ('lugares diferentes').",
        tip: "Adjetivo concorda com o substantivo a que se refere ('lugares diferentes')."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em um setor com 180 unidades visitadas, 70% eram estabelecimentos agropecuários recenseáveis e os demais eram unidades excluídas ou de lazer. Quantas unidades NÃO eram recenseáveis?",
        options: [
          "36.",
          "45.",
          "54.",
          "60.",
          "126."
        ],
        answer: 2,
        comment: "100% - 70% = 30%. 30% de 180 = 0,30 × 180 = 54 unidades.",
        tip: "10% de 180 = 18 → 30% = 3 × 18 = 54."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "Um produtor colheu 960 kg de feijão. Destinou 1/6 para consumo da família e vendeu 3/5 do que sobrou. Quantos quilogramas ainda permaneceram armazenados?",
        options: [
          "240 kg.",
          "280 kg.",
          "320 kg.",
          "360 kg.",
          "480 kg."
        ],
        answer: 2,
        comment: "Consumo: 1/6 de 960 = 160 kg → sobram 800 kg. Venda: 3/5 de 800 = 480 kg → permanecem 800 - 480 = 320 kg.",
        tip: "960 - 160 = 800 kg restantes; sobram 2/5 de 800 = 320 kg."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Para entrevistar 14 produtores, um recenseador levou 3 horas e 30 minutos. Mantendo o mesmo ritmo, quanto tempo levará para entrevistar 20 produtores?",
        options: [
          "4 horas.",
          "4 horas e 30 minutos.",
          "5 horas.",
          "5 horas e 30 minutos.",
          "6 horas."
        ],
        answer: 2,
        comment: "3h30min = 210 min → 210 / 14 = 15 min por entrevista. Para 20 entrevistas: 20 × 15 = 300 min = 5 horas.",
        tip: "15 minutos por entrevista × 20 = 300 minutos = 5 horas."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O triplo da quantidade de cabeças de gado de um sítio, diminuído de 18, é igual a 117. Quantas cabeças de gado há nesse sítio?",
        options: [
          "33.",
          "39.",
          "42.",
          "45.",
          "51."
        ],
        answer: 3,
        comment: "3x - 18 = 117 → 3x = 135 → x = 45.",
        tip: "117 + 18 = 135; 135 / 3 = 45."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Um sítio de subsistência tem 12.500 m² de área. Sabendo que 1 hectare equivale a 10.000 m², essa área corresponde a",
        options: [
          "0,125 ha.",
          "1,25 ha.",
          "12,5 ha.",
          "125 ha.",
          "1.250 ha."
        ],
        answer: 1,
        comment: "12.500 / 10.000 = 1,25 hectare.",
        tip: "Divida m² por 10.000 (ande 4 casas para a esquerda)."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Uma horta retangular mede 18 m de comprimento e 7,5 m de largura. A área dessa horta, em m², é",
        options: [
          "51 m².",
          "125 m².",
          "135 m².",
          "145 m².",
          "270 m²."
        ],
        answer: 2,
        comment: "18 × 7,5 = 9 × 15 = 135 m².",
        tip: "Dobre 7,5 (15) e divida 18 por 2 (9): 9 × 15 = 135 m²."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um tanque de peixes tem dimensões internas de 5 m × 3 m × 1,2 m. Quantos litros de água cabem totalmente nesse tanque (1 m³ = 1.000 L)?",
        options: [
          "12.000 litros.",
          "15.000 litros.",
          "16.500 litros.",
          "18.000 litros.",
          "20.000 litros."
        ],
        answer: 3,
        comment: "Volume = 5 × 3 × 1,2 = 15 × 1,2 = 18 m³ = 18.000 litros.",
        tip: "5 × 1,2 = 6; 6 × 3 = 18 m³ = 18.000 L."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Na feira, um agricultor vendeu 25 dúzias de ovos a R$ 14,00 a dúzia e gastou R$ 65,00 com transporte. Quanto sobrou?",
        options: [
          "R$ 265,00.",
          "R$ 275,00.",
          "R$ 285,00.",
          "R$ 295,00.",
          "R$ 305,00."
        ],
        answer: 2,
        comment: "25 × 14 = R$ 350,00. Sobra = 350 - 65 = R$ 285,00.",
        tip: "25 × 14 = (100 / 4) × 14 = 350; 350 - 65 = 285."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Gráficos e Porcentagem",
        stem: `Com base no gráfico de unidades levantadas por categoria: ${SVG_BAR_S11} o total de unidades levantadas no setor é igual a`,
        options: [
          "100.",
          "110.",
          "120.",
          "130.",
          "140."
        ],
        answer: 2,
        comment: "50 + 35 + 20 + 15 = 120 unidades.",
        tip: "(50 + 20) + (35 + 15) = 70 + 50 = 120."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "As quantidades de sacas colhidas em cinco parcelas foram: 22, 18, 30, 20 e 25. A média aritmética e a mediana desses cinco valores são, respectivamente,",
        options: [
          "23 e 22.",
          "23 e 25.",
          "22 e 23.",
          "24 e 22.",
          "23 e 20."
        ],
        answer: 0,
        comment: "Soma = 22 + 18 + 30 + 20 + 25 = 115 → Média = 115 / 5 = 23. Ordem crescente: 18, 20, [22], 25, 30 → Mediana = 22.",
        tip: "Ordene: 18, 20, 22, 25, 30 → mediana = 22; média = 115 / 5 = 23."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:50.000, a largura de uma propriedade mede 4,6 cm. Na realidade, essa largura corresponde a",
        options: [
          "2,3 km.",
          "4,6 km.",
          "9,2 km.",
          "23 km.",
          "46 km."
        ],
        answer: 0,
        comment: "4,6 × 50.000 = 230.000 cm = 2.300 m = 2,3 km.",
        tip: "Na escala 1:50.000, 1 cm = 0,5 km → metade de 4,6 = 2,3 km."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um bloco retangular tem 8 cm de comprimento, 5 cm de largura e 2 cm de altura. Seu volume, em cm³, é",
        options: [
          "15 cm³.",
          "40 cm³.",
          "80 cm³.",
          "132 cm³.",
          "160 cm³."
        ],
        answer: 2,
        comment: "8 × 5 × 2 = 80 cm³.",
        tip: "5 × 2 = 10; 10 × 8 = 80 cm³."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um setor com 95 estabelecimentos, a razão entre estabelecimentos de venda e de subsistência é de 3 para 2. Quantos são de subsistência?",
        options: [
          "19.",
          "38.",
          "45.",
          "57.",
          "76."
        ],
        answer: 1,
        comment: "Total de partes = 3 + 2 = 5. Cada parte = 95 / 5 = 19. Subsistência = 2 × 19 = 38.",
        tip: "95 / 5 = 19 por parte → subsistência = 2 × 19 = 38."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "MDC",
        stem: "Um produtor quer embalar 36 kg de feijão e 48 kg de arroz em pacotes iguais, cada um com o maior peso inteiro possível, sem misturar os produtos nem deixar sobras. Quantos pacotes serão formados ao todo?",
        options: [
          "7.",
          "9.",
          "12.",
          "14.",
          "24."
        ],
        answer: 0,
        comment: "MDC(36, 48) = 12 kg por pacote. Pacotes de feijão = 36 / 12 = 3; pacotes de arroz = 48 / 12 = 4. Total = 3 + 4 = 7 pacotes.",
        tip: "MDC = 12 kg por pacote → 3 + 4 = 7 pacotes no total."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Porcentagem Sucessiva",
        stem: "Um insumo de R$ 500,00 teve aumento de 10% e depois desconto de 20%. Qual o preço final?",
        options: [
          "R$ 440,00.",
          "R$ 450,00.",
          "R$ 460,00.",
          "R$ 470,00.",
          "R$ 480,00."
        ],
        answer: 0,
        comment: "500 × 1,10 = 550; 550 × 0,80 = R$ 440,00.",
        tip: "1,10 × 0,80 = 0,88 → 500 × 0,88 = 440."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Data e Período de Referência",
        stem: "De acordo com a página 51 da apostila, no 12º Censo Agropecuário (cuja coleta ocorre em 2027), a data de referência é __________ e o período de referência é __________.",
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
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Unidades Recenseadas no 12º Censo Agro",
        stem: "Conforme a página 51, no 12º Censo Agropecuário são recenseados",
        options: [
          "apenas os estabelecimentos agropecuários; lojas, escolas, hospitais, igrejas e unidades domiciliares (sem atividade agropecuária/florestal/aquícola) não fazem parte.",
          "todos os domicílios urbanos e rurais, mesmo sem produção.",
          "apenas estabelecimentos comerciais e bancos.",
          "somente propriedades com mais de 50 hectares.",
          "apenas igrejas e escolas rurais."
        ],
        answer: 0,
        comment: "Apenas os estabelecimentos agropecuários são recenseados (p. 51).",
        tip: "Censo Agro = apenas estabelecimentos agropecuários."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Produção de Subsistência",
        stem: "Segundo a apostila (p. 52), a produção de subsistência caracteriza-se por",
        options: [
          "voltar-se às necessidades vitais do produtor e de sua família (podendo haver venda ou troca eventual de excedentes), constituindo unidade recenseável.",
          "ser cultivada apenas por lazer e passatempo sem utilidade alimentar.",
          "ser excluída da coleta por não ter fins exclusivamente comerciais.",
          "exigir registro de empresa exportadora.",
          "ocorrer apenas em capitais."
        ],
        answer: 0,
        comment: "Subsistência atende às necessidades vitais da família (com eventual venda/troca) e é recenseável (p. 52).",
        tip: "Subsistência vital = recenseável."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Produção Exclusiva para Lazer / Passatempo",
        stem: "De acordo com as páginas 53 e 54, quando uma chácara ou quintal possui hortaliças, árvores frutíferas ou criação de animais exclusivamente para lazer, passatempo ou deleite dos moradores,",
        options: [
          "não configura estabelecimento agropecuário e não deve ser recenseada.",
          "deve ser recenseada como estabelecimento comercial.",
          "deve ser registrada como indústria rural.",
          "deve ser classificada como agrovila.",
          "deve ter sua área somada à da prefeitura."
        ],
        answer: 0,
        comment: "Produção exclusiva para lazer, passatempo ou deleite não é recenseável (p. 53–54).",
        tip: "Lazer / passatempo / deleite = NÃO recenseável."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Abordagem Inicial em Campo",
        stem: "Ao visitar uma unidade com pequena produção (p. 53), como o Recenseador define se ela é recenseável?",
        options: [
          "Aplicando o questionário de abordagem inicial junto ao responsável, sem decidir apenas pela aparência externa.",
          "Olhando por cima do muro e decidindo sozinho.",
          "Contando quantas árvores existem no quintal.",
          "Perguntando ao vizinho se o dono vende na feira.",
          "Ignorando qualquer propriedade menor que 5 hectares."
        ],
        answer: 0,
        comment: "A definição ocorre pelo questionário de abordagem inicial, nunca por julgamento visual (p. 53).",
        tip: "Questionário de abordagem inicial = define se é recenseável."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Atividades e Locais Excluídos",
        stem: "Qual das opções abaixo reúne APENAS casos excluídos da coleta do 12º Censo Agropecuário (p. 54)?",
        options: [
          "Criação de cães/gatos/pássaros domésticos, animais de laboratório/vacinas, estações experimentais, hortos, hotéis-fazenda, conventos, hospitais, escolas profissionalizantes e prisões.",
          "Hidroponia urbana, apicultura comercial e pesque-pague com criação e engorda.",
          "Sítios de subsistência, assentamentos rurais e lavouras permanentes.",
          "Produtores sem área em vazantes e extrativistas florestais.",
          "Criação de bovinos, suínos e aves para venda ou consumo."
        ],
        answer: 0,
        comment: "Todos os itens da alternativa A constam na lista de exclusões da página 54.",
        tip: "Pets, laboratório/vacinas, estação experimental, horto, hotel-fazenda, convento, hospital, escola profissionalizante e prisão = excluídos."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Conceito de Estabelecimento Agropecuário",
        stem: "De acordo com a página 55, o estabelecimento agropecuário é toda unidade de produção/exploração dedicada total ou parcialmente a atividades agropecuárias, florestais e aquícolas, independentemente de",
        options: [
          "seu tamanho, sua forma jurídica, sua localização (área rural ou urbana) ou do valor da produção.",
          "ter atividade produtiva ou apenas lazer.",
          "estar localizada no território nacional.",
          "ter ou não relação com agropecuária, floresta ou aquicultura.",
          "ser uma prisão ou hospital."
        ],
        answer: 0,
        comment: "Independe de tamanho, forma jurídica, localização (rural/urbana) ou valor da produção (p. 55).",
        tip: "Independe de: tamanho, forma jurídica, rural/urbano e valor da produção."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Lavoura Temporária, Permanente e Hidroponia",
        stem: "Sobre os tipos de cultivo mencionados nas páginas 55 e 56, assinale a alternativa correta.",
        options: [
          "Lavoura temporária exige novo plantio após a colheita (ex.: milho, feijão, arroz, soja); lavoura permanente dura muitos anos sem novo plantio (ex.: café, laranja, uva); e hidroponia é cultivo recenseável.",
          "Lavoura temporária inclui café e laranja.",
          "Lavoura permanente inclui milho e soja.",
          "Hidroponia é excluída da coleta.",
          "Apenas cultivos em solo argiloso são recenseados."
        ],
        answer: 0,
        comment: "Definições e exemplos exatos das páginas 55 e 56.",
        tip: "Temporária = replanta; Permanente = dura anos; Hidroponia = recenseável."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Pesque-Pague",
        stem: "Segundo a página 56, um pesque-pague é considerado estabelecimento agropecuário",
        options: [
          "quando nele houver criação e engorda de peixes (não sendo considerado se houver apenas compra de peixes já criados).",
          "sempre, mesmo que apenas compre peixes prontos para revenda imediata.",
          "nunca, pois pesca recreativa é sempre excluída.",
          "apenas se tiver mais de 100 hectares.",
          "somente em áreas urbanas."
        ],
        answer: 0,
        comment: "Pesque-pague entra se houver criação e engorda; não entra se houver apenas compra de peixes criados (p. 56).",
        tip: "Pesque-pague com criação e engorda = sim; só compra de peixe criado = não."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Conforme as páginas 57 e 58, são considerados \"produtores sem área\" e devem responder ao questionário:",
        options: [
          "produtores que utilizam recursos naturais ou áreas temporárias sem posse permanente (apicultor em terras de terceiros, extrativista, criador em beira de estrada, produtor em vazante) e produtores que atuaram em 2026 em terras arrendadas/comodato/parceria e saíram antes de 31/12/2026.",
          "apenas donos de grandes fazendas com escritura definitiva.",
          "apenas moradores de condomínios urbanos sem atividade rural.",
          "apenas hotéis-fazenda.",
          "ninguém, pois sem área não há questionário."
        ],
        answer: 0,
        comment: "As páginas 57 e 58 descrevem exatamente esses casos de produtores sem área.",
        tip: "Produtor sem área responde ao questionário sobre sua produção."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel e Indústrias",
        stem: "Sobre boitel e estabelecimentos de indústrias (p. 59), assinale a alternativa correta.",
        options: [
          "O boitel só é estabelecimento se tiver animais próprios ou outra atividade agropecuária (animais de terceiros contam nos respectivos donos); na indústria, investiga-se somente a parte agropecuária/florestal/aquícola.",
          "No boitel, animais de terceiros são contados como próprios do boitel.",
          "Na indústria, toda a produção fabril é lançada no Censo Agropecuário.",
          "Boitel nunca é recenseado.",
          "Indústrias com plantio próprio são excluídas."
        ],
        answer: 0,
        comment: "Regras exatas da página 59.",
        tip: "Boitel: terceiros vão para o dono. Indústria: só a parte agro/florestal/aquícola."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "De acordo com a página 60, uma única propriedade rural pode corresponder a mais de um estabelecimento agropecuário quando",
        options: [
          "produtores distintos exploram partes separadas dessa propriedade, cada qual com gestão e produção próprias.",
          "o proprietário possui apenas uma casa de veraneio.",
          "a fazenda é cortada por um córrego.",
          "há criação de cães e gatos.",
          "a propriedade tem menos de 10 hectares."
        ],
        answer: 0,
        comment: "Explorações autônomas por diferentes produtores em partes distintas da mesma propriedade geram estabelecimentos diferentes (p. 60).",
        tip: "Produtores distintos com produções próprias = estabelecimentos separados."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Sede vs. Maior Parte das Terras",
        stem: "Quando um estabelecimento contínuo possui Sede em um setor/município e a maior parte das terras em outro (p. 61), prevalece",
        options: [
          "o setor/município onde está localizada a Sede.",
          "o setor/município onde está a maior parte das terras.",
          "a divisão ao meio entre ambos.",
          "o município mais populoso.",
          "a capital do estado."
        ],
        answer: 0,
        comment: "A Sede prevalece sempre que existir na área do estabelecimento (p. 61).",
        tip: "1º = Sede | 2º (sem Sede) = Maior parte das terras."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas",
        stem: "Rios, estradas e ferrovias que atravessam um estabelecimento agropecuário (p. 62)",
        options: [
          "não caracterizam descontinuidade da área.",
          "obrigam a abrir dois estabelecimentos distintos.",
          "impedem a coleta de dados.",
          "transformam a área em produtor sem área.",
          "exigem dois questionários iguais."
        ],
        answer: 0,
        comment: "Rios, estradas e ferrovias não geram descontinuidade (p. 62).",
        tip: "Rio, estrada ou ferrovia cortando a propriedade NÃO divide o estabelecimento."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Em caso de disputa judicial (litígio) sobre um estabelecimento agropecuário (p. 65), recenseia-se considerando como produtor",
        options: [
          "quem era responsável economicamente pela exploração na data de referência (31/12/2026).",
          "o juiz do processo.",
          "o advogado mais antigo.",
          "nenhuma pessoa.",
          "o prefeito."
        ],
        answer: 0,
        comment: "Litígio = responsável economicamente pela exploração em 31/12/2026 (p. 65).",
        tip: "Litígio = responsável econômico em 31/12/2026."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "Estabelecimentos sem produção em 2026 por terem apenas pés novos ou por perda climática (p. 65–66)",
        options: [
          "devem ser recenseados, registrando-se o motivo no campo Observações do DMC.",
          "são excluídos da lista prévia.",
          "são tratados como unidades de lazer.",
          "não respondem ao questionário.",
          "são transferidos para outro município."
        ],
        answer: 0,
        comment: "Recenseia-se e anota-se o motivo em Observações do DMC (p. 66).",
        tip: "Sem produção por pés novos ou clima = recenseia + Observações no DMC."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária",
        stem: "Na exploração comunitária (p. 66), preenche-se 1 questionário para toda a área quando a produção é __________, e 1 questionário por família quando a produção é __________.",
        options: [
          "coletiva — individual.",
          "individual — coletiva.",
          "urbana — rural.",
          "permanente — temporária.",
          "florestal — aquícola."
        ],
        answer: 0,
        comment: "Coletiva = 1 questionário; Individual = 1 por família (p. 66).",
        tip: "Coletiva = 1 | Individual = 1 por família."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "IBGE e Rede Nacional",
        stem: "A rede nacional permanente do IBGE (p. 5) é formada por",
        options: [
          "27 Superintendências Estaduais (26 nas capitais e 1 no DF) e 566 Agências municipais.",
          "26 Superintendências e 5.569 Agências.",
          "5 Superintendências e 645 Agências.",
          "27 Postos Censitários e 566 Distritos.",
          "566 Superintendências e 27 Agências."
        ],
        answer: 0,
        comment: "27 SES + 566 Agências municipais (p. 5).",
        tip: "27 SES + 566 Agências."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Censitária",
        stem: "No Posto Censitário (p. 14–16), o profissional que gere o posto e tem o ACR subordinado a ele é o",
        options: [
          "Assistente Operacional Regional (AOR).",
          "Agente Censitário Supervisor (ACS).",
          "Recenseador.",
          "Agente Censitário de Informática (ACI).",
          "Agente Censitário Administrativo (ACA)."
        ],
        answer: 0,
        comment: "AOR gere o Posto Censitário e tem o ACR subordinado a ele (p. 14–16).",
        tip: "AOR → ACR → ACS → Recenseador."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — MME e DMC",
        stem: "O Mapa Municipal Estatístico (MME) fica fixado no posto para localizar o setor no município, enquanto a lista prévia de endereços e o questionário eletrônico ficam no",
        options: [
          "DMC (Dispositivo Móvel de Coleta).",
          "verso do crachá.",
          "cartório municipal.",
          "jornal local.",
          "mapa rodoviário estadual."
        ],
        answer: 0,
        comment: "Lista prévia e questionário eletrônico estão no DMC (p. 21).",
        tip: "DMC = Dispositivo Móvel de Coleta."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor",
        stem: "Se o Ponto Inicial previsto no Descritivo do Setor não for de fácil acesso (p. 28), o Recenseador deve",
        options: [
          "adotar outro ponto de mais fácil acesso e comunicar sempre o Supervisor.",
          "alterar os limites externos do setor.",
          "deixar o setor sem coleta.",
          "invadir o setor vizinho.",
          "apagar o descritivo."
        ],
        answer: 0,
        comment: "Pode adotar outro ponto de mais fácil acesso, comunicando sempre o Supervisor (p. 28).",
        tip: "Troca de ponto inicial = comunique sempre o Supervisor."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Perímetro Inalterável",
        stem: "Diante de qualquer inconsistência nos limites do setor encontrada em campo (p. 30), o Recenseador",
        options: [
          "não pode alterar o perímetro em hipótese alguma, devendo comunicar imediatamente a supervisão.",
          "deve redesenhar o perímetro no DMC.",
          "deve excluir os estabelecimentos próximos.",
          "deve coletar o setor vizinho.",
          "deve encerrar o trabalho sem avisar."
        ],
        answer: 0,
        comment: "Perímetro do setor é inalterável pelo recenseador (p. 30).",
        tip: "NUNCA altere o perímetro do setor."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa",
        stem: "De acordo com as páginas 32 e 33, quantos municípios e quantos distritos existem no Brasil?",
        options: [
          "5.569 municípios e 10.744 distritos.",
          "5.570 municípios e 645 distritos.",
          "27 municípios e 566 distritos.",
          "10.744 municípios e 5.569 distritos.",
          "645 municípios e 27 distritos."
        ],
        answer: 0,
        comment: "5.569 municípios e 10.744 distritos (p. 32–33).",
        tip: "5.569 Municípios | 10.744 Distritos | ~645 Subdistritos."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo",
        stem: "A ordem correta dos elementos no geocódigo do setor censitário (p. 34) é",
        options: [
          "Estado, Município, Distrito, Subdistrito e Setor.",
          "Setor, Subdistrito, Distrito, Município e Estado.",
          "Município, Estado, Distrito, Subdistrito e Setor.",
          "Estado, Distrito, Município, Subdistrito e Setor.",
          "Região, Estado, Município, Distrito e Setor."
        ],
        answer: 0,
        comment: "Estado → Município → Distrito → Subdistrito → Setor (p. 34).",
        tip: "UF → Município → Distrito → Subdistrito → Setor."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Situação — Aglomerado Rural",
        stem: "No aglomerado rural (p. 36), os domicílios estão distantes entre si não mais que 50 metros e separados das cidades/vilas por",
        options: [
          "mais de 1 km.",
          "menos de 100 metros.",
          "menos de 500 metros.",
          "exatamente 200 metros.",
          "zero metro."
        ],
        answer: 0,
        comment: "<= 50 m entre casas e > 1 km da franja urbana (p. 36).",
        tip: "Aglomerado rural: <= 50 m e > 1 km."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Critérios",
        stem: "Agrupamento Indígena/Quilombola exigem __________ indivíduos, enquanto Agrovila exige mais de __________ domicílios associados a Projetos de Assentamento (p. 37–38).",
        options: [
          "15 ou mais — 50.",
          "50 ou mais — 15.",
          "100 ou mais — 10.",
          "5 ou mais — 500.",
          "30 ou mais — 30."
        ],
        answer: 0,
        comment: "15+ indivíduos para indígena/quilombola; > 50 domicílios para agrovila (p. 37–38).",
        tip: "15+ e > 50."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs e AIOs",
        stem: "Quando um setor pertence a uma Área de Interesse Operacional (AIO) de PCTs (p. 41),",
        options: [
          "o DMC carrega a área no mapa e ativa perguntas específicas automaticamente.",
          "o setor é excluído.",
          "não se aplica questionário.",
          "o sigilo estatístico é suspenso.",
          "o recenseador ignora a AIO."
        ],
        answer: 0,
        comment: "AIO = perguntas específicas automáticas no DMC (p. 41).",
        tip: "AIO = perguntas automáticas no DMC."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE e Sigilo",
        stem: "Por força do sigilo estatístico (p. 47), no ponto de referência rural",
        options: [
          "nunca se deve incluir nome ou apelido de moradores ou proprietários.",
          "deve-se colocar sempre o nome completo do dono.",
          "deve-se colocar o CPF do produtor.",
          "deve-se deixar em branco mesmo sem número.",
          "deve-se escrever apenas 'zona rural'."
        ],
        answer: 0,
        comment: "Proibido identificar pessoas no endereço ou ponto de referência (p. 47).",
        tip: "Nunca coloque nome de pessoa no endereço."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas",
        stem: "Em áreas rurais, a captura de coordenadas geográficas (p. 49–50) deve ser feita",
        options: [
          "manualmente, preferencialmente na entrada da sede do estabelecimento.",
          "de dentro de um ônibus na rodovia.",
          "na praça central da capital.",
          "sem conferir no mapa.",
          "apenas em áreas urbanas."
        ],
        answer: 0,
        comment: "Captura manual na entrada da sede (p. 50).",
        tip: "Rural = captura manual na entrada da sede."
      },
      {
        num: 60,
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
        comment: "FAO e Pronaf são citados expressamente na página 10.",
        tip: "FAO + Pronaf."
      }
    ]
  });
})();
