/**
 * AProve — Simulado 18 Completo (26/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S18 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Casos especiais levantados por tipo">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Casos Especiais Registrados no Município</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">15</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">30</text>
        <rect x="86" y="88" width="52" height="80" rx="4" fill="#1D5FD1"/><text x="112" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">20</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Partilha</text>
        <rect x="176" y="116" width="52" height="52" rx="4" fill="#0F2D52"/><text x="202" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">13</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Litígio</text>
        <rect x="266" y="68" width="52" height="100" rx="4" fill="#1D5FD1"/><text x="292" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">25</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Pés novos</text>
        <rect x="356" y="100" width="52" height="68" rx="4" fill="#10B981"/><text x="382" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">17</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Clima</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 18,
    title: "Simulado 18",
    date: "26/12/2026",
    focus: "Sucessão, Partilha, Litígio e Estabelecimentos Sem Produção + Média/Mediana",
    texts: {
      T1: {
        title: "Quando a terra passa por partilha ou enfrenta um ano sem colheita",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "A realidade do campo inclui situações delicadas que vão além da rotina comum de plantio e colheita. Muitas propriedades passam por processos de sucessão familiar após o falecimento do antigo responsável, enquanto outras enfrentam disputas judiciais pela posse ou administração da terra.",
          "Nos casos de partilha, o modo como a família organiza o trabalho define o registro estatístico. Quando há consenso entre os herdeiros para manter a exploração conjunta, tudo é registrado como um único estabelecimento. Já quando cada herdeiro ocupa e explora separadamente a sua parte, cada parcela autônoma passa a constituir um estabelecimento distinto. Se houver litígio judicial, considera-se responsável quem exercia a gestão econômica da exploração na data de referência.",
          "Outra situação frequente ocorre quando um estabelecimento não teve nenhuma colheita durante o ano — seja porque foram plantadas mudas jovens que ainda não atingiram idade produtiva, seja porque uma seca severa ou geada destruiu a lavoura.",
          "Mesmo sem colheita no período, essas unidades continuam fazendo parte da estrutura produtiva do país e devem ser registradas normalmente, com a devida anotação do motivo nas observações."
        ]
      },
      T2: {
        title: "Média e mediana: duas formas de resumir um conjunto de números",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Quando analisamos uma lista de resultados — como a produção de vários sítios ou o tempo gasto em diferentes visitas —, costuma-se buscar um único valor que represente o conjunto.",
          "A média aritmética é obtida somando todos os valores e dividindo o total pela quantidade de elementos. Ela leva em conta cada número da lista, mas pode ser puxada para cima ou para baixo se houver um valor muito fora do padrão.",
          "Já a mediana corresponde ao termo exatamente central depois que os números são colocados em ordem crescente ou decrescente. Por depender apenas da posição central, ela resiste melhor a valores extremos e oferece uma visão equilibrada do grupo."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o segundo parágrafo do Texto I, em um processo de partilha familiar, a propriedade é registrada como um único estabelecimento quando",
        options: [
          "há consenso entre os herdeiros para manter a exploração conjunta.",
          "cada herdeiro ocupa e explora separadamente a sua própria parcela.",
          "existe litígio judicial sem nenhum responsável econômico.",
          "a propriedade não teve colheita por causa de geada.",
          "o juiz assume a administração da lavoura."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma literalmente que, quando há consenso entre os herdeiros para manter a exploração conjunta, tudo é registrado como um único estabelecimento.",
        tip: "Localize no 2º parágrafo a condição para 1 único estabelecimento na partilha."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de explicar os casos em que um estabelecimento não teve colheita por mudas jovens ou perda climática (parágrafo 3), o autor",
        options: [
          "conclui que essas unidades continuam integrando a estrutura produtiva e devem ser registradas com anotação do motivo nas observações.",
          "afirma que propriedades atingidas por seca devem ser excluídas das estatísticas.",
          "critica o plantio de mudas jovens que demoram a produzir.",
          "descreve os trâmites jurídicos de inventários em cartório.",
          "nega que fatores climáticos afetem a produção agrícola."
        ],
        answer: 0,
        comment: "O quarto parágrafo conclui o texto exatamente com essa orientação de registro e anotação nas observações.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No último parágrafo do Texto I, em \"Mesmo sem colheita no período, essas unidades continuam fazendo parte da estrutura produtiva\", a expressão \"essas unidades\" retoma",
        options: [
          "os estabelecimentos com mudas jovens ainda improdutivas ou com lavoura destruída por seca/geada, citados no terceiro parágrafo.",
          "apenas as propriedades em disputa judicial.",
          "os cartórios de registro de imóveis.",
          "as geadas e secas severas.",
          "os herdeiros em consenso."
        ],
        answer: 0,
        comment: "'Essas unidades' retoma os estabelecimentos sem colheita descritos no terceiro parágrafo.",
        tip: "'Essas unidades' remete ao tema do parágrafo imediatamente anterior."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, a estrutura \"seja porque... seja porque...\" expressa ideia de",
        options: [
          "alternância de causas / motivos possíveis.",
          "conclusão lógica.",
          "finalidade.",
          "condição negativa.",
          "comparação de superioridade."
        ],
        answer: 0,
        comment: "'Seja... seja...' apresenta duas possibilidades/alternativas causais para a ausência de colheita.",
        tip: "'Seja... seja...' indica alternância."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, o substantivo \"litígio\" (em \"Se houver litígio judicial\") tem sentido equivalente a",
        options: [
          "disputa / conflito.",
          "acordo.",
          "consenso.",
          "colheita.",
          "irrigação."
        ],
        answer: 0,
        comment: "'Litígio' significa contenda, disputa ou conflito judicial.",
        tip: "Note o contraste com 'consenso' no mesmo parágrafo."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "As mudas jovens ainda não atingiram a idade produtiva, mas pertencem à estrutura rural.",
          "O técnico foi à pé até a parcela atingida pela geada.",
          "Não houve referência à nenhuma disputa judicial.",
          "O aviso foi entregue à ele no posto.",
          "A colheita começa à partir do próximo ano."
        ],
        answer: 0,
        comment: "'Pertencem à estrutura rural' reúne preposição 'a' + artigo feminino 'a' ('a estrutura'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'pertencem ao conjunto rural' → no feminino, 'à estrutura rural'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "Muitas propriedades rurais, passam por processos de sucessão familiar.",
          "Nos casos de partilha, o modo como a família organiza o trabalho define o registro.",
          "A seca severa ou a geada, destruiu a lavoura daquele ano.",
          "Os herdeiros da propriedade, mantiveram a exploração conjunta.",
          "As unidades sem colheita no período, continuam fazendo parte da pesquisa."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial deslocado ('Nos casos de partilha'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem propriedades que não tiveram colheita por perda climática.",
          "Fazem dois anos que aquela lavoura de café foi plantada.",
          "Houveram disputas judiciais entre os herdeiros da fazenda.",
          "Falta anotações sobre o motivo da ausência de produção.",
          "Devem haver poucos casos de litígio nesse setor."
        ],
        answer: 0,
        comment: "'Existem propriedades' concorda com o sujeito plural. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam anotações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o terceiro parágrafo do Texto II, uma vantagem da mediana em relação à média aritmética é que ela",
        options: [
          "resiste melhor a valores extremos por depender apenas da posição central após a ordenação.",
          "dispensa colocar os números em ordem crescente ou decrescente.",
          "exige somar todos os números e multiplicar pelo total de itens.",
          "muda drasticamente sempre que há um único valor muito alto.",
          "só pode ser calculada quando todos os números são iguais."
        ],
        answer: 0,
        comment: "O terceiro parágrafo explica que a mediana depende da posição central (após ordenação) e resiste melhor a valores extremos.",
        tip: "Mediana = termo central após ordenar; não sofre distorção forte por valores extremos."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "média aritmética e mediana são medidas diferentes para resumir dados, cada uma com características próprias de cálculo e sensibilidade.",
          "a mediana é calculada dividindo a soma dos valores pelo número de elementos.",
          "a média aritmética nunca sofre influência de valores fora do padrão.",
          "não é necessário ordenar os dados para encontrar a mediana.",
          "resumir conjuntos numéricos impede analisar resultados."
        ],
        answer: 0,
        comment: "Os três parágrafos apresentam e comparam média aritmética e mediana.",
        tip: "Busque a síntese fiel aos três parágrafos do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No terceiro parágrafo do Texto II, em \"Já a mediana corresponde ao termo exatamente central\", o vocábulo \"Já\" estabelece",
        options: [
          "contraste / contraposição entre mediana e média aritmética.",
          "tempo passado.",
          "causa exclusiva.",
          "finalidade.",
          "condição negativa."
        ],
        answer: 0,
        comment: "'Já' contrapõe a definição de mediana à definição de média aritmética apresentada no parágrafo anterior.",
        tip: "'Já' no início da oração contrapõe conceitos."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "aritmética — números — possível",
          "média — vôo — prática",
          "cálculo — idéia — técnico",
          "público — crêem — órgão",
          "posição — dêem — saude"
        ],
        answer: 0,
        comment: "'Aritmética' e 'números' são proparoxítonas; 'possível' é paroxítona em 'l'. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('aritmética', 'números') são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A revisão começou _______ vinte minutos e trata _______ diferença entre média e mediana.\"",
        options: [
          "há — acerca da",
          "a — há cerca da",
          "há — à cerca da",
          "a — acerca da",
          "há cerca — a cerca da"
        ],
        answer: 0,
        comment: "'Há vinte minutos' = tempo passado; 'acerca da diferença' = sobre a diferença.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A ordenação dos dados ajuda na identificação da mediana.",
          "Os alunos assistiram a aula sobre medidas centrais.",
          "Eles obedeceram todas as etapas do cálculo.",
          "O estudante preferiu calcular a média do que ordenar a lista.",
          "A equipe informou os colegas sobre o resultado."
        ],
        answer: 0,
        comment: "'Ajuda na identificação' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No último parágrafo do Texto II, em \"oferece uma visão equilibrada do grupo\", o vocábulo \"equilibrada\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Equilibrada' qualifica o substantivo 'visão', sendo um adjetivo.",
        tip: "Palavra que qualifica substantivo ('visão equilibrada') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Média Aritmética e Mediana",
        stem: "As produções em sacas de seis estabelecimentos foram: 12, 18, 15, 24, 15 e 36. A média aritmética e a mediana dessas seis produções são, respectivamente,",
        options: [
          "20 e 16,5.",
          "20 e 15.",
          "18 e 16,5.",
          "20 e 18.",
          "21 e 16,5."
        ],
        answer: 0,
        comment: "Soma = 12 + 18 + 15 + 24 + 15 + 36 = 120 → Média = 120 / 6 = 20. Ordem crescente: 12, 15, [15, 18], 24, 36 → Mediana = (15 + 18) / 2 = 16,5.",
        tip: "Com 6 valores ordenados (12, 15, 15, 18, 24, 36), a mediana é a média entre 15 e 18 = 16,5."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Média Ponderada / Aritmética",
        stem: "A média aritmética de quatro números é 25. Se retirarmos o número 40 desse grupo, qual será a nova média aritmética dos três números restantes?",
        options: [
          "15.",
          "18.",
          "20.",
          "22.",
          "25."
        ],
        answer: 2,
        comment: "Soma dos 4 = 4 × 25 = 100. Retirando 40: soma dos 3 = 60. Nova média = 60 / 3 = 20.",
        tip: "Soma inicial = 4 × 25 = 100; 100 - 40 = 60; 60 / 3 = 20."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Mediana",
        stem: "Os tempos em minutos gastos por um agente em sete entrevistas foram: 28, 35, 22, 40, 30, 25 e 32. Qual é a mediana desses tempos?",
        options: [
          "28 min.",
          "30 min.",
          "31 min.",
          "32 min.",
          "35 min."
        ],
        answer: 1,
        comment: "Ordem crescente: 22, 25, 28, [30], 32, 35, 40 → Termo central (4º) = 30 minutos.",
        tip: "Ordene: 22, 25, 28, 30, 32, 35, 40 → termo central = 30."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em um município com 260 estabelecimentos, 15% não tiveram colheita em 2026 por perda climática ou pés novos. Quantos estabelecimentos tiveram colheita normalmente?",
        options: [
          "39.",
          "195.",
          "211.",
          "221.",
          "234."
        ],
        answer: 3,
        comment: "15% de 260 = 26 + 13 = 39 sem colheita. Com colheita: 260 - 39 = 221.",
        tip: "10% = 26; 5% = 13 → 39 sem colheita; 260 - 39 = 221."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "Uma herança de 900 hectares foi dividida: 1/3 ficou com o primeiro herdeiro e, do restante, 2/5 ficaram com o segundo herdeiro. Quantos hectares couberam ao terceiro herdeiro (o que sobrou)?",
        options: [
          "240 ha.",
          "300 ha.",
          "360 ha.",
          "420 ha.",
          "480 ha."
        ],
        answer: 2,
        comment: "1º herdeiro: 1/3 de 900 = 300 ha → restam 600 ha. 2º herdeiro: 2/5 de 600 = 240 ha → sobram 600 - 240 = 360 ha.",
        tip: "900 - 300 = 600 ha restantes; sobram 3/5 de 600 = 360 ha."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Um agente visita 15 estabelecimentos em 3 horas. Mantendo o mesmo ritmo, quantos estabelecimentos visitará em 8 horas?",
        options: [
          "30.",
          "35.",
          "40.",
          "45.",
          "50."
        ],
        answer: 2,
        comment: "15 / 3 = 5 por hora → 8 × 5 = 40 estabelecimentos.",
        tip: "5 por hora × 8 horas = 40."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O triplo de um número diminuído de 11 é igual a 64. Qual é esse número?",
        options: [
          "18.",
          "21.",
          "25.",
          "27.",
          "32."
        ],
        answer: 2,
        comment: "3x - 11 = 64 → 3x = 75 → x = 25.",
        tip: "64 + 11 = 75; 75 / 3 = 25."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma área de 4,8 km² corresponde, em hectares (1 km² = 100 ha), a",
        options: [
          "48 ha.",
          "480 ha.",
          "4.800 ha.",
          "48.000 ha.",
          "0,48 ha."
        ],
        answer: 1,
        comment: "4,8 × 100 = 480 hectares.",
        tip: "Multiplique km² por 100."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um terreno retangular tem 70 m de comprimento e 35 m de largura. Sua área, em m², é",
        options: [
          "210 m².",
          "1.225 m².",
          "2.100 m².",
          "2.450 m².",
          "4.900 m²."
        ],
        answer: 3,
        comment: "70 × 35 = 2.450 m².",
        tip: "7 × 35 = 245 → 70 × 35 = 2.450 m²."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um tanque tem 14.500 litros de água. Em metros cúbicos (1 m³ = 1.000 L), esse volume é",
        options: [
          "1,45 m³.",
          "14,5 m³.",
          "145 m³.",
          "1.450 m³.",
          "0,145 m³."
        ],
        answer: 1,
        comment: "14.500 / 1.000 = 14,5 m³.",
        tip: "Divida litros por 1.000."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Totalização",
        stem: `Com base no gráfico de casos especiais registrados no município: ${SVG_BAR_S18} qual foi o total de casos registrados?`,
        options: [
          "65.",
          "70.",
          "75.",
          "80.",
          "85."
        ],
        answer: 2,
        comment: "20 + 13 + 25 + 17 = 75 casos.",
        tip: "(13 + 17) + (20 + 25) = 30 + 45 = 75."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Três herdeiros dividiram igualmente uma despesa de R$ 825,00. Quanto cada um pagou?",
        options: [
          "R$ 265,00.",
          "R$ 270,00.",
          "R$ 275,00.",
          "R$ 280,00.",
          "R$ 285,00."
        ],
        answer: 2,
        comment: "825 / 3 = R$ 275,00.",
        tip: "600 / 3 = 200; 225 / 3 = 75 → R$ 275,00."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:50.000, a distância entre duas sedes é de 11 cm. Na realidade, essa distância é",
        options: [
          "2,2 km.",
          "5,5 km.",
          "11 km.",
          "22 km.",
          "55 km."
        ],
        answer: 1,
        comment: "11 × 50.000 = 550.000 cm = 5.500 m = 5,5 km.",
        tip: "Na escala 1:50.000, 1 cm = 0,5 km → metade de 11 = 5,5 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um cubo tem aresta de 7 cm. A área de uma única face desse cubo é",
        options: [
          "14 cm².",
          "28 cm².",
          "49 cm².",
          "294 cm².",
          "343 cm³."
        ],
        answer: 2,
        comment: "Área de uma face = 7² = 49 cm².",
        tip: "Leia com atenção: pede a área de UMA face (49 cm²), não das 6 faces (294 cm²) nem o volume (343 cm³)."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um distrito com 80 propriedades, a razão entre estabelecimentos com produção em 2026 e estabelecimentos sem produção (pés novos/clima) é de 7 para 1. Quantos não tiveram produção?",
        options: [
          "8.",
          "10.",
          "12.",
          "15.",
          "70."
        ],
        answer: 1,
        comment: "Total de partes = 7 + 1 = 8. Cada parte = 80 / 8 = 10. Sem produção = 1 × 10 = 10.",
        tip: "80 / 8 = 10."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão e Partilha com Consenso",
        stem: "De acordo com a página 65 da apostila, quando um estabelecimento agropecuário encontra-se em processo de sucessão ou partilha e há consenso entre os herdeiros,",
        options: [
          "recenseia-se como um único estabelecimento, cabendo ao inventariante, ao representante legal ou ao condômino responsável prestar as informações.",
          "abre-se um questionário separado para cada herdeiro.",
          "o estabelecimento é excluído da coleta.",
          "registra-se como unidade de lazer.",
          "aguarda-se o fim do inventário sem entrevistar."
        ],
        answer: 0,
        comment: "Página 65.",
        tip: "Partilha com consenso = 1 estabelecimento."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Partilha com Exploração Separada por Herdeiro",
        stem: "Na partilha de um imóvel rural, quando cada herdeiro ocupa e explora separadamente uma parte do terreno (p. 65),",
        options: [
          "cada parte ocupada e explorada por cada herdeiro constitui um estabelecimento agropecuário diferente.",
          "todos respondem em um único questionário.",
          "nenhum herdeiro é entrevistado.",
          "apenas o mais velho responde.",
          "trata-se como produtor sem área."
        ],
        answer: 0,
        comment: "Página 65.",
        tip: "Exploração separada por herdeiro = estabelecimentos diferentes."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Litígio Judicial",
        stem: "Quando houver disputa judicial (litígio) envolvendo um estabelecimento agropecuário (p. 65), o Recenseador deve recenseá-lo considerando como produtor",
        options: [
          "a pessoa que, na data de referência (31/12/2026), era responsável economicamente pela exploração.",
          "o juiz titular do processo.",
          "o advogado de acusação.",
          "nenhuma pessoa.",
          "o prefeito municipal."
        ],
        answer: 0,
        comment: "Página 65.",
        tip: "Litígio = responsável econômico em 31/12/2026."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção — Pés Novos",
        stem: "Segundo as páginas 65 e 66, um estabelecimento que plantou mudas de café ou laranja ainda não produtivas (pés novos), sem ter colhido nada em 2026,",
        options: [
          "deve ser recenseado normalmente, anotando-se o motivo da ausência de produção no campo Observações do DMC.",
          "deve ser excluído da lista prévia.",
          "deve ser classificado como unidade de lazer.",
          "deve ter colheita inventada no questionário.",
          "deve ser ignorado."
        ],
        answer: 0,
        comment: "Página 66.",
        tip: "Pés novos = recenseia + anota em Observações do DMC."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção — Razões Climáticas",
        stem: "Quando um estabelecimento perdeu toda a produção de 2026 por razões climáticas como seca ou geada (p. 65–66), o Recenseador deve",
        options: [
          "recenseá-lo normalmente e registrar o motivo no campo Observações do DMC.",
          "excluí-lo do censo por não ter produção.",
          "registrá-lo como hotel-fazenda.",
          "transferi-lo para outro município.",
          "pular a visita."
        ],
        answer: 0,
        comment: "Página 66.",
        tip: "Perda climática = recenseia + anota em Observações do DMC."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária — Coletiva vs. Individual",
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
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede vs. Maior Parte das Terras",
        stem: "Um estabelecimento contínuo abrange terras em dois municípios: havendo Sede, prevalece o município da Sede; sem Sede, prevalece (p. 61)",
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
        num: 39,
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
        num: 40,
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
        num: 43,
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
        num: 44,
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
