/**
 * AProve — Simulado 16 Completo (24/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S16 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Volume de água armazenado por tanque em litros">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Capacidade dos Reservatórios por Unidade (Litros)</text>
        <line x1="58" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="58" y1="35" x2="58" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="50" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="50" y="112" text-anchor="end" font-size="11" fill="#64748B">2.500</text>
        <text x="50" y="52" text-anchor="end" font-size="11" fill="#64748B">5.000</text>
        <rect x="88" y="60" width="52" height="108" rx="4" fill="#1D5FD1"/><text x="114" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">4.500</text><text x="114" y="186" text-anchor="middle" font-size="11" fill="#334155">Unid. 01</text>
        <rect x="178" y="96" width="52" height="72" rx="4" fill="#0F2D52"/><text x="204" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">3.000</text><text x="204" y="186" text-anchor="middle" font-size="11" fill="#334155">Unid. 02</text>
        <rect x="268" y="72" width="52" height="96" rx="4" fill="#1D5FD1"/><text x="294" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">4.000</text><text x="294" y="186" text-anchor="middle" font-size="11" fill="#334155">Unid. 03</text>
        <rect x="358" y="108" width="52" height="60" rx="4" fill="#10B981"/><text x="384" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">2.500</text><text x="384" y="186" text-anchor="middle" font-size="11" fill="#334155">Unid. 04</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 16,
    title: "Simulado 16",
    date: "24/12/2026",
    focus: "Critério da Sede vs. Maior Parte das Terras e Volume/Capacidade (Litros)",
    texts: {
      T1: {
        title: "Quando uma propriedade atravessa divisas de municípios",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Os limites entre municípios costumam seguir rios, serras ou linhas definidas em mapas oficiais, mas as terras cultivadas e as pastagens nem sempre param diante dessas divisas. É bastante comum encontrar fazendas contínuas cujas áreas se estendem por dois municípios vizinhos.",
          "Para evitar que a produção de uma mesma propriedade seja dividida de forma confusa ou contada duas vezes, os levantamentos estatísticos adotam um critério objetivo de vinculação territorial. Em primeiro lugar, verifica-se onde está localizada a sede administrativa do estabelecimento — geralmente a casa principal ou o centro de comando das atividades.",
          "Quando existe sede dentro da área do estabelecimento, toda a produção e todo o efetivo de animais são atribuídos ao município onde ela se encontra, mesmo que a maior extensão de terras fique do outro lado da divisa. Somente nos casos em que não há sede na propriedade é que se considera o município onde está situada a maior parte das terras.",
          "Essa regra simples mantém a unidade do estabelecimento e garante segurança na consolidação dos resultados municipais."
        ]
      },
      T2: {
        title: "Água armazenada e medidas de capacidade no campo",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Reservatórios, cisternas e tanques de irrigação fazem parte da rotina de qualquer propriedade rural. Saber calcular quantos litros cabem em um tanque retangular ou cúbico ajuda o produtor a planejar o abastecimento dos animais e a irrigação das lavouras.",
          "Na prática, as dimensões de um tanque costumam ser medidas em metros — comprimento, largura e profundidade —, o que fornece o volume em metros cúbicos. Como cada metro cúbico equivale exatamente a mil litros, basta multiplicar o resultado por mil para conhecer a capacidade total em litros.",
          "Dominar essa conversão direta evita desperdícios e facilita o controle diário dos recursos hídricos."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o terceiro parágrafo do Texto I, o município onde está situada a maior parte das terras de um estabelecimento contínuo é considerado apenas quando",
        options: [
          "não existe sede localizada dentro da área do estabelecimento.",
          "a sede fica em uma capital estadual distante.",
          "o produtor solicita a divisão da colheita entre dois municípios.",
          "a propriedade possui menos de dez hectares.",
          "existem duas sedes administrativas no mesmo município."
        ],
        answer: 0,
        comment: "O terceiro parágrafo afirma literalmente que somente nos casos em que não há sede na propriedade é que se considera o município onde está situada a maior parte das terras.",
        tip: "Localize no 3º parágrafo a condição exata ('Somente nos casos em que...')."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de explicar a prevalência da sede e a regra subsidiária da maior parte das terras (parágrafo 3), o autor",
        options: [
          "conclui que essa regra mantém a unidade do estabelecimento e garante segurança na consolidação dos resultados municipais.",
          "afirma que os rios nunca servem como divisa entre municípios.",
          "critica a existência de propriedades que cruzam divisas municipais.",
          "descreve os materiais usados na construção de casas principais.",
          "nega que haja produção agropecuária em áreas limítrofes."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto apontando os benefícios da regra explicada no terceiro parágrafo.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"ao município onde ela se encontra\", o pronome \"ela\" retoma",
        options: [
          "\"sede\".",
          "\"produção\".",
          "\"divisa\".",
          "\"extensão\".",
          "\"propriedade\"."
        ],
        answer: 0,
        comment: "'Ela' retoma o substantivo feminino 'sede' ('Quando existe sede dentro da área... onde ela se encontra').",
        tip: "Substitua 'ela' pelo referente: 'onde a sede se encontra'."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"mesmo que a maior extensão de terras fique do outro lado da divisa\", a locução \"mesmo que\" introduz ideia de",
        options: [
          "concessão.",
          "finalidade.",
          "conclusão.",
          "causa exclusiva.",
          "tempo passado."
        ],
        answer: 0,
        comment: "'Mesmo que' é locução conjuntiva concessiva, indicando um fato contrário que não altera a atribuição ao município da sede.",
        tip: "'Mesmo que' = ainda que, embora (concessão)."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No quarto parágrafo do Texto I, o substantivo \"consolidação\" (em \"na consolidação dos resultados municipais\") aproxima-se do sentido de",
        options: [
          "reunião / fechamento organizado.",
          "dispersão.",
          "eliminação.",
          "dúvida.",
          "fragmentação."
        ],
        answer: 0,
        comment: "'Consolidação dos resultados' refere-se à reunião e fechamento seguro dos dados municipais.",
        tip: "Descarte antônimos como 'dispersão' e 'fragmentação'."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "Toda a produção é atribuída à sede administrativa do estabelecimento.",
          "Os técnicos foram à pé até a divisa dos municípios.",
          "Não houve dúvida quanto à nenhuma regra territorial.",
          "O comunicado foi entregue à ele no posto.",
          "O levantamento começa à partir de amanhã."
        ],
        answer: 0,
        comment: "'Atribuída à sede' reúne preposição 'a' + artigo feminino 'a' ('a sede'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'atribuída ao posto' → no feminino, 'atribuída à sede'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "As terras cultivadas e as pastagens, nem sempre param diante das divisas.",
          "Em primeiro lugar, verifica-se onde está localizada a sede administrativa.",
          "A regra simples do manual, mantém a unidade do estabelecimento.",
          "Os levantamentos estatísticos, adotam um critério objetivo.",
          "A produção da propriedade, fica vinculada ao município da sede."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola a expressão ordenadora/adverbial deslocada ('Em primeiro lugar'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem fazendas contínuas que se estendem por dois municípios.",
          "Fazem muitos anos que aquela divisa foi demarcada.",
          "Houveram dúvidas sobre o município da sede.",
          "Falta informações sobre a extensão das terras.",
          "Devem haver poucas propriedades nessa situação."
        ],
        answer: 0,
        comment: "'Existem fazendas contínuas' concorda com o sujeito plural. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, para obter a capacidade total em litros de um tanque cujas dimensões foram medidas em metros, deve-se",
        options: [
          "calcular o volume em metros cúbicos e multiplicar o resultado por mil.",
          "dividir o volume em metros cúbicos por mil.",
          "somar comprimento, largura e profundidade e dividir por cem.",
          "multiplicar apenas o comprimento pela largura.",
          "subtrair mil do volume encontrado em metros cúbicos."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma literalmente que cada metro cúbico equivale a mil litros e basta multiplicar o resultado por mil.",
        tip: "1 m³ = 1.000 L → multiplique m³ por 1.000."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "calcular o volume em metros cúbicos e convertê-lo para litros facilita o planejamento e o controle da água no campo.",
          "tanques retangulares não podem ser medidos em metros.",
          "um metro cúbico equivale a apenas cem litros de água.",
          "cisternas rurais dispensam cálculo de capacidade.",
          "multiplicar por mil distorce o controle dos recursos hídricos."
        ],
        answer: 0,
        comment: "Os três parágrafos convergem para a utilidade prática do cálculo de volume e da conversão m³ → litros.",
        tip: "Busque a síntese fiel aos três parágrafos do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"Como cada metro cúbico equivale exatamente a mil litros, basta multiplicar o resultado por mil\", o vocábulo \"Como\" introduz ideia de",
        options: [
          "causa / justificativa.",
          "oposição.",
          "finalidade.",
          "condição negativa.",
          "tempo futuro."
        ],
        answer: 0,
        comment: "'Como' no início do período, no sentido de 'já que / uma vez que', introduz a causa que justifica multiplicar por mil.",
        tip: "'Como' anteposto = já que, visto que (causa)."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "cúbico — hídricos — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "reservatório — dêem — saude"
        ],
        answer: 0,
        comment: "'Cúbico' e 'hídricos' são proparoxítonas; 'possível' é paroxítona em 'l'. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('cúbico', 'hídricos') são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A medição começou _______ meia hora e o capítulo trata _______ medidas de capacidade.\"",
        options: [
          "há — acerca das",
          "a — há cerca das",
          "há — à cerca das",
          "a — acerca das",
          "há cerca — a cerca das"
        ],
        answer: 0,
        comment: "'Há meia hora' = tempo passado; 'acerca das medidas' = sobre as medidas.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "O controle da água ajuda no abastecimento dos animais.",
          "Os produtores assistiram a palestra sobre reservatórios.",
          "Eles obedeceram todas as orientações técnicas.",
          "O técnico preferiu calcular de cabeça do que usar papel.",
          "A equipe informou os moradores sobre a visita."
        ],
        answer: 0,
        comment: "'Ajuda no abastecimento' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No último parágrafo do Texto II, em \"facilita o controle diário dos recursos hídricos\", os vocábulos \"diário\" e \"hídricos\" classificam-se como",
        options: [
          "adjetivos.",
          "advérbios.",
          "substantivos.",
          "preposições.",
          "conjunções."
        ],
        answer: 0,
        comment: "'Diário' qualifica 'controle' e 'hídricos' qualifica 'recursos'; ambos são adjetivos.",
        tip: "Palavras que caracterizam substantivos são adjetivos."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Volume e Capacidade (Litros)",
        stem: "Uma cisterna retangular tem 4 m de comprimento, 2,5 m de largura e 2 m de profundidade. Sabendo que 1 m³ equivale a 1.000 litros, quantos litros de água cabem totalmente nessa cisterna?",
        options: [
          "10.000 litros.",
          "15.000 litros.",
          "20.000 litros.",
          "25.000 litros.",
          "40.000 litros."
        ],
        answer: 2,
        comment: "Volume = 4 × 2,5 × 2 = 20 m³ = 20.000 litros.",
        tip: "4 × 2,5 = 10; 10 × 2 = 20 m³ = 20.000 L."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Volume e Porcentagem",
        stem: "Um tanque de 15 m³ está com 60% de sua capacidade ocupada por água. Quantos litros de água há nesse tanque (1 m³ = 1.000 L)?",
        options: [
          "6.000 litros.",
          "7.500 litros.",
          "9.000 litros.",
          "10.500 litros.",
          "12.000 litros."
        ],
        answer: 2,
        comment: "15 m³ = 15.000 L. 60% de 15.000 = 0,60 × 15.000 = 9.000 litros.",
        tip: "10% de 15.000 = 1.500 → 60% = 6 × 1.500 = 9.000 L."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Conversão de Unidades de Volume",
        stem: "Um tambor tem capacidade de 450.000 cm³. Sabendo que 1 litro equivale a 1.000 cm³, quantos litros cabem nesse tambor?",
        options: [
          "4,5 litros.",
          "45 litros.",
          "450 litros.",
          "4.500 litros.",
          "45.000 litros."
        ],
        answer: 2,
        comment: "450.000 / 1.000 = 450 litros.",
        tip: "1 L = 1.000 cm³ → corte 3 zeros para passar de cm³ para litros."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em um município, 45% dos 200 estabelecimentos ficam na zona norte, 35% na zona sul e os demais na zona oeste. Quantos estabelecimentos ficam na zona oeste?",
        options: [
          "20.",
          "30.",
          "40.",
          "50.",
          "70."
        ],
        answer: 2,
        comment: "100% - (45% + 35%) = 20%. 20% de 200 = 40 estabelecimentos.",
        tip: "20% de 200 = 40."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De um reservatório com 3.000 litros, retirou-se 2/5 no primeiro dia e 1/3 do restante no segundo dia. Quantos litros sobraram?",
        options: [
          "900 litros.",
          "1.000 litros.",
          "1.200 litros.",
          "1.500 litros.",
          "1.800 litros."
        ],
        answer: 2,
        comment: "1º dia: 2/5 de 3.000 = 1.200 L → restam 1.800 L. 2º dia: 1/3 de 1.800 = 600 L → sobram 1.800 - 600 = 1.200 L.",
        tip: "3.000 - 1.200 = 1.800 L restantes; sobram 2/3 de 1.800 = 1.200 L."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Uma bomba enche um tanque de 2.400 litros em 40 minutos. Mantendo a mesma vazão, em quantos minutos encherá um tanque de 3.900 litros?",
        options: [
          "55 minutos.",
          "60 minutos.",
          "65 minutos.",
          "70 minutos.",
          "75 minutos."
        ],
        answer: 2,
        comment: "2.400 / 40 = 60 litros/min. Para 3.900 L: 3.900 / 60 = 65 minutos.",
        tip: "60 L por minuto → 3.900 / 60 = 65 minutos."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O quádruplo de um número somado a 12 é igual a 84. Qual é esse número?",
        options: [
          "15.",
          "16.",
          "18.",
          "21.",
          "24."
        ],
        answer: 2,
        comment: "4x + 12 = 84 → 4x = 72 → x = 18.",
        tip: "84 - 12 = 72; 72 / 4 = 18."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Conversão de Hectares e km²",
        stem: "Uma fazenda possui 920 hectares. Em km² (1 km² = 100 ha), essa área corresponde a",
        options: [
          "0,92 km².",
          "9,2 km².",
          "92 km².",
          "920 km².",
          "9.200 km²."
        ],
        answer: 1,
        comment: "920 / 100 = 9,2 km².",
        tip: "Divida hectares por 100 para converter em km²."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um terreno retangular tem 85 m de comprimento e 40 m de largura. A área desse terreno, em m², é",
        options: [
          "250 m².",
          "1.700 m².",
          "3.200 m².",
          "3.400 m².",
          "6.800 m²."
        ],
        answer: 3,
        comment: "85 × 40 = 170 × 20 = 3.400 m².",
        tip: "Dobre 85 (170) e divida 40 por 2 (20): 170 × 20 = 3.400 m²."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um produtor comprou 3 caixas d'água de R$ 480,00 cada e pagou R$ 160,00 de frete. Qual foi o valor total gasto?",
        options: [
          "R$ 1.440,00.",
          "R$ 1.500,00.",
          "R$ 1.560,00.",
          "R$ 1.600,00.",
          "R$ 1.640,00."
        ],
        answer: 3,
        comment: "3 × 480 = 1.440; 1.440 + 160 = R$ 1.600,00.",
        tip: "1.440 + 160 = 1.600."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Média",
        stem: `Com base no gráfico de capacidade dos reservatórios: ${SVG_BAR_S16} a média aritmética da capacidade por unidade é`,
        options: [
          "3.250 litros.",
          "3.400 litros.",
          "3.500 litros.",
          "3.600 litros.",
          "3.750 litros."
        ],
        answer: 2,
        comment: "(4.500 + 3.000 + 4.000 + 2.500) / 4 = 14.000 / 4 = 3.500 litros.",
        tip: "(4.500 + 2.500) + (3.000 + 4.000) = 7.000 + 7.000 = 14.000; 14.000 / 4 = 3.500 L."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Mediana",
        stem: "As capacidades em litros de cinco tanques são: 1.500, 4.000, 2.000, 5.000 e 2.500. A mediana dessas capacidades é",
        options: [
          "2.000 litros.",
          "2.500 litros.",
          "3.000 litros.",
          "4.000 litros.",
          "5.000 litros."
        ],
        answer: 1,
        comment: "Ordem crescente: 1.500, 2.000, [2.500], 4.000, 5.000 → Mediana = 2.500 litros.",
        tip: "Ordene: 1.500, 2.000, 2.500, 4.000, 5.000 → termo central = 2.500 L."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:100.000, a distância entre duas sedes é de 9,5 cm. Na realidade, essa distância corresponde a",
        options: [
          "0,95 km.",
          "4,75 km.",
          "9,5 km.",
          "19 km.",
          "95 km."
        ],
        answer: 2,
        comment: "Na escala 1:100.000, 1 cm = 1 km → 9,5 cm = 9,5 km.",
        tip: "1:100.000 → 1 cm = 1 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um cubo tem volume de 125 m³. Qual é a medida de cada aresta desse cubo?",
        options: [
          "3 m.",
          "4 m.",
          "5 m.",
          "15 m.",
          "25 m."
        ],
        answer: 2,
        comment: "5³ = 5 × 5 × 5 = 125 m³ → aresta = 5 m.",
        tip: "5 × 5 = 25; 25 × 5 = 125 → aresta = 5 m."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um reservatório com 9.000 litros, a razão entre a água destinada à irrigação e a destinada aos animais é de 7 para 2. Quantos litros vão para a irrigação?",
        options: [
          "2.000 L.",
          "4.500 L.",
          "6.300 L.",
          "7.000 L.",
          "8.000 L."
        ],
        answer: 3,
        comment: "Total de partes = 7 + 2 = 9. Cada parte = 9.000 / 9 = 1.000 L. Irrigação = 7 × 1.000 = 7.000 litros.",
        tip: "9.000 / 9 = 1.000 L por parte → 7 × 1.000 = 7.000 L."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Conceito de Sede",
        stem: "De acordo com a página 61 da apostila, denomina-se \"Sede\" de um estabelecimento agropecuário",
        options: [
          "o local destinado à administração dos trabalhos do estabelecimento, desde que esteja localizada na área do estabelecimento (em muitos casos, a residência do produtor).",
          "a prefeitura municipal da cidade mais próxima.",
          "a superintendência estadual do IBGE.",
          "qualquer depósito situado fora da área do estabelecimento.",
          "a capital do estado."
        ],
        answer: 0,
        comment: "Definição exata da página 61.",
        tip: "Sede = administração dos trabalhos, DENTRO da área do estabelecimento."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede — Prevalência",
        stem: "Um estabelecimento agropecuário contínuo estende-se por dois municípios (Município A e Município B). A Sede fica no Município A, mas 85% das terras ficam no Município B (p. 61). Onde ele deve ser recenseado?",
        options: [
          "No Município A (onde está localizada a Sede), computando-se toda a produção no Município A.",
          "No Município B (onde está a maior parte das terras).",
          "Em ambos os municípios, dividindo-se a colheita.",
          "Em nenhum município.",
          "Na capital do estado."
        ],
        answer: 0,
        comment: "Existindo Sede na área do estabelecimento, prevalece sempre o setor/município da Sede (p. 61).",
        tip: "Tem Sede? Vai para o município da Sede (mesmo com 85% das terras no outro)."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Critério Subsidiário — Maior Parte das Terras (Sem Sede)",
        stem: "Quando um estabelecimento agropecuário contínuo se estende por dois setores censitários ou municípios e NÃO possui Sede (p. 61), ele será recenseado",
        options: [
          "no setor/município onde está localizada a maior parte de suas terras.",
          "no setor/município de menor área.",
          "em dois questionários separados.",
          "no posto censitário sem vincular a setor.",
          "na agência bancária local."
        ],
        answer: 0,
        comment: "Na ausência de Sede, vale o critério da maior parte das terras (p. 61).",
        tip: "Sem Sede → Maior parte das terras."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "De acordo com a página 60, propriedade rural e estabelecimento agropecuário",
        options: [
          "não são sinônimos: uma única propriedade pode abrigar mais de um estabelecimento (produtores distintos com produção própria) e mais de uma propriedade pode formar um único estabelecimento.",
          "são sempre idênticos.",
          "nunca podem coexistir.",
          "exigem escritura emitida em 2026.",
          "só existem fora do perímetro urbano."
        ],
        answer: 0,
        comment: "Página 60.",
        tip: "Propriedade ≠ Estabelecimento."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — Rios, Estradas e Ferrovias",
        stem: "Rios, estradas ou ferrovias que cortam as terras de um estabelecimento agropecuário (p. 62)",
        options: [
          "não caracterizam descontinuidade da área.",
          "dividem o estabelecimento em duas unidades distintas.",
          "impedem a entrevista.",
          "transformam o produtor em produtor sem área.",
          "obrigam a preencher dois questionários."
        ],
        answer: 0,
        comment: "Página 62.",
        tip: "Rio, estrada ou ferrovia cortando a terra NÃO gera descontinuidade."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — 4 Condições",
        stem: "Para que duas áreas não contínuas exploradas pelo mesmo produtor constituam um único estabelecimento (p. 61–63), devem estar no mesmo município, usar os mesmos recursos técnicos, usar os mesmos recursos humanos e",
        options: [
          "estar subordinadas a uma única administração.",
          "ter exatamente a mesma área.",
          "estar separadas por menos de 100 metros.",
          "cultivar apenas milho.",
          "ter escrituras registradas na mesma data."
        ],
        answer: 0,
        comment: "Página 61.",
        tip: "4 condições: Mesmo Município + Rec. Técnicos + Rec. Humanos + Administração Única."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Em caso de partilha com consenso = 1 estabelecimento; quando cada herdeiro ocupa e explora separadamente sua parte = estabelecimentos diferentes; e no litígio judicial (p. 65),",
        options: [
          "considera-se produtor quem era responsável economicamente pela exploração na data de referência (31/12/2026).",
          "o juiz responde como produtor.",
          "a área não é coletada.",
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
        stem: "Estabelecimentos sem produção em 2026 por terem apenas pés novos ou por perda climática (p. 65–66)",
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
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária",
        stem: "Na exploração comunitária (p. 66), preenche-se 1 questionário para toda a comunidade quando a produção é __________, e 1 questionário por família quando a produção é __________.",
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
        stem: "De acordo com as páginas 52 a 54, são excluídos da coleta do 12º Censo Agropecuário:",
        options: [
          "animais de estimação, atividades exclusivas de lazer/passatempo, laboratório/vacinas, estações experimentais, hortos, hotéis-fazenda, conventos, hospitais, escolas profissionalizantes e prisões.",
          "sítios familiares de subsistência.",
          "hidroponia urbana comercial.",
          "criação comercial de abelhas.",
          "lavouras permanentes."
        ],
        answer: 0,
        comment: "Páginas 52 a 54.",
        tip: "Subsistência = sim; lazer/pets/excluídos = não."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Um apicultor em terras de terceiros, um extrativista sem terra própria ou um produtor que saiu de terras arrendadas antes de 31/12/2026 (p. 57–58)",
        options: [
          "são recenseados como produtores sem área e respondem ao questionário.",
          "são excluídos do censo.",
          "são registrados como hotéis-fazenda.",
          "são classificados como massas d'água.",
          "não respondem a nenhum questionário."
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
