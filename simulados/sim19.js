/**
 * AProve — Simulado 19 Completo (27/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_PIE_S19 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 440 190" width="100%" role="img" aria-label="Comunidades em áreas comunitárias por forma de exploração">
        <text x="220" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Áreas de Exploração Comunitária (Total: 40)</text>
        <path d="M 110 105 L 110 45 A 60 60 0 1 1 52.94 86.46 Z" fill="#1D5FD1" />
        <path d="M 110 105 L 52.94 86.46 A 60 60 0 0 1 110 45 Z" fill="#10B981" />
        <rect x="200" y="64" width="14" height="14" rx="3" fill="#1D5FD1"/><text x="222" y="76" font-size="12" fill="#1E293B">Individual por família: 80% (32)</text>
        <rect x="200" y="104" width="14" height="14" rx="3" fill="#10B981"/><text x="222" y="116" font-size="12" fill="#1E293B">Coletiva (única): 20% (8)</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 19,
    title: "Simulado 19",
    date: "27/12/2026",
    focus: "Simulação Oficial de Domingo: Exploração Comunitária + Revisão Gramatical",
    texts: {
      T1: {
        title: "Trabalho coletivo e parcelas familiares nas áreas comunitárias",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Em terras indígenas, reservas extrativistas e outras áreas de uso comunitário, a relação com a terra costuma seguir formas próprias de organização social. Enquanto nas fazendas particulares predomina a gestão individual de um único proprietário ou arrendatário, nas áreas comunitárias o território pertence ao uso coletivo do grupo.",
          "Ainda assim, a maneira como as famílias organizam a produção diária pode variar bastante de uma comunidade para outra. Em alguns lugares, todas as famílias trabalham juntas em uma mesma roça ou área extrativista e dividem o resultado da colheita entre si.",
          "Em outros casos, embora o território seja comunitário, cada família cultiva sua própria roça, decide o que plantar e define o destino de sua produção — seja para o consumo da casa, seja para troca ou venda.",
          "Reconhecer essa diferença garante que o levantamento registre fielmente tanto as iniciativas coletivas quanto o trabalho individual de cada família."
        ]
      },
      T2: {
        title: "Revisar crase, vírgula e concordância para escrever com segurança",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Dominar os pontos essenciais da gramática normativa não serve apenas para responder questões de prova: ajuda a redigir comunicações claras e livres de ambiguidade.",
          "Na pontuação, lembrar que não se separa o sujeito do seu verbo elimina grande parte dos erros mais comuns. Na crase, verificar se há preposição exigida pelo termo anterior somada ao artigo feminino evita tanto o esquecimento quanto o uso indevido do acento grave.",
          "Por fim, conferir a concordância dos verbos pessoais e manter os impessoais no singular completa o cuidado necessário para um texto correto."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o Texto I, nas áreas de uso comunitário,",
        options: [
          "o modo de organizar a produção pode ser coletivo (famílias trabalhando juntas e dividindo a colheita) ou individual (cada família decidindo o que plantar e o destino de sua produção).",
          "todas as famílias são proibidas de decidir individualmente o destino de sua colheita.",
          "não existe nenhuma forma de trabalho coletivo na mesma roça.",
          "apenas grandes proprietários particulares podem cultivar alimentos.",
          "as reservas extrativistas não possuem organização social própria."
        ],
        answer: 0,
        comment: "Os parágrafos 2 e 3 descrevem exatamente essas duas formas de organização produtiva nas áreas comunitárias.",
        tip: "Localize nos parágrafos 2 e 3 a distinção entre produção coletiva e individual por família."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de apresentar o caso em que cada família cultiva sua própria roça e define o destino de sua produção (parágrafo 3), o autor",
        options: [
          "conclui que reconhecer essa diferença garante o registro fiel tanto das iniciativas coletivas quanto do trabalho individual de cada família.",
          "afirma que áreas comunitárias não participam de levantamentos estatísticos.",
          "critica a venda ou troca de excedentes por famílias extrativistas.",
          "descreve a demarcação física de fazendas particulares.",
          "nega que existam roças coletivas em terras indígenas."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto apontando a importância dessa distinção.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No último parágrafo do Texto I, em \"Reconhecer essa diferença garante que o levantamento registre fielmente\", a expressão \"essa diferença\" retoma",
        options: [
          "a distinção entre a produção coletiva (trabalho conjunto com divisão) e a produção individual de cada família nas áreas comunitárias.",
          "a distância geográfica entre cidades e florestas.",
          "a diferença de preço entre produtos vendidos na feira.",
          "a separação entre fazendas particulares e estradas.",
          "a divisão entre estados e distritos."
        ],
        answer: 0,
        comment: "'Essa diferença' retoma o contraste entre os parágrafos 2 e 3.",
        tip: "'Essa diferença' sintetiza os dois modelos descritos antes."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"embora o território seja comunitário, cada família cultiva sua própria roça\", o conectivo \"embora\" expressa",
        options: [
          "concessão.",
          "causalidade.",
          "conclusão.",
          "finalidade.",
          "tempo futuro."
        ],
        answer: 0,
        comment: "'Embora' é conjunção concessiva, admitindo o caráter comunitário do território sem impedir o cultivo familiar individual.",
        tip: "'Embora' = conjunção concessiva."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No quarto parágrafo do Texto I, a palavra \"iniciativas\" (em \"tanto as iniciativas coletivas quanto o trabalho individual\") aproxima-se do sentido de",
        options: [
          "empreendimentos / atividades.",
          "omissões.",
          "proibições.",
          "dúvidas.",
          "desistências."
        ],
        answer: 0,
        comment: "No contexto produtivo, 'iniciativas coletivas' equivale a atividades ou empreendimentos realizados em conjunto.",
        tip: "Descarte antônimos como 'omissões', 'proibições' e 'desistências'."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T2",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "A revisão gramatical ajuda à redação de textos claros e objetivos.",
          "Os candidatos foram à pé até o local da prova.",
          "Não houve dúvida quanto à nenhuma regra de pontuação.",
          "O caderno foi entregue à ele no posto.",
          "A aula começa à partir das dezenove horas."
        ],
        answer: 0,
        comment: "'Ajuda à redação' (no sentido de prestar auxílio a + a redação) admite crase corretamente. Nas demais, a crase é proibida antes de 'pé', 'nenhuma', pronome 'ele' e 'partir'.",
        tip: "Crase proibida antes de masculino, pronome indefinido/pessoal e verbo."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T2",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "Os pontos essenciais da gramática, ajudam a redigir com clareza.",
          "Na pontuação, lembrar que não se separa o sujeito do seu verbo elimina erros comuns.",
          "O uso indevido do acento grave, prejudica a correção do texto.",
          "Os verbos impessoais, permanecem sempre no singular.",
          "O cuidado necessário na escrita, evita ambiguidades."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial deslocado ('Na pontuação'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Nunca separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T2",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem situações em que todas as famílias trabalham na mesma roça.",
          "Fazem muitos anos que aquela reserva extrativista foi criada.",
          "Houveram dúvidas sobre o preenchimento do questionário.",
          "Falta orientações claras sobre o uso da vírgula.",
          "Devem haver poucas comunidades coletivas nesse município."
        ],
        answer: 0,
        comment: "'Existem situações' concorda com o sujeito plural 'situações'. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam orientações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, ocorre crase quando",
        options: [
          "há preposição exigida pelo termo anterior somada ao artigo feminino.",
          "se separa o sujeito do seu verbo por meio de vírgula.",
          "o verbo impessoal é conjugado na terceira pessoa do plural.",
          "há um verbo no infinitivo logo após a preposição.",
          "se utiliza um pronome pessoal depois do verbo."
        ],
        answer: 0,
        comment: "O segundo parágrafo explica literalmente que a crase resulta da preposição exigida pelo termo anterior somada ao artigo feminino.",
        tip: "Crase = preposição 'a' + artigo feminino 'a(s)'."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "revisar pontuação, crase e concordância garante textos claros, precisos e livres de ambiguidade.",
          "a gramática normativa serve apenas para decorar regras sem utilidade prática.",
          "separar sujeito e verbo com vírgula melhora a leitura.",
          "verbos impessoais devem ir para o plural quando há complemento.",
          "verificar a regência do termo anterior dispensa observar o artigo."
        ],
        answer: 0,
        comment: "Os três parágrafos convergem para a importância prática da revisão gramatical.",
        tip: "Busque a síntese fiel aos três parágrafos do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No último parágrafo do Texto II, a locução inicial \"Por fim\" introduz",
        options: [
          "o encerramento / último item da enumeração de cuidados gramaticais.",
          "uma oposição.",
          "uma condição negativa.",
          "uma causa exclusiva.",
          "uma comparação."
        ],
        answer: 0,
        comment: "'Por fim' marca a conclusão da sequência iniciada com pontuação e crase.",
        tip: "'Por fim' = finalmente, concluindo."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "gramática — ambiguidade — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "vírgula — dêem — saude"
        ],
        answer: 0,
        comment: "'Gramática' (proparoxítona), 'ambiguidade' (sem trema nem acento, conforme o Acordo Ortográfico) e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Após o Acordo Ortográfico, 'ambiguidade', 'linguiça' e 'tranquilo' não levam trema nem acento."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A revisão começou _______ meia hora e trata _______ pontos essenciais da gramática.\"",
        options: [
          "há — acerca dos",
          "a — há cerca dos",
          "há — à cerca dos",
          "a — acerca dos",
          "há cerca — a cerca dos"
        ],
        answer: 0,
        comment: "'Há meia hora' = tempo passado; 'acerca dos pontos' = sobre os pontos.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "O cuidado com a concordância evita erros na redação.",
          "Os estudantes assistiram a aula de revisão gramatical.",
          "Eles obedeceram todas as regras de pontuação.",
          "O candidato preferiu pular a revisão do que reler o texto.",
          "A equipe informou os candidatos sobre o gabarito."
        ],
        answer: 0,
        comment: "'Cuidado com a concordância' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No primeiro parágrafo do Texto II, em \"redigir comunicações claras e livres de ambiguidade\", o vocábulo \"claras\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Claras' qualifica 'comunicações', sendo um adjetivo.",
        tip: "Palavra que qualifica substantivo ('comunicações claras') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Gráficos de Setores / Porcentagem",
        stem: `Com base no gráfico de áreas de exploração comunitária: ${SVG_PIE_S19} a quantidade de comunidades com exploração individual por família supera a de exploração coletiva em`,
        options: [
          "16 unidades.",
          "20 unidades.",
          "24 unidades.",
          "28 unidades.",
          "32 unidades."
        ],
        answer: 2,
        comment: "Individual = 32; Coletiva = 8. Diferença: 32 - 8 = 24 unidades.",
        tip: "80% - 20% = 60% de 40 = 24 unidades."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em uma reserva extrativista com 250 famílias, 68% participam da coleta de castanha e 44% participam da coleta de açaí. Sabendo que todas participam de pelo menos uma dessas atividades, quantas famílias participam de AMBAS?",
        options: [
          "20.",
          "25.",
          "30.",
          "35.",
          "40."
        ],
        answer: 2,
        comment: "68% + 44% = 112% → excesso de 12% na interseção. 12% de 250 = 0,12 × 250 = 30 famílias.",
        tip: "Some as porcentagens (112%) e subtraia 100% → 12% de 250 = 30."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "Uma produção coletiva de 1.500 kg de farinha foi dividida: 2/5 ficaram para consumo interno das famílias e, do restante, 2/3 foram vendidos na cooperativa. Quantos quilogramas ainda sobraram?",
        options: [
          "200 kg.",
          "250 kg.",
          "300 kg.",
          "350 kg.",
          "400 kg."
        ],
        answer: 2,
        comment: "Consumo: 2/5 de 1.500 = 600 kg → restam 900 kg. Venda: 2/3 de 900 = 600 kg → sobram 900 - 600 = 300 kg.",
        tip: "1.500 - 600 = 900 kg restantes; sobram 1/3 de 900 = 300 kg."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Um recenseador aplica 16 questionários familiares em 4 dias de trabalho na comunidade. Mantendo o mesmo ritmo, quantos questionários aplicará em 11 dias?",
        options: [
          "36.",
          "40.",
          "44.",
          "48.",
          "52."
        ],
        answer: 2,
        comment: "16 / 4 = 4 por dia → 11 × 4 = 44 questionários.",
        tip: "4 por dia × 11 dias = 44."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O dobro de um número somado à sua metade é igual a 75. Qual é esse número?",
        options: [
          "20.",
          "25.",
          "30.",
          "35.",
          "40."
        ],
        answer: 2,
        comment: "2x + x/2 = 75 → 2,5x = 75 → x = 75 / 2,5 = 30.",
        tip: "2 × 30 + 15 = 60 + 15 = 75 → x = 30."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma área comunitária mede 24,5 km². Em hectares (1 km² = 100 ha), essa área corresponde a",
        options: [
          "245 ha.",
          "2.450 ha.",
          "24.500 ha.",
          "245.000 ha.",
          "2,45 ha."
        ],
        answer: 1,
        comment: "24,5 × 100 = 2.450 hectares.",
        tip: "Multiplique km² por 100."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Uma roça comunitária retangular tem 95 m de comprimento e 40 m de largura. Sua área, em m², é",
        options: [
          "270 m².",
          "1.900 m².",
          "3.600 m².",
          "3.800 m².",
          "7.600 m²."
        ],
        answer: 3,
        comment: "95 × 40 = 190 × 20 = 3.800 m².",
        tip: "Dobre 95 (190) e divida 40 por 2 (20): 190 × 20 = 3.800 m²."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um tanque comunitário tem 5,4 m³ de volume. Em litros (1 m³ = 1.000 L), esse volume é",
        options: [
          "54 litros.",
          "540 litros.",
          "5.400 litros.",
          "54.000 litros.",
          "0,54 litro."
        ],
        answer: 2,
        comment: "5,4 × 1.000 = 5.400 litros.",
        tip: "Multiplique m³ por 1.000."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Cinco famílias dividiram igualmente o valor de R$ 1.425,00 obtido na venda coletiva de castanha. Quanto cada família recebeu?",
        options: [
          "R$ 275,00.",
          "R$ 280,00.",
          "R$ 285,00.",
          "R$ 290,00.",
          "R$ 295,00."
        ],
        answer: 2,
        comment: "1.425 / 5 = R$ 285,00.",
        tip: "1.000 / 5 = 200; 425 / 5 = 85 → R$ 285,00."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "As quantidades de famílias em cinco aldeias são: 18, 26, 14, 30 e 22. A média aritmética e a mediana dessas quantidades são, respectivamente,",
        options: [
          "22 e 22.",
          "22 e 26.",
          "21 e 22.",
          "23 e 22.",
          "22 e 18."
        ],
        answer: 0,
        comment: "Soma = 18 + 26 + 14 + 30 + 22 = 110 → Média = 110 / 5 = 22. Ordem crescente: 14, 18, [22], 26, 30 → Mediana = 22.",
        tip: "Ordene: 14, 18, 22, 26, 30 → mediana = 22; média = 110 / 5 = 22."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:250.000, a distância entre duas aldeias mede 6,8 cm. Na realidade, essa distância é",
        options: [
          "1,7 km.",
          "6,8 km.",
          "13,6 km.",
          "17 km.",
          "68 km."
        ],
        answer: 3,
        comment: "6,8 × 250.000 = 1.700.000 cm = 17.000 m = 17 km.",
        tip: "Na escala 1:250.000, 1 cm = 2,5 km → 6,8 × 2,5 = 17 km."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um bloco retangular tem 6 cm de comprimento, 5 cm de largura e 4 cm de altura. Seu volume, em cm³, é",
        options: [
          "15 cm³.",
          "30 cm³.",
          "60 cm³.",
          "120 cm³.",
          "148 cm³."
        ],
        answer: 3,
        comment: "6 × 5 × 4 = 120 cm³.",
        tip: "6 × 5 = 30; 30 × 4 = 120 cm³."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em uma reserva com 96 famílias, a razão entre famílias extrativistas e famílias agricultoras é de 5 para 3. Quantas são extrativistas?",
        options: [
          "36.",
          "48.",
          "54.",
          "60.",
          "72."
        ],
        answer: 3,
        comment: "Total de partes = 5 + 3 = 8. Cada parte = 96 / 8 = 12. Extrativistas = 5 × 12 = 60.",
        tip: "96 / 8 = 12 por parte → 5 × 12 = 60."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "MDC",
        stem: "Uma cooperativa quer dividir 54 kg de castanha e 72 kg de cacau em pacotes iguais com o maior peso inteiro possível, sem misturar nem sobrar. Qual será o peso de cada pacote?",
        options: [
          "6 kg.",
          "9 kg.",
          "12 kg.",
          "18 kg.",
          "27 kg."
        ],
        answer: 3,
        comment: "MDC(54, 72) = 18 kg (pois 54 = 3 × 18 e 72 = 4 × 18).",
        tip: "18 divide 54 e 72 → MDC = 18 kg."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Sistema do 1º Grau",
        stem: "A soma de dois números é 86, e a diferença entre eles é 22. Qual é o maior número?",
        options: [
          "32.",
          "43.",
          "54.",
          "64.",
          "75."
        ],
        answer: 2,
        comment: "(86 + 22) / 2 = 108 / 2 = 54.",
        tip: "Maior = (Soma + Diferença) / 2 = 108 / 2 = 54."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária — Produção Coletiva vs. Individual",
        stem: "De acordo com a página 66 da apostila, nas áreas de exploração comunitária (como terras indígenas, reservas indígenas e reservas extrativistas), preenche-se",
        options: [
          "apenas 1 questionário quando a produção é coletiva (trabalham juntos numa mesma área e dividem a produção), e 1 questionário para cada família quando a produção é individual (cada família decide o que produzir e o destino).",
          "sempre apenas 1 questionário, mesmo quando cada família produz separadamente.",
          "sempre 1 questionário por morador adulto.",
          "nenhum questionário, pois áreas comunitárias são excluídas.",
          "dois questionários idênticos por família."
        ],
        answer: 0,
        comment: "Página 66.",
        tip: "Coletiva = 1 | Individual = 1 por família."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Reservas Extrativistas — Base de Subsistência",
        stem: "Segundo as notas da página 66, as reservas extrativistas são áreas utilizadas por populações tradicionais cuja subsistência baseia-se",
        options: [
          "no extrativismo, complementado por agricultura de subsistência e criação de animais de pequeno porte, visando à proteção dos meios de vida e ao uso sustentável.",
          "na mineração industrial pesada.",
          "em resorts turísticos.",
          "na monocultura extensiva sem controle ambiental.",
          "na criação de animais de laboratório."
        ],
        answer: 0,
        comment: "Nota 4 da página 66.",
        tip: "Reserva extrativista = extrativismo + subsistência/pequeno porte + uso sustentável."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs — Autodeclaração e Multiplicidade",
        stem: "De acordo com a página 40, a declaração de pertencimento a Povos e Comunidades Tradicionais",
        options: [
          "é autodeclaratória, sem questionamentos ou julgamentos pelo recenseador, admitindo-se inclusive a multiplicidade de identidades.",
          "exige certidão de registro civil.",
          "proíbe declarar mais de uma identidade.",
          "é escolhida pelo recenseador.",
          "só vale com autorização do prefeito."
        ],
        answer: 0,
        comment: "Página 40.",
        tip: "PCTs = autodeclaração + multiplicidade aceita."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "AIOs e Convenção 169 da OIT",
        stem: "Sobre Áreas de Interesse Operacional (AIOs) e consulta prévia às lideranças de PCTs (p. 41–42),",
        options: [
          "a consulta prévia respalda-se na Convenção 169 da OIT, as AIOs independem da setorização e ativam perguntas específicas no DMC, e em Terras Indígenas pode haver apoio de guia-intérprete (FUNAI/SESAI).",
          "as AIOs coincidem sempre com um município inteiro.",
          "a consulta prévia é proibida.",
          "em Terras Indígenas 100% falam português.",
          "o sigilo estatístico não se aplica às respostas individuais."
        ],
        answer: 0,
        comment: "Páginas 41 e 42.",
        tip: "OIT 169 + AIO no DMC + guia-intérprete (FUNAI/SESAI) + sigilo."
      },
      {
        num: 35,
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
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Subsistência vs. Lazer e Excluídos",
        stem: "De acordo com as páginas 52 a 54, são excluídos da coleta do 12º Censo Agropecuário:",
        options: [
          "animais de estimação, lazer/passatempo exclusivo, laboratório/vacinas, estações experimentais, hortos, hotéis-fazenda, conventos, hospitais, escolas profissionalizantes e prisões.",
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
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Extrativistas sem terra própria, apicultores em terras de terceiros, criadores em beira de estradas e produtores que saíram de terras arrendadas antes de 31/12/2026 (p. 57–58)",
        options: [
          "são recenseados como produtores sem área e respondem ao questionário.",
          "são excluídos do censo.",
          "são registrados como hotéis-fazenda.",
          "não respondem a nenhum questionário.",
          "são classificados como massas d'água."
        ],
        answer: 0,
        comment: "Páginas 57 e 58.",
        tip: "Produtor sem área responde ao questionário."
      },
      {
        num: 38,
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
        num: 39,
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
        num: 40,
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
        num: 41,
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
        num: 42,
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
        num: 43,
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
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Sigilo Estatístico no Endereço",
        stem: "No CNEFE (p. 47), incluir nome ou apelido de moradores no endereço ou ponto de referência é proibido porque fere",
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
