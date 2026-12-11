/**
 * AProve — Simulado 06 Completo (14/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S6 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Área ocupada por distrito em hectares">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Área Levantada por Distrito (em hectares)</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">150</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">300</text>
        <rect x="86" y="72" width="52" height="96" rx="4" fill="#1D5FD1"/><text x="112" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">240</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Dist. 01</text>
        <rect x="176" y="108" width="52" height="60" rx="4" fill="#0F2D52"/><text x="202" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">150</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Dist. 02</text>
        <rect x="266" y="60" width="52" height="108" rx="4" fill="#1D5FD1"/><text x="292" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">270</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Dist. 03</text>
        <rect x="356" y="120" width="52" height="48" rx="4" fill="#1D5FD1"/><text x="382" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">120</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Dist. 04</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 6,
    title: "Simulado 06",
    date: "14/12/2026",
    focus: "Divisão Político-Administrativa (2025), Geocódigo e Conversão de Hectares/km²",
    texts: {
      T1: {
        title: "Como o território se organiza para que ninguém fique fora do mapa",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Olhar para o mapa do Brasil e enxergar apenas grandes linhas dividindo estados esconde uma rede minuciosa de organização territorial. Dentro de cada unidade da federação existem municípios autônomos; dentro deles, distritos e, nas cidades maiores, subdistritos que ajudam a ordenar o espaço urbano e rural.",
          "Para os levantamentos estatísticos, essa divisão precisa ser ainda mais detalhada. Cada porção do território recebe um código próprio que a distingue de qualquer outra no país inteiro, impedindo que duas localidades com nomes parecidos sejam confundidas.",
          "Quando cada área possui identificação única e limites bem definidos, as equipes de campo sabem exatamente onde atuar. Esse cuidado garante que nenhuma comunidade isolada deixe de ser visitada e que nenhum dado seja contado duas vezes.",
          "Assim, a organização territorial deixa de ser um conceito abstrato dos livros de geografia e torna-se ferramenta concreta para planejar estradas vicinais, escolas, postos de saúde e políticas de apoio à produção rural."
        ]
      },
      T2: {
        title: "A clareza dos números e das medidas no cotidiano",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "No dia a dia do campo, produtores e técnicos lidam o tempo todo com diferentes formas de medir a terra e a produção. Enquanto alguns falam em hectares ou alqueires, mapas oficiais e relatórios costumam apresentar extensões em quilômetros quadrados ou metros quadrados.",
          "Converter corretamente essas medidas evita equívocos sérios. Uma vírgula deslocada para o lado errado pode transformar uma pequena propriedade familiar em uma fazenda gigantesca — ou reduzir drasticamente a área real de uma região inteira.",
          "Por isso, dominar as equivalências básicas e conferir cada cálculo com atenção faz parte da rotina de quem busca precisão e confiabilidade nas informações registradas."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o segundo parágrafo do Texto I, a atribuição de um código próprio a cada porção do território tem como finalidade",
        options: [
          "distinguir cada área no país inteiro, evitando confusão entre localidades com nomes parecidos.",
          "substituir a divisão oficial entre estados e municípios brasileiros.",
          "eliminar a necessidade de definir limites para as equipes de campo.",
          "restringir os levantamentos estatísticos apenas às capitais estaduais.",
          "apagar os nomes tradicionais das comunidades rurais."
        ],
        answer: 0,
        comment: "O segundo parágrafo explica que cada porção recebe um código próprio que a distingue de qualquer outra no país, impedindo confusão entre nomes parecidos.",
        tip: "Localize o trecho exato no 2º parágrafo e compare com a alternativa que preserva a mesma finalidade."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de afirmar que a identificação única evita omissão de comunidades isoladas e dupla contagem de dados (parágrafo 3), o autor",
        options: [
          "apresenta a organização territorial como ferramenta concreta para planejar estradas, escolas, postos e apoio rural.",
          "afirma que os distritos possuem autonomia financeira independente dos municípios.",
          "critica o uso de mapas e códigos numéricos no trabalho de campo.",
          "descreve o clima e a vegetação das regiões costeiras.",
          "conclui que apenas grandes cidades possuem divisão territorial."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto mostrando a aplicação prática dessa organização no planejamento de infraestrutura e políticas públicas.",
        tip: "Leia o 4º parágrafo para identificar o desfecho argumentativo do Texto I."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"Esse cuidado garante que nenhuma comunidade isolada deixe de ser visitada\", a expressão \"Esse cuidado\" retoma",
        options: [
          "o fato de cada área possuir identificação única e limites bem definidos.",
          "a construção de estradas vicinais e escolas.",
          "a confusão entre localidades com nomes parecidos.",
          "a leitura exclusiva de livros de geografia.",
          "a contagem duplicada de informações."
        ],
        answer: 0,
        comment: "'Esse cuidado' retoma a definição de identificação única e limites bem definidos apresentada no período imediatamente anterior.",
        tip: "'Esse/essa' costuma sintetizar a ideia afirmada logo antes no texto."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No último parágrafo do Texto I, o conectivo inicial \"Assim\" introduz uma ideia de",
        options: [
          "conclusão / síntese.",
          "oposição.",
          "condição.",
          "tempo passado.",
          "comparação de inferioridade."
        ],
        answer: 0,
        comment: "'Assim' (no sentido de 'desse modo / portanto') introduz a conclusão final do texto.",
        tip: "'Assim', 'portanto' e 'logo' no início do último parágrafo geralmente marcam conclusão."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No primeiro parágrafo do Texto I, o adjetivo \"minuciosa\" (em \"uma rede minuciosa de organização territorial\") aproxima-se do sentido de",
        options: [
          "detalhada.",
          "superficial.",
          "improvisada.",
          "provisória.",
          "desordenada."
        ],
        answer: 0,
        comment: "'Minuciosa' significa feita com minúcias, detalhada e cuidadosa.",
        tip: "Descarte termos que indicam falta de cuidado ('superficial', 'improvisada', 'desordenada')."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "O levantamento levou benefícios à população rural do distrito.",
          "Os técnicos foram à pé até a divisa do subdistrito.",
          "A equipe não chegou à nenhuma conclusão sem o mapa.",
          "O código foi informado à ele pelo supervisor local.",
          "A conferência começa à partir das oito horas."
        ],
        answer: 0,
        comment: "'Levou benefícios à população' reúne a preposição 'a' + artigo feminino 'a' ('a população'). Não há crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Troque 'a população' por 'o povo': 'levou benefícios ao povo' → no feminino, 'à população'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "Cada município brasileiro, possui autonomia administrativa.",
          "Dentro de cada unidade da federação, existem municípios autônomos.",
          "Os limites bem definidos, orientam o trabalho das equipes.",
          "As comunidades isoladas, recebem atenção especial na coleta.",
          "O código numérico do setor, evita confusão de nomes."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar anteposto ('Dentro de cada unidade da federação'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não use vírgula única separando o sujeito do seu verbo."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem subdistritos em algumas grandes cidades brasileiras.",
          "Fazem muitos anos que aquele distrito foi criado.",
          "Houveram dúvidas sobre o código de dois setores vizinhos.",
          "Falta informações sobre os limites daquela localidade.",
          "Devem haver poucos estabelecimentos naquela área isolada."
        ],
        answer: 0,
        comment: "'Existem subdistritos' concorda corretamente no plural com o sujeito 'subdistritos'. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') são impessoais e ficam no singular; em D, 'faltam informações'.",
        tip: "Com 'existir', o verbo concorda com o sujeito ('Existem subdistritos'); com 'haver', fica no singular ('Há subdistritos' / 'Deve haver')."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "Segundo o Texto II, o deslocamento equivocado de uma vírgula na conversão de medidas de área pode",
        options: [
          "distorcer drasticamente o tamanho real de uma propriedade ou região.",
          "eliminar a diferença entre hectares e quilômetros quadrados.",
          "substituir a necessidade de conferir os cálculos realizados.",
          "impedir que produtores falem em hectares no cotidiano.",
          "tornar todas as propriedades rurais do mesmo tamanho."
        ],
        answer: 0,
        comment: "O segundo parágrafo destaca que uma vírgula deslocada para o lado errado pode transformar uma pequena propriedade em uma fazenda gigantesca ou reduzir drasticamente a área real de uma região.",
        tip: "A resposta correta reproduz o efeito de distorção descrito no 2º parágrafo."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "dominar equivalências de medidas e conferir cálculos garante precisão e evita erros graves no registro de áreas.",
          "medidas agrárias devem ser ignoradas em relatórios técnicos.",
          "apenas quilômetros quadrados são usados pelos produtores rurais.",
          "erros de vírgula não alteram o resultado final de um levantamento.",
          "não existe relação entre metros quadrados e hectares."
        ],
        answer: 0,
        comment: "Os parágrafos 2 e 3 sintetizam a importância de conhecer equivalências e revisar cálculos para assegurar confiabilidade.",
        tip: "Busque a alternativa que sintetiza a mensagem principal dos três parágrafos."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No primeiro parágrafo do Texto II, em \"Enquanto alguns falam em hectares ou alqueires, mapas oficiais e relatórios costumam apresentar extensões em quilômetros quadrados\", o termo \"Enquanto\" estabelece ideia de",
        options: [
          "contraste / simultaneidade entre usos diferentes.",
          "causa exclusiva.",
          "conclusão lógica.",
          "finalidade.",
          "explicação."
        ],
        answer: 0,
        comment: "'Enquanto' contrapõe simultaneamente duas práticas distintas de expressão de medidas (no campo vs. nos mapas oficiais).",
        tip: "'Enquanto' pode indicar simultaneidade temporal ou contraste proporcional entre duas situações."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "vírgula — cálculo — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "área — dêem — saude"
        ],
        answer: 0,
        comment: "'Vírgula' e 'cálculo' são proparoxítonas; 'possível' é paroxítona terminada em 'l'. Nas demais, há palavras com acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas como 'vírgula' e 'cálculo' são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A conferência das áreas começou _______ vinte minutos e o manual explica _______ das conversões de medidas.\"",
        options: [
          "há — acerca",
          "a — há cerca",
          "há — à cerca",
          "a — acerca",
          "há cerca — a cerca"
        ],
        answer: 0,
        comment: "'Há vinte minutos' expressa tempo decorrido; 'acerca das conversões' equivale a 'sobre as conversões'.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A atenção aos cálculos evita erros de conversão.",
          "Os técnicos assistiram o treinamento sobre medidas agrárias.",
          "Eles obedeceram todas as instruções do manual.",
          "O agente preferiu conferir os dados no papel do que no celular.",
          "A equipe informou os produtores sobre o prazo da visita."
        ],
        answer: 0,
        comment: "'Atenção aos cálculos' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida: 'atenção a', 'assistir a', 'obedecer a', 'preferir X a Y'."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"reduzir drasticamente a área real\", o vocábulo \"drasticamente\" classifica-se como",
        options: [
          "advérbio de modo.",
          "adjetivo.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Drasticamente' modifica o verbo 'reduzir', indicando o modo como a redução ocorre (advérbio de modo).",
        tip: "Palavras terminadas em '-mente' que modificam verbos são advérbios de modo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Conversão de Hectares e km²",
        stem: "Sabendo que 1 km² equivale a 100 hectares, uma área de 8,4 km² corresponde a",
        options: [
          "84 hectares.",
          "840 hectares.",
          "8.400 hectares.",
          "84.000 hectares.",
          "0,84 hectare."
        ],
        answer: 1,
        comment: "8,4 × 100 = 840 hectares.",
        tip: "De km² para hectare, multiplique por 100 (desloque a vírgula duas casas para a direita)."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Conversão de Hectares e m²",
        stem: "Um sítio possui 3,2 hectares de área. Sabendo que 1 hectare equivale a 10.000 m², a área desse sítio, em metros quadrados, é",
        options: [
          "320 m².",
          "3.200 m².",
          "32.000 m².",
          "320.000 m².",
          "3.200.000 m²."
        ],
        answer: 2,
        comment: "3,2 × 10.000 = 32.000 m².",
        tip: "1 ha = 10.000 m² → multiplique 3,2 por 10.000."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Conversão de Hectares para km²",
        stem: "Um distrito possui 1.450 hectares de lavouras recenseadas. Essa área equivale, em quilômetros quadrados (1 km² = 100 ha), a",
        options: [
          "1,45 km².",
          "14,5 km².",
          "145 km².",
          "1.450 km².",
          "14.500 km²."
        ],
        answer: 1,
        comment: "1.450 / 100 = 14,5 km².",
        tip: "De hectare para km², divida por 100 (desloque a vírgula duas casas para a esquerda)."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De uma propriedade de 500 hectares, 2/5 são ocupados por pastagens e, do restante, 1/3 é área de reserva florestal. Quantos hectares correspondem à área de reserva florestal?",
        options: [
          "80 ha.",
          "100 ha.",
          "120 ha.",
          "150 ha.",
          "200 ha."
        ],
        answer: 1,
        comment: "Pastagens: 2/5 de 500 = 200 ha → restam 500 - 200 = 300 ha. Reserva florestal: 1/3 de 300 = 100 ha.",
        tip: "Subtraia os 200 ha de pastagem antes de calcular 1/3 do restante (300 ha)."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em um município com 320 estabelecimentos agropecuários, 35% ficam no Distrito Sede e os demais nos distritos rurais. Quantos estabelecimentos ficam nos distritos rurais?",
        options: [
          "112.",
          "188.",
          "208.",
          "218.",
          "224."
        ],
        answer: 2,
        comment: "Distritos rurais = 100% - 35% = 65%. 65% de 320 = 0,65 × 320 = 208 estabelecimentos.",
        tip: "Calcule 10% (32) × 6 = 192 + 5% (16) = 208."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Cinco técnicos conferem 120 registros territoriais em 4 horas. Mantendo o mesmo ritmo, quantos registros serão conferidos por 8 técnicos no mesmo tempo de 4 horas?",
        options: [
          "160.",
          "180.",
          "192.",
          "200.",
          "240."
        ],
        answer: 2,
        comment: "120 / 5 = 24 registros por técnico em 4 horas. Para 8 técnicos: 8 × 24 = 192 registros.",
        tip: "Ache a produção de 1 técnico (24) e multiplique por 8."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "A soma de dois números é 94, e o maior deles supera o menor em 18 unidades. Qual é o valor do maior número?",
        options: [
          "38.",
          "46.",
          "52.",
          "56.",
          "64."
        ],
        answer: 3,
        comment: "x + (x + 18) = 94 → 2x = 76 → x = 38. Maior = 38 + 18 = 56.",
        tip: "Maior = (Soma + Diferença) / 2 = (94 + 18) / 2 = 112 / 2 = 56."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Área e Perímetro",
        stem: "Um terreno retangular tem 60 m de comprimento e 25 m de largura. A área desse terreno, em hectares (1 ha = 10.000 m²), é",
        options: [
          "0,015 ha.",
          "0,15 ha.",
          "1,5 ha.",
          "15 ha.",
          "150 ha."
        ],
        answer: 1,
        comment: "Área = 60 × 25 = 1.500 m². Em hectares: 1.500 / 10.000 = 0,15 ha.",
        tip: "Multiplique 60 × 25 = 1.500 m² e divida por 10.000 para passar para hectares."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um reservatório tem capacidade de 12.500 litros. Sabendo que 1 m³ equivale a 1.000 litros, esse volume corresponde a",
        options: [
          "1,25 m³.",
          "12,5 m³.",
          "125 m³.",
          "1.250 m³.",
          "0,125 m³."
        ],
        answer: 1,
        comment: "12.500 / 1.000 = 12,5 m³.",
        tip: "Divida litros por 1.000 para obter metros cúbicos."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um produtor comprou 6 sacos de sementes a R$ 45,50 cada e pagou com três cédulas de R$ 100,00. Quanto recebeu de troco?",
        options: [
          "R$ 23,00.",
          "R$ 25,00.",
          "R$ 27,00.",
          "R$ 29,00.",
          "R$ 33,00."
        ],
        answer: 2,
        comment: "Total gasto = 6 × 45,50 = R$ 273,00. Troco = 300,00 - 273,00 = R$ 27,00.",
        tip: "6 × 45 = 270; 6 × 0,50 = 3; total = 273; 300 - 273 = 27."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Conversão",
        stem: `Com base no gráfico de área levantada por distrito (em hectares): ${SVG_BAR_S6} a área total somada dos quatro distritos, em quilômetros quadrados (1 km² = 100 ha), é`,
        options: [
          "7,4 km².",
          "7,8 km².",
          "8,2 km².",
          "8,6 km².",
          "78 km²."
        ],
        answer: 1,
        comment: "Soma em hectares = 240 + 150 + 270 + 120 = 780 ha. Em km²: 780 / 100 = 7,8 km².",
        tip: "Some os 4 valores em hectares (780 ha) e divida por 100 para converter em km²."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "As quantidades de setores em seis distritos de um município são: 4, 7, 5, 9, 6 e 5. A média aritmética e a mediana desses seis valores são, respectivamente,",
        options: [
          "6 e 5,5.",
          "6 e 6.",
          "5,5 e 6.",
          "6 e 5.",
          "6,5 e 5,5."
        ],
        answer: 0,
        comment: "Soma = 4 + 7 + 5 + 9 + 6 + 5 = 36 → Média = 36 / 6 = 6. Ordem crescente: 4, 5, [5, 6], 7, 9 → Mediana = (5 + 6) / 2 = 5,5.",
        tip: "Com 6 termos ordenados (4, 5, 5, 6, 7, 9), a mediana é a média entre o 3º (5) e o 4º (6)."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:250.000, a distância entre dois distritos mede 6 cm no papel. Na realidade, essa distância é de",
        options: [
          "1,5 km.",
          "6 km.",
          "12 km.",
          "15 km.",
          "25 km."
        ],
        answer: 3,
        comment: "6 × 250.000 = 1.500.000 cm = 15.000 m = 15 km.",
        tip: "Na escala 1:250.000, 1 cm = 2,5 km; logo, 6 cm = 6 × 2,5 = 15 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um bloco retangular tem 5 m de comprimento, 4 m de largura e 2 m de altura. O volume desse bloco, em metros cúbicos, é",
        options: [
          "11 m³.",
          "20 m³.",
          "38 m³.",
          "40 m³.",
          "76 m³."
        ],
        answer: 3,
        comment: "Volume = 5 × 4 × 2 = 40 m³.",
        tip: "Volume do bloco retangular = comprimento × largura × altura."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um distrito com 84 estabelecimentos, a razão entre estabelecimentos com produção vegetal exclusiva e os demais é de 5 para 2. Quantos estabelecimentos possuem produção vegetal exclusiva?",
        options: [
          "24.",
          "36.",
          "48.",
          "60.",
          "70."
        ],
        answer: 3,
        comment: "Total de partes = 5 + 2 = 7. Cada parte = 84 / 7 = 12. Produção vegetal exclusiva = 5 × 12 = 60.",
        tip: "84 / 7 = 12 por parte → 5 × 12 = 60."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa — Hierarquia",
        stem: "De acordo com a apostila (p. 32), a organização político-administrativa do território brasileiro estrutura-se hierarquicamente em",
        options: [
          "Unidades da Federação (Estados e Distrito Federal), Municípios, Distritos e Subdistritos.",
          "Regiões Metropolitanas, Capitais, Condomínios e Fazendas.",
          "Bairros, Quarteirões, Lotes e Glebas apenas.",
          "Superintendências, Agências, Postos e Residências.",
          "Biomas, Bacias Hidrográficas, Parques e Reservas."
        ],
        answer: 0,
        comment: "A página 32 apresenta a divisão político-administrativa em Unidades da Federação (26 estados + DF), Municípios, Distritos e Subdistritos.",
        tip: "Ordem político-administrativa: UF → Município → Distrito → Subdistrito."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Unidades da Federação e Municípios",
        stem: "Segundo os dados da Divisão Político-Administrativa (2025) na apostila (p. 32), o Brasil possui",
        options: [
          "27 Unidades da Federação (26 estados e o Distrito Federal) e 5.569 municípios.",
          "26 Unidades da Federação e 5.570 municípios.",
          "27 Unidades da Federação e 10.744 municípios.",
          "5 Unidades da Federação e 5.569 municípios.",
          "27 Unidades da Federação e 645 municípios."
        ],
        answer: 0,
        comment: "A página 32 informa exatamente 27 Unidades da Federação (26 estados e o DF) e 5.569 municípios.",
        tip: "Guarde os números exatos da apostila: 27 UFs e 5.569 municípios."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Criação e Alteração de Municípios",
        stem: "De acordo com a página 32, os municípios são unidades federativas autônomas de caráter local que dividem integralmente os estados e são criados, incorporados, fundidos ou desmembrados por",
        options: [
          "lei estadual.",
          "decreto do prefeito.",
          "portaria do IBGE.",
          "resolução do Posto Censitário.",
          "acordo verbal entre produtores."
        ],
        answer: 0,
        comment: "A página 32 registra que os municípios são criados, incorporados, fundidos ou desmembrados por lei estadual.",
        tip: "Municípios = criados/alterados por LEI ESTADUAL."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Distritos — Criação e Autonomia",
        stem: "Sobre os Distritos na divisão territorial do Brasil (p. 32–33), assinale a alternativa correta.",
        options: [
          "Totalizam 10.744 no país, são criados por legislação municipal e subordinam-se ao governo municipal, sem autonomia administrativa.",
          "Totalizam 5.569 e possuem prefeito e câmara de vereadores próprios.",
          "São criados por lei federal e substituem os estados.",
          "Existem apenas no Distrito Federal.",
          "Totalizam 645 e dividem diretamente as Unidades da Federação."
        ],
        answer: 0,
        comment: "As páginas 32 e 33 informam que há 10.744 distritos, criados por lei municipal e subordinados ao governo municipal, sem autonomia administrativa.",
        tip: "Distritos (10.744) = criados por LEI MUNICIPAL e SEM autonomia administrativa."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Subdistritos",
        stem: "De acordo com a página 33, os Subdistritos",
        options: [
          "totalizam aproximadamente 645 no Brasil, sendo criados geralmente nas grandes cidades para subdividir distritos de grande população ou extensão (a maioria dos municípios não possui subdistritos).",
          "existem obrigatoriamente em todos os 5.569 municípios.",
          "são unidades rurais exclusivas para criação de gado.",
          "totalizam 10.744 unidades no país.",
          "correspondem às 27 Superintendências Estaduais."
        ],
        answer: 0,
        comment: "A página 33 destaca o total aproximado de 645 subdistritos, concentrados geralmente nas grandes cidades.",
        tip: "Subdistritos (~645) = subdividem distritos populosos/extensos em grandes cidades."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo — Função e Estrutura",
        stem: "O geocódigo do setor censitário (p. 34) é um código numérico que identifica de forma única cada setor censitário no território brasileiro, composto pela sequência",
        options: [
          "Estado (UF), Município, Distrito, Subdistrito e Setor.",
          "Setor, Subdistrito, Distrito, Município e Estado.",
          "Município, Estado, CEP, Setor e Distrito.",
          "Região, Estado, Setor, Distrito e Subdistrito.",
          "Estado, Distrito, Município, Setor e Subdistrito."
        ],
        answer: 0,
        comment: "No exemplo da página 34 (51 04104 05 00 0016), os blocos seguem a ordem hierárquica: Estado, Município, Distrito, Subdistrito e Setor.",
        tip: "Do maior para o menor: Estado → Município → Distrito → Subdistrito → Setor."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo — Prevenção de Ambiguidades",
        stem: "Segundo a apostila (p. 34), a principal utilidade operacional do geocódigo é",
        options: [
          "garantir identificação única para cada setor em todo o país, evitando confusão mesmo quando municípios ou distritos têm nomes semelhantes ou repetidos.",
          "substituir o questionário eletrônico do estabelecimento.",
          "registrar o número de telefone do informante.",
          "medir a área do estabelecimento em hectares.",
          "definir o valor do frete agrícola."
        ],
        answer: 0,
        comment: "O geocódigo assegura unicidade nacional a cada setor censitário (p. 34).",
        tip: "Geocódigo = chave única nacional do setor."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Setor Censitário — Limites Respeitados",
        stem: "Na definição dos setores censitários pelo IBGE (p. 33–34), cada setor respeita rigorosamente os limites",
        options: [
          "da divisão político-administrativa (Estado, Município, Distrito e Subdistrito), nunca cruzando divisas municipais ou distritais.",
          "apenas de fazendas com mais de 1.000 hectares.",
          "somente das rodovias federais pavimentadas.",
          "de outros países vizinhos.",
          "das contas bancárias dos produtores."
        ],
        answer: 0,
        comment: "Um setor censitário está sempre contido dentro de um único subdistrito/distrito/município/UF (p. 33–34).",
        tip: "Nenhum setor censitário cruza divisa de município ou distrito."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Coleta Exclusiva no Setor Designado",
        stem: "Ao encontrar um estabelecimento agropecuário logo após a divisa do seu setor censitário, já dentro do setor vizinho (p. 33), o Recenseador deve",
        options: [
          "não registrar o endereço nem realizar a entrevista fora do setor para o qual foi designado, comunicando a supervisão se necessário.",
          "aplicar o questionário normalmente para aumentar sua produção.",
          "alterar o limite do seu setor no mapa para incluir o estabelecimento.",
          "registrar o estabelecimento com o geocódigo de outro estado.",
          "pedir ao produtor que mude a sede para dentro do seu setor."
        ],
        answer: 0,
        comment: "A página 33 proíbe realizar registros de endereços ou entrevistas fora do setor censitário designado ao Recenseador.",
        tip: "Fora do seu setor designado = NÃO coleta."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Classificação por Situação — Urbano vs. Rural",
        stem: "De acordo com a página 36, os setores censitários são classificados quanto à situação em duas grandes categorias (além das massas d'água):",
        options: [
          "Área urbana e Área rural.",
          "Área industrial e Área comercial.",
          "Área federal e Área privada.",
          "Área asfaltada e Área flutuante.",
          "Área permanente e Área temporária."
        ],
        answer: 0,
        comment: "O quadro da página 36 divide a situação em Área urbana (alta densidade, baixa densidade e núcleo urbano) e Área rural (aglomerado rural e área rural excluindo aglomerados).",
        tip: "Situação do setor = Urbana ou Rural."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Resumo Geral",
        stem: "Sobre os tipos especiais de setores censitários (p. 37–38), assinale a alternativa correta.",
        options: [
          "Agrupamento Indígena e Agrupamento Quilombola relacionam-se a 15 ou mais indivíduos; Agrovila relaciona-se a mais de 50 domicílios associados a Projetos de Assentamento.",
          "Agrupamento Indígena exige mais de 500 domicílios.",
          "Agrovila exige menos de 10 domicílios.",
          "ILPI refere-se a instituições para crianças e adolescentes.",
          "IACA refere-se a instituições para idosos."
        ],
        answer: 0,
        comment: "Critérios exatos das páginas 37 e 38: 15+ indivíduos para agrupamentos indígena/quilombola; > 50 domicílios em Projetos de Assentamento para agrovila.",
        tip: "15+ = Indígena/Quilombola | >50 = Agrovila | ILPI = Idosos | IACA = Crianças/Adolescentes."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs e Áreas de Interesse Operacional (AIOs)",
        stem: "Sobre as Áreas de Interesse Operacional (AIOs) de Povos e Comunidades Tradicionais (p. 40–41), é correto afirmar que",
        options: [
          "são delimitadas pelo IBGE para fins da operação censitária, independem da setorização (podendo ser maiores ou menores que um setor) e acionam perguntas específicas no DMC.",
          "substituem os 5.569 municípios brasileiros.",
          "existem apenas dentro de hospitais e prisões.",
          "impedem o uso do DMC durante a entrevista.",
          "não possuem relação com povos e comunidades tradicionais."
        ],
        answer: 0,
        comment: "A página 41 explica que as AIOs independem da setorização e ativam perguntas específicas no DMC.",
        tip: "AIO = independente do setor + ativa perguntas específicas no DMC."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE — 7 Componentes",
        stem: "Qual das alternativas abaixo apresenta APENAS componentes oficiais do endereço no padrão do CNEFE (p. 43)?",
        options: [
          "Logradouro, Localidade, CEP, Número e modificador, Complemento, Ponto de referência e Coordenadas geográficas.",
          "Nome do produtor, CPF, Estado civil, CEP, Logradouro, Complemento e Número.",
          "Geocódigo, Latitude, Longitude, Nome da fazenda, Nome do dono, CEP e Bairro.",
          "Logradouro, Localidade, Telefone, E-mail, CEP, Número e Ponto de referência.",
          "Estado, Município, Distrito, Subdistrito, Setor, Quadra e Lote."
        ],
        answer: 0,
        comment: "Os 7 componentes do endereço CNEFE estão listados na página 43.",
        tip: "O endereço CNEFE nunca contém nome de pessoa ou CPF."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Sigilo Estatístico no Endereço",
        stem: "Ao cadastrar o ponto de referência de um sítio rural sem numeração (p. 47), o Recenseador deve evitar",
        options: [
          "incluir nomes ou apelidos de moradores ou proprietários, pois isso viola o sigilo estatístico.",
          "indicar marcos físicos permanentes como pontes, escolas públicas ou entroncamentos de estradas.",
          "preencher o ponto de referência quando não houver número nem complemento.",
          "descrever a posição relativa no logradouro.",
          "utilizar informações que ajudem a localizar o endereço no logradouro."
        ],
        answer: 0,
        comment: "A página 47 proíbe a identificação de pessoas no endereço e no ponto de referência para preservar o sigilo estatístico.",
        tip: "Marcos físicos públicos = OK; Nome/apelido de pessoa = PROIBIDO."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas — Hemisférios do Brasil",
        stem: "Considerando a posição geográfica do Brasil no globo terrestre (p. 48–49), ao conferir as coordenadas capturadas manualmente na entrada da sede de um estabelecimento rural, espera-se observar",
        options: [
          "latitude negativa (Sul, 0° a 90°) na quase totalidade do país e longitude negativa (Oeste, 0° a 180°) em todo o território.",
          "latitude e longitude sempre positivas.",
          "latitude variando de 0° a 180°.",
          "longitude variando de 0° a 90°.",
          "coordenadas iguais a zero em todos os estabelecimentos."
        ],
        answer: 0,
        comment: "O Brasil está quase todo ao Sul do Equador (latitude negativa) e integralmente a Oeste de Greenwich (longitude negativa) (p. 48–49).",
        tip: "Brasil = Sul (lat -) e Oeste (lon -)."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Data e Período de Referência",
        stem: "No 12º Censo Agropecuário, as informações de estoque/existência na data específica (como efetivo de rebanhos naquela data) referem-se a __________, enquanto os fluxos de produção do ano referem-se ao período de __________ (p. 51).",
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
        stem: "Segundo a apostila (p. 52–54), qual é a diferença fundamental entre produção de subsistência e produção exclusiva para lazer/passatempo?",
        options: [
          "A produção de subsistência atende às necessidades vitais do produtor e de sua família (podendo ter venda/troca) e é recenseável; a produção exclusiva para lazer, passatempo ou deleite não é recenseável.",
          "Nenhuma das duas é recenseável no 12º Censo Agropecuário.",
          "Ambas são excluídas se tiverem menos de 10 hectares.",
          "A produção para lazer é recenseável e a de subsistência é excluída.",
          "A produção de subsistência exige CNPJ obrigatório."
        ],
        answer: 0,
        comment: "As páginas 52 a 54 distinguem subsistência vital (recenseável) de lazer/passatempo/deleite (não recenseável).",
        tip: "Subsistência vital ou venda = recenseável; lazer/passatempo = não recenseável."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Agropecuário — Localização Urbana",
        stem: "Uma unidade dedicada ao cultivo comercial de hortaliças em hidroponia localizada dentro do perímetro urbano de um município (p. 55–56)",
        options: [
          "é considerada estabelecimento agropecuário recenseável, pois o conceito independe de localização rural ou urbana.",
          "é excluída automaticamente por estar em área urbana.",
          "só é recenseável se tiver mais de 100 hectares.",
          "deve ser registrada como unidade domiciliar comum.",
          "pertence ao Censo Industrial, nunca ao Censo Agropecuário."
        ],
        answer: 0,
        comment: "O conceito de estabelecimento agropecuário independe de estar em área rural ou urbana, e a hidroponia é citada expressamente na página 56.",
        tip: "Área urbana também pode ter estabelecimento agropecuário (ex.: hidroponia, horticultura comercial)."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Um extrativista que coleta frutos e castanhas em matas nativas sem possuir terra própria nem área delimitada (p. 57) é classificado no 12º Censo Agropecuário como",
        options: [
          "produtor sem área, devendo ter sua atividade registrada e responder ao questionário.",
          "unidade não recenseável.",
          "hotel-fazenda.",
          "estabelecimento industrial.",
          "agrupamento urbano de alta densidade."
        ],
        answer: 0,
        comment: "Extrativistas sem área delimitada são exemplos clássicos de produtores sem área na página 57.",
        tip: "Extrativista sem terra própria = produtor sem área (responde ao questionário)."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel e Animais de Terceiros",
        stem: "Em um confinamento de gado (boitel) que abriga 200 bovinos de terceiros e não possui nenhum animal próprio nem qualquer outra atividade agropecuária (p. 59),",
        options: [
          "o boitel não é considerado estabelecimento agropecuário, e os 200 bovinos de terceiros são computados nos estabelecimentos de seus respectivos proprietários.",
          "o boitel é recenseado como dono dos 200 bovinos.",
          "os 200 bovinos são excluídos de todo o Censo Agropecuário.",
          "o boitel é registrado como unidade de lazer.",
          "aplica-se um questionário para cada animal confinado."
        ],
        answer: 0,
        comment: "Conforme a página 59, o boitel só é estabelecimento se tiver animais próprios ou outra atividade agropecuária; animais de terceiros são computados nos respectivos proprietários.",
        tip: "Boitel sem animais próprios e sem outra atividade agro = não é estabelecimento."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "Quando um único produtor explora continuamente três propriedades rurais contíguas (vizinhas entre si) sob uma única administração e com os mesmos recursos (p. 60), essas três propriedades formam",
        options: [
          "um único estabelecimento agropecuário.",
          "três estabelecimentos obrigatoriamente separados.",
          "nenhum estabelecimento, por terem matrículas diferentes.",
          "três municípios distintos.",
          "uma unidade não recenseável."
        ],
        answer: 0,
        comment: "Mais de uma propriedade rural pode constituir um único estabelecimento agropecuário quando explorada em conjunto pelo mesmo produtor (p. 60).",
        tip: "Mais de 1 propriedade sob mesma exploração contínua = 1 único estabelecimento."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Sede vs. Maior Parte das Terras — Sem Sede",
        stem: "Um estabelecimento agropecuário contínuo não possui Sede e estende-se por dois setores censitários de municípios diferentes: 30% no Município A e 70% no Município B (p. 61). Onde ele deve ser recenseado?",
        options: [
          "No Município B, onde está localizada a maior parte de suas terras.",
          "No Município A, por ordem alfabética.",
          "Em ambos os municípios, dividindo o rebanho.",
          "Em nenhum município, por não ter Sede.",
          "Na capital do estado."
        ],
        answer: 0,
        comment: "Na ausência de Sede, o estabelecimento é recenseado onde está a maior parte de suas terras (p. 61).",
        tip: "Sem Sede → vale a MAIOR PARTE DAS TERRAS."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — Elementos que Cortam as Terras",
        stem: "Uma fazenda é atravessada ao meio por uma rodovia estadual e por um rio (p. 61–62). Para fins do 12º Censo Agropecuário, essa travessia",
        options: [
          "não caracteriza descontinuidade da área, mantendo a unidade como área contínua.",
          "divide obrigatoriamente a fazenda em dois estabelecimentos diferentes.",
          "impede o recenseamento da propriedade.",
          "transforma as terras em produtores sem área.",
          "obriga a preencher dois questionários idênticos."
        ],
        answer: 0,
        comment: "Rios, estradas e ferrovias cortando as terras não caracterizam descontinuidade da área (p. 62).",
        tip: "Rio, estrada ou ferrovia cortando as terras NÃO gera descontinuidade."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — As 4 Condições",
        stem: "Para que duas áreas não contínuas exploradas pelo mesmo produtor sejam consideradas um único estabelecimento (p. 61–63), é necessário que atendam simultaneamente às seguintes quatro condições:",
        options: [
          "estarem no mesmo município; utilizarem os mesmos recursos técnicos; utilizarem os mesmos recursos humanos; e estarem subordinadas a uma única administração.",
          "terem a mesma área em hectares; o mesmo tipo de solo; a mesma cultura; e a mesma escritura.",
          "ficarem em estados diferentes; terem administradores distintos; e equipes separadas.",
          "estarem separadas por menos de 100 metros; terem cerca elétrica; e possuírem poço artesiano.",
          "terem CNPJ próprio; estarem em área urbana; e terem mais de 50 empregados."
        ],
        answer: 0,
        comment: "As 4 condições simultâneas estão na página 61 (e ilustradas nas páginas 62–63).",
        tip: "4 condições: Mesmo Município + Rec. Técnicos + Rec. Humanos + Única Administração."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Em um estabelecimento agropecuário objeto de disputa judicial (litígio) em 2026 (p. 65), quem deve ser considerado o produtor responsável no recenseamento?",
        options: [
          "A pessoa que, na data de referência (31/12/2026), era responsável economicamente pela exploração.",
          "O advogado de defesa mais antigo no processo.",
          "O juiz da vara cível da comarca.",
          "Ninguém, pois áreas em litígio não são recenseadas.",
          "O prefeito do município."
        ],
        answer: 0,
        comment: "No litígio, considera-se produtor quem era responsável economicamente pela exploração na data de referência (p. 65).",
        tip: "Litígio = responsável econômico na data de referência (31/12/2026)."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção — Observações no DMC",
        stem: "Um estabelecimento agropecuário implantado recentemente possui apenas mudas de laranja ainda não produtivas (pés novos), sem colheita em 2026 (p. 65–66). O Recenseador deve",
        options: [
          "recenseá-lo normalmente e anotar o motivo da ausência de produção no campo Observações do DMC.",
          "excluí-lo da lista prévia por ausência de produção.",
          "classificá-lo como unidade de lazer.",
          "registrar uma produção fictícia para não deixar o campo zerado.",
          "adiar a entrevista para 2030."
        ],
        answer: 0,
        comment: "Estabelecimentos com pés novos ou perda climática são recenseados normalmente, anotando-se o motivo em Observações do DMC (p. 66).",
        tip: "Pés novos / perda climática = recenseia + anota em Observações do DMC."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária — Produção Coletiva",
        stem: "Quando famílias em uma área de exploração comunitária trabalham juntas numa mesma área e dividem a produção entre si (p. 66), trata-se de produção coletiva, devendo-se preencher",
        options: [
          "apenas um questionário.",
          "um questionário para cada família.",
          "um questionário para cada morador adulto.",
          "nenhum questionário.",
          "dois questionários por família."
        ],
        answer: 0,
        comment: "Produção coletiva = apenas um questionário (p. 66).",
        tip: "Coletiva = 1 questionário."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária — Produção Individual",
        stem: "Quando, em uma área de exploração comunitária, cada família decide individualmente o que produzir e qual será o destino de sua produção (p. 66), o Recenseador deve preencher",
        options: [
          "um questionário para cada família.",
          "apenas um questionário para toda a comunidade.",
          "nenhum questionário.",
          "um questionário apenas para o líder da comunidade.",
          "um questionário por hectare."
        ],
        answer: 0,
        comment: "Produção individual em área comunitária = um questionário para cada família (p. 66).",
        tip: "Individual = 1 questionário por família."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Organizacional — Hierarquia no Posto",
        stem: "Nos Postos Censitários (p. 14–16), a linha hierárquica direta acima do Recenseador segue a ordem ascendente:",
        options: [
          "Agente Censitário Supervisor (ACS) → Agente Censitário Regional (ACR) → Assistente Operacional Regional (AOR).",
          "Agente Censitário Administrativo (ACA) → Agente Censitário de Informática (ACI) → Recenseador.",
          "Analista Estadual → Guia-Intérprete → Recenseador.",
          "AOR → ACS → ACR.",
          "ACR → AOR → ACS."
        ],
        answer: 0,
        comment: "De baixo para cima no posto: Recenseador → ACS → ACR → AOR (p. 14–16).",
        tip: "Subindo no Posto: Recenseador → ACS → ACR → AOR."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Atualização da Lista Prévia no DMC",
        stem: "Durante o percurso do setor censitário com o DMC (p. 21), atualizar a lista prévia consiste em",
        options: [
          "confirmar os endereços existentes, incluir novos estabelecimentos encontrados e excluir os que não existem mais.",
          "apagar toda a lista prévia antes de sair do posto.",
          "visitar apenas os endereços que já estavam na lista sem incluir novos.",
          "alterar os limites do setor sempre que houver um novo endereço.",
          "registrar nomes completos dos proprietários no logradouro."
        ],
        answer: 0,
        comment: "As três ações da lista prévia são: confirmar, incluir e excluir (p. 21).",
        tip: "Lista prévia: confirmar + incluir + excluir."
      }
    ]
  });
})();
