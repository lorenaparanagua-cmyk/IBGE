/**
 * AProve — Simulado 09 Completo (17/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S9 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Endereços atualizados no CNEFE por dia">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Endereços Atualizados no CNEFE por Dia</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">25</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">50</text>
        <rect x="86" y="84" width="52" height="84" rx="4" fill="#1D5FD1"/><text x="112" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">35</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Seg</text>
        <rect x="176" y="60" width="52" height="108" rx="4" fill="#0F2D52"/><text x="202" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">45</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Ter</text>
        <rect x="266" y="96" width="52" height="72" rx="4" fill="#1D5FD1"/><text x="292" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">30</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Qua</text>
        <rect x="356" y="72" width="52" height="96" rx="4" fill="#1D5FD1"/><text x="382" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">40</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Qui</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 9,
    title: "Simulado 09",
    date: "17/12/2026",
    focus: "Endereço CNEFE (7 Componentes), Sigilo Estatístico e Sistemas do 1º Grau",
    texts: {
      T1: {
        title: "Dar endereço ao que parecia invisível no mapa",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Nas cidades, localizar uma residência costuma ser tarefa simples: basta observar o nome da rua, o número na fachada e o código postal. No meio rural, porém, muitas propriedades ficam ao longo de estradas extensas, ramais sem placa ou comunidades onde as casas não possuem numeração.",
          "Nessas situações, registrar um endereço completo exige cuidado com cada detalhe. Informar o nome oficial ou local da estrada, identificar o povoado ou assentamento e descrever um ponto de referência claro permitem que qualquer equipe encontre o local sem depender de adivinhações.",
          "Ao mesmo tempo, a descrição deve respeitar rigorosamente a privacidade dos moradores. Em vez de usar o nome ou o apelido do proprietário como referência, utilizam-se marcos físicos permanentes, como uma ponte, uma escola pública ou o cruzamento de duas vias.",
          "Quando esse cadastro é bem feito, o campo ganha visibilidade nos mapas oficiais, facilitando desde pesquisas estatísticas até serviços essenciais como entregas, ambulâncias e programas de apoio rural."
        ]
      },
      T2: {
        title: "Organizar informações para resolver problemas do dia a dia",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Muitos problemas práticos envolvem duas quantidades desconhecidas que se relacionam entre si — por exemplo, o preço de dois tipos de insumos ou o número de visitas feitas em turnos diferentes.",
          "Quando anotamos cada informação com clareza e montamos as relações passo a passo, o que parecia confuso torna-se simples de resolver. Comparar os dados disponíveis evita palpites e conduz ao resultado exato.",
          "Esse mesmo raciocínio organizado vale para qualquer conferência técnica: separar cada dado no seu devido lugar impede misturas e garante respostas seguras."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o segundo parágrafo do Texto I, registrar o nome da estrada, o povoado e um ponto de referência claro em áreas rurais sem numeração permite",
        options: [
          "que qualquer equipe encontre o local sem depender de adivinhações.",
          "substituir a visita presencial ao estabelecimento rural.",
          "usar o nome do proprietário como referência principal.",
          "dispensar o código postal em todas as cidades brasileiras.",
          "eliminar a necessidade de mapas oficiais."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma literalmente que esses elementos permitem que qualquer equipe encontre o local sem depender de adivinhações.",
        tip: "Localize no 2º parágrafo o resultado direto de preencher esses componentes."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de explicar que se devem usar marcos físicos permanentes em vez de nomes ou apelidos de moradores (parágrafo 3), o autor",
        options: [
          "conclui que um cadastro bem feito dá visibilidade ao campo e facilita pesquisas e serviços essenciais.",
          "afirma que nas cidades não existem placas de rua.",
          "critica a instalação de escolas públicas e pontes no interior.",
          "defende que os endereços rurais fiquem sem ponto de referência.",
          "nega que ambulâncias precisem de localização precisa."
        ],
        answer: 0,
        comment: "O quarto parágrafo apresenta os benefícios sociais e operacionais de um cadastro bem feito.",
        tip: "Leia o 4º parágrafo para identificar a conclusão logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, em \"Nessas situações, registrar um endereço completo exige cuidado\", a expressão \"Nessas situações\" retoma",
        options: [
          "os casos em que propriedades rurais ficam em estradas extensas, ramais sem placa ou comunidades sem numeração.",
          "as ruas numeradas das grandes capitais.",
          "os serviços de ambulâncias e entregas.",
          "os cruzamentos de avenidas asfaltadas.",
          "os mapas antigos sem cadastro."
        ],
        answer: 0,
        comment: "'Nessas situações' sintetiza as dificuldades de endereçamento rural descritas no primeiro parágrafo.",
        tip: "'Nessas situações' retoma o cenário descrito no parágrafo anterior."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, a expressão inicial \"Ao mesmo tempo\" estabelece ideia de",
        options: [
          "simultaneidade / concomitância de cuidados.",
          "causa exclusiva.",
          "condição negativa.",
          "conclusão final.",
          "comparação de inferioridade."
        ],
        answer: 0,
        comment: "'Ao mesmo tempo' indica que o cuidado com a localização ocorre simultaneamente ao respeito à privacidade.",
        tip: "'Ao mesmo tempo' = simultaneidade."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, o adjetivo \"permanentes\" (em \"marcos físicos permanentes\") aproxima-se do sentido de",
        options: [
          "duradouros.",
          "provisórios.",
          "passageiros.",
          "móveis.",
          "secretos."
        ],
        answer: 0,
        comment: "Marcos físicos permanentes são pontos fixos e duradouros na paisagem (como pontes ou escolas).",
        tip: "Descarte antônimos como 'provisórios', 'passageiros' e 'móveis'."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "O cadastro deu maior visibilidade à zona rural do município.",
          "Os agentes foram à cavalo até o fim do ramal.",
          "Eles não fizeram menção à nenhum morador no formulário.",
          "O aviso foi entregue à ele no posto.",
          "A conferência começa à partir das oito horas."
        ],
        answer: 0,
        comment: "'Deu visibilidade à zona rural' une preposição 'a' + artigo feminino 'a' ('a zona rural'). Não ocorre crase antes de 'cavalo', 'nenhum', pronome 'ele' nem em 'a partir de'.",
        tip: "Troque 'a zona rural' por 'o campo': 'deu visibilidade ao campo' → 'à zona rural'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "O ponto de referência claro, ajuda a localizar a propriedade.",
          "No meio rural, muitas propriedades ficam ao longo de estradas extensas.",
          "Os marcos físicos permanentes, substituem nomes de moradores.",
          "O cadastro completo, facilita o atendimento de serviços essenciais.",
          "As equipes de campo, conferem cada detalhe do endereço."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar deslocado ('No meio rural'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Nunca separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem propriedades rurais sem numeração nas fachadas.",
          "Fazem muitos anos que aquela ponte foi inaugurada.",
          "Houveram dúvidas sobre o nome oficial do ramal.",
          "Falta informações sobre o cruzamento das estradas.",
          "Devem haver poucos marcos físicos nesse trecho."
        ],
        answer: 0,
        comment: "'Existem propriedades' concorda com o sujeito plural 'propriedades'. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, anotar cada informação com clareza e montar as relações passo a passo",
        options: [
          "torna simples o que parecia confuso e conduz ao resultado exato sem palpites.",
          "aumenta a dúvida entre duas quantidades desconhecidas.",
          "substitui a necessidade de conferir os dados disponíveis.",
          "mistura informações diferentes no mesmo espaço.",
          "impede a resolução de problemas práticos."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma exatamente que isso torna simples o que parecia confuso, evita palpites e conduz ao resultado exato.",
        tip: "Busque a correspondência direta com o 2º parágrafo."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "organizar e separar cada dado com método facilita a solução de problemas e garante respostas seguras.",
          "palpites rápidos são preferíveis à conferência passo a passo.",
          "problemas com duas quantidades desconhecidas não têm solução exata.",
          "misturar dados facilita o trabalho técnico.",
          "anotar informações atrasa a conferência."
        ],
        answer: 0,
        comment: "Os parágrafos 2 e 3 sintetizam a importância da organização metódica dos dados.",
        tip: "A tese central une método/organização com exatidão/segurança."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No último parágrafo do Texto II, a expressão \"Esse mesmo raciocínio organizado\" retoma",
        options: [
          "a prática de anotar informações com clareza e montar relações passo a passo.",
          "o uso de palpites sem conferência.",
          "a mistura de dados em um único campo.",
          "a confusão entre preços diferentes.",
          "a falta de informações disponíveis."
        ],
        answer: 0,
        comment: "Retoma o método descrito no parágrafo anterior.",
        tip: "'Esse mesmo' remete à ideia explicada imediatamente antes."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "raciocínio — prático — possível",
          "número — vôo — dúvida",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "exato — dêem — saude"
        ],
        answer: 0,
        comment: "'Raciocínio' (paroxítona em ditongo), 'prático' (proparoxítona) e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acentos abolidos ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Verifique sempre ditongos abertos 'ei/oi' e hiatos 'oo/ee'."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A conferência começou _______ quinze minutos e o manual explica _______ do preenchimento do endereço.\"",
        options: [
          "há — acerca",
          "a — há cerca",
          "há — à cerca",
          "a — acerca",
          "há cerca — a cerca"
        ],
        answer: 0,
        comment: "'Há quinze minutos' = tempo passado; 'acerca do preenchimento' = sobre o preenchimento.",
        tip: "'Há' (tempo decorrido) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "O cuidado com os dados conduz ao resultado exato.",
          "Os técnicos assistiram o treinamento no posto.",
          "Eles obedeceram todas as normas do manual.",
          "O agente preferiu anotar no papel do que usar o aparelho.",
          "A equipe informou os moradores sobre a visita."
        ],
        answer: 0,
        comment: "'Conduz ao resultado' está correto (conduzir a + o). 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelo verbo."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"torna-se simples de resolver\", o vocábulo \"simples\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Simples' funciona como predicativo do sujeito, classificando-se como adjetivo.",
        tip: "Característica atribuída ao sujeito ('o que parecia confuso torna-se simples') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Sistemas do 1º Grau",
        stem: "Em um posto censitário, 4 pranchetas e 3 blocos custam juntos R$ 78,00. Já 2 pranchetas e 3 blocos dos mesmos modelos custam juntos R$ 54,00. Qual é o preço de cada prancheta?",
        options: [
          "R$ 10,00.",
          "R$ 12,00.",
          "R$ 14,00.",
          "R$ 15,00.",
          "R$ 18,00."
        ],
        answer: 1,
        comment: "Subtraindo a 2ª equação da 1ª: (4p + 3b) - (2p + 3b) = 78 - 54 → 2p = 24 → p = R$ 12,00.",
        tip: "Como '3 blocos' aparece igual nas duas compras, a diferença (R$ 24,00) corresponde diretamente a 2 pranchetas."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Sistemas do 1º Grau",
        stem: "A soma das idades de dois técnicos é 68 anos, e a diferença entre elas é 14 anos. Qual é a idade do técnico mais novo?",
        options: [
          "25 anos.",
          "27 anos.",
          "29 anos.",
          "31 anos.",
          "41 anos."
        ],
        answer: 1,
        comment: "x + y = 68 e x - y = 14 → 2x = 82 → x = 41. Mais novo: y = 68 - 41 = 27 anos.",
        tip: "Menor = (Soma - Diferença) / 2 = (68 - 14) / 2 = 54 / 2 = 27."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Sistemas do 1º Grau",
        stem: "Em um estacionamento há carros (4 rodas) e motos (2 rodas), totalizando 22 veículos e 68 rodas. Quantos carros há nesse estacionamento?",
        options: [
          "10.",
          "12.",
          "14.",
          "16.",
          "18."
        ],
        answer: 1,
        comment: "c + m = 22 e 4c + 2m = 68 → 2c + m = 34. Subtraindo: c = 34 - 22 = 12 carros (e 10 motos).",
        tip: "Divida a equação das rodas por 2 (2c + m = 34) e subtraia o total de veículos (c + m = 22) → c = 12."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Dos 240 endereços de uma lista prévia, 75% foram confirmados sem alteração e os demais precisaram de atualização. Quantos endereços precisaram de atualização?",
        options: [
          "40.",
          "50.",
          "60.",
          "75.",
          "180."
        ],
        answer: 2,
        comment: "100% - 75% = 25% (1/4). 1/4 de 240 = 60 endereços.",
        tip: "25% = dividir por 4 → 240 / 4 = 60."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "Um agente percorreu 3/5 de uma estrada de 75 km pela manhã e 2/3 do restante à tarde. Quantos quilômetros ainda faltam?",
        options: [
          "10 km.",
          "15 km.",
          "20 km.",
          "25 km.",
          "30 km."
        ],
        answer: 0,
        comment: "Manhã: 3/5 de 75 = 45 km → restam 30 km. Tarde: 2/3 de 30 = 20 km → faltam 30 - 20 = 10 km.",
        tip: "75 - 45 = 30 km restantes; 2/3 de 30 = 20 km; sobram 10 km."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Regra de Três Inversa",
        stem: "Se 9 agentes concluem a atualização cadastral de um bairro em 8 dias, em quantos dias 6 agentes fariam o mesmo trabalho, mantendo o ritmo?",
        options: [
          "10 dias.",
          "11 dias.",
          "12 dias.",
          "14 dias.",
          "15 dias."
        ],
        answer: 2,
        comment: "Inversa: 6 × x = 9 × 8 → 6x = 72 → x = 12 dias.",
        tip: "9 × 8 = 72; 72 / 6 = 12 dias."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Conversão de Unidades",
        stem: "Uma fazenda possui 1.600 hectares. Essa área equivale, em km² (1 km² = 100 ha), a",
        options: [
          "1,6 km².",
          "16 km².",
          "160 km².",
          "1.600 km².",
          "16.000 km²."
        ],
        answer: 1,
        comment: "1.600 / 100 = 16 km².",
        tip: "Divida hectares por 100 para converter em km²."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um lote trapezoidal tem bases de 20 m e 12 m e altura de 8 m. A área desse lote, em m², é",
        options: [
          "96 m².",
          "112 m².",
          "128 m².",
          "160 m².",
          "256 m²."
        ],
        answer: 2,
        comment: "Área = [(20 + 12) × 8] / 2 = (32 × 8) / 2 = 32 × 4 = 128 m².",
        tip: "(20 + 12) / 2 = 16; 16 × 8 = 128 m²."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um reservatório tem 6.400 litros de água. Em metros cúbicos (1 m³ = 1.000 L), esse volume é",
        options: [
          "0,64 m³.",
          "6,4 m³.",
          "64 m³.",
          "640 m³.",
          "6.400 m³."
        ],
        answer: 1,
        comment: "6.400 / 1.000 = 6,4 m³.",
        tip: "Divida litros por 1.000 para passar para m³."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um técnico gastou R$ 138,40 em combustível e R$ 46,60 em alimentação. Pagando com R$ 200,00, recebeu de troco",
        options: [
          "R$ 13,00.",
          "R$ 14,00.",
          "R$ 15,00.",
          "R$ 16,00.",
          "R$ 25,00."
        ],
        answer: 2,
        comment: "138,40 + 46,60 = R$ 185,00. Troco = 200 - 185 = R$ 15,00.",
        tip: "0,40 + 0,60 = 1,00 → 138 + 46 + 1 = 185; 200 - 185 = 15."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Totalização",
        stem: `Com base no gráfico de endereços atualizados por dia: ${SVG_BAR_S9} o total de endereços atualizados nos quatro dias foi`,
        options: [
          "130.",
          "140.",
          "150.",
          "160.",
          "170."
        ],
        answer: 2,
        comment: "35 + 45 + 30 + 40 = 150 endereços.",
        tip: "(35 + 45) + (30 + 40) = 80 + 70 = 150."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "Os números de endereços novos incluídos em cinco setores foram: 5, 9, 4, 12 e 5. A média aritmética e a mediana desses cinco valores são, respectivamente,",
        options: [
          "7 e 5.",
          "7 e 9.",
          "6 e 5.",
          "7 e 4.",
          "8 e 5."
        ],
        answer: 0,
        comment: "Soma = 5 + 9 + 4 + 12 + 5 = 35 → Média = 35 / 5 = 7. Ordem crescente: 4, 5, [5], 9, 12 → Mediana = 5.",
        tip: "Ordene: 4, 5, 5, 9, 12 → mediana = 5; média = 35 / 5 = 7."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:50.000, um trecho de estrada mede 9 cm. Na realidade, esse trecho mede",
        options: [
          "4,5 km.",
          "9 km.",
          "18 km.",
          "45 km.",
          "90 km."
        ],
        answer: 0,
        comment: "9 × 50.000 = 450.000 cm = 4.500 m = 4,5 km.",
        tip: "Na escala 1:50.000, 1 cm = 0,5 km → 9 × 0,5 = 4,5 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Uma caixa retangular fechada tem dimensões 5 cm, 4 cm e 3 cm. Sua área total externa, em cm², é",
        options: [
          "47 cm².",
          "60 cm².",
          "94 cm².",
          "108 cm².",
          "120 cm²."
        ],
        answer: 2,
        comment: "Área total = 2 × (5×4 + 5×3 + 4×3) = 2 × (20 + 15 + 12) = 2 × 47 = 94 cm².",
        tip: "Não confunda área total (94 cm²) com volume (5 × 4 × 3 = 60 cm³)."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um lote de 108 endereços, a razão entre endereços rurais e urbanos é de 7 para 2. Quantos endereços são urbanos?",
        options: [
          "12.",
          "18.",
          "24.",
          "36.",
          "84."
        ],
        answer: 2,
        comment: "Total de partes = 7 + 2 = 9. Cada parte = 108 / 9 = 12. Urbanos = 2 × 12 = 24.",
        tip: "108 / 9 = 12 por parte → urbanos = 2 × 12 = 24."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "CNEFE — Finalidade e Importância",
        stem: "O Cadastro Nacional de Endereços para Fins Estatísticos (CNEFE) (p. 43) tem como finalidade",
        options: [
          "reunir e manter atualizados os endereços e suas coordenadas geográficas para apoiar os censos e pesquisas do IBGE.",
          "emitir carnês de IPTU para prefeituras.",
          "registrar contratos bancários de financiamento rural.",
          "substituir o cartório de registro de imóveis.",
          "definir o valor do frete agrícola."
        ],
        answer: 0,
        comment: "O CNEFE organiza e atualiza endereços e coordenadas para as operações estatísticas do IBGE (p. 43).",
        tip: "CNEFE = Cadastro Nacional de Endereços para Fins Estatísticos."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE — Os 7 Componentes",
        stem: "De acordo com a página 43, os 7 componentes do endereço no CNEFE são:",
        options: [
          "Logradouro; Localidade; CEP; Número e modificador; Complemento; Ponto de referência; e Coordenadas geográficas.",
          "Nome do produtor; CPF; Telefone; Rua; Número; Bairro; e Estado.",
          "Geocódigo; Setor; Distrito; Subdistrito; Município; UF; e Região.",
          "Logradouro; Número; Bairro; Cidade; Estado; País; e Continente.",
          "Latitude; Longitude; Altitude; Clima; Solo; Relevo; e Vegetação."
        ],
        answer: 0,
        comment: "Lista exata dos 7 componentes do CNEFE na página 43.",
        tip: "7 componentes: Logradouro, Localidade, CEP, Número/modificador, Complemento, Ponto de referência e Coordenadas."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Componente 1 — Logradouro",
        stem: "Sobre o preenchimento do componente \"Logradouro\" (p. 44), assinale a alternativa correta.",
        options: [
          "Deve ser registrado preferencialmente conforme a denominação oficial da prefeitura, sem omissão de termos e sem abreviações (ou, na ausência, pelo nome localmente reconhecido).",
          "Deve ser sempre abreviado ao máximo (ex.: 'R.', 'Av.', 'Est.').",
          "Deve conter o nome completo do proprietário da fazenda.",
          "Deve ser preenchido apenas em áreas urbanas centrais.",
          "Pode ser inventado livremente pelo recenseador."
        ],
        answer: 0,
        comment: "A página 44 determina usar a forma oficial sem omissão nem abreviações, ou o nome localmente reconhecido.",
        tip: "Logradouro: forma oficial completa, sem abreviações."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Componente 2 — Localidade",
        stem: "De acordo com a página 45, no componente \"Localidade\" em áreas rurais,",
        options: [
          "registra-se o nome específico do povoado, comunidade, assentamento ou região rural conhecida localmente, evitando expressões genéricas como 'interior' ou 'zona rural'.",
          "escreve-se obrigatoriamente apenas 'zona rural'.",
          "registra-se o apelido do dono do sítio.",
          "coloca-se o número do CEP repetido.",
          "deixa-se sempre vazio."
        ],
        answer: 0,
        comment: "A página 45 proíbe termos genéricos ('interior', 'zona rural') quando há denominação local específica.",
        tip: "Evite 'zona rural' ou 'interior' no campo Localidade."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Componente 3 — CEP",
        stem: "Sobre o Código de Endereçamento Postal (CEP) no cadastro (p. 45), é correto afirmar que",
        options: [
          "identifica logradouros ou localidades específicas (ou o município inteiro quando não há codificação por logradouro), devendo ser conferido com atenção.",
          "existe apenas nas capitais estaduais.",
          "substitui o logradouro e as coordenadas.",
          "é formado por apenas 3 dígitos.",
          "nunca se aplica a municípios pequenos."
        ],
        answer: 0,
        comment: "A página 45 explica que o CEP pode ser específico por logradouro/localidade ou único para o município.",
        tip: "Municípios sem CEP por rua possuem CEP único municipal."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Componente 4 — Número e Modificador",
        stem: "No componente \"Número e modificador\" (p. 46), o modificador tem como função",
        options: [
          "acompanhar o número para complementar a identificação numérica no logradouro, como 'KM' em rodovias ou letras como 'A'/'B'.",
          "identificar o estado civil do produtor.",
          "registrar a área total em hectares.",
          "informar a quantidade de empregados.",
          "substituir o nome do município."
        ],
        answer: 0,
        comment: "Modificador acompanha o número (ex.: 42 KM, 15 B) (p. 46).",
        tip: "Modificador = acompanha o número (KM, B)."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Componente 5 — Complemento",
        stem: "De acordo com a página 46, o componente \"Complemento\" é utilizado para",
        options: [
          "individualizar diferentes unidades vinculadas a um mesmo endereço básico (como casa, apartamento, lote, gleba, chácara, sítio).",
          "escrever o nome e o CPF do morador.",
          "substituir a latitude e a longitude.",
          "indicar o partido político do prefeito.",
          "anotar o saldo bancário do informante."
        ],
        answer: 0,
        comment: "Complemento individualiza unidades dentro do mesmo endereço básico (p. 46).",
        tip: "Complemento = casa, apto, lote, gleba, bloco, fundo."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Componente 6 — Ponto de Referência",
        stem: "Segundo as páginas 46 e 47, o \"Ponto de referência\" é obrigatório quando",
        options: [
          "o endereço não possui número nem complemento que permita localizá-lo no logradouro (situação muito comum em áreas rurais).",
          "o imóvel fica em uma avenida numerada do centro.",
          "o produtor possui CNPJ.",
          "o estabelecimento tem mais de 100 hectares.",
          "a entrevista é feita no posto censitário."
        ],
        answer: 0,
        comment: "Quando falta número ou complemento que localize no logradouro, o ponto de referência torna-se obrigatório (p. 47).",
        tip: "Sem número nem complemento localizador = ponto de referência obrigatório."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Sigilo Estatístico — Proibição de Nomes Pessoais",
        stem: "De acordo com a página 47, incluir o nome ou apelido de moradores ou proprietários no endereço ou ponto de referência é",
        options: [
          "proibido, pois identifica individualmente o informante e fere o sigilo estatístico.",
          "obrigatório em toda propriedade rural sem placa.",
          "recomendado sempre que o produtor autorizar verbalmente.",
          "permitido apenas quando o nome for curto.",
          "exigido pelo CNEFE em todos os estados."
        ],
        answer: 0,
        comment: "A página 47 veda a identificação pessoal nos componentes do endereço em respeito ao sigilo estatístico.",
        tip: "Nome/apelido de pessoa no endereço = PROIBIDO (sigilo estatístico)."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Componente 7 — Coordenadas Geográficas",
        stem: "Sobre o componente \"Coordenadas geográficas\" em áreas rurais (p. 48–50), é correto afirmar que",
        options: [
          "a captura deve ser feita manualmente, preferencialmente na entrada da sede do estabelecimento.",
          "deve ser capturada a 10 km de distância da propriedade.",
          "dispensa conferência quando o céu está nublado.",
          "no Brasil apresenta latitude e longitude positivas.",
          "substitui todos os outros 6 componentes do endereço."
        ],
        answer: 0,
        comment: "Captura manual na entrada da sede do estabelecimento em áreas rurais (p. 50).",
        tip: "Rural = captura manual na entrada da sede."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Data e Período de Referência",
        stem: "No 12º Censo Agropecuário, a data de referência (31/12/2026) aplica-se a informações de estoque/existência, enquanto o período de referência (01/01/2026 a 31/12/2026) aplica-se a",
        options: [
          "fluxos de produção, colheita, despesas, receitas e atividades ocorridas ao longo de todo o ano de 2026.",
          "apenas ao mês de janeiro de 2027.",
          "somente ao ano de 2025.",
          "apenas ao dia 31/12/2027.",
          "exclusivamente aos anos anteriores a 2020."
        ],
        answer: 0,
        comment: "O período de referência cobre todo o ano civil de 2026 (01/01/2026 a 31/12/2026) (p. 51).",
        tip: "Data = foto em 31/12/2026 | Período = filme de 01/01/2026 a 31/12/2026."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Unidades Não Recenseáveis — Lazer e Pets",
        stem: "Conforme as páginas 53 e 54, são excluídos da coleta do 12º Censo Agropecuário:",
        options: [
          "criação de cães, gatos ou pássaros domésticos de estimação e cultivo/criação exclusivamente para lazer, passatempo ou deleite.",
          "criação de abelhas para produção comercial de mel.",
          "cultivo de hortaliças para subsistência da família.",
          "aquicultura comercial em tanques.",
          "extrativismo florestal em matas nativas."
        ],
        answer: 0,
        comment: "Pets domésticos e atividades exclusivas de lazer/passatempo/deleite são excluídos (p. 54).",
        tip: "Pets e lazer/passatempo = excluídos."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Um produtor que cultivou feijão em área de vazante de rio em 2026, sem posse permanente da terra (p. 57),",
        options: [
          "é recenseado como produtor sem área.",
          "é excluído do censo.",
          "é registrado como hotel-fazenda.",
          "é considerado massa d'água.",
          "não responde ao questionário."
        ],
        answer: 0,
        comment: "Produtores em vazantes sem área própria delimitada são exemplos de produtores sem área (p. 57).",
        tip: "Produtor em vazante sem terra própria = produtor sem área."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel e Indústrias",
        stem: "De acordo com a página 59, um boitel que abriga apenas gado de terceiros e não tem animais próprios nem outra atividade agropecuária",
        options: [
          "não é considerado estabelecimento agropecuário (os animais são computados nos estabelecimentos de seus respectivos proprietários).",
          "é recenseado como dono de todo o gado.",
          "soma o gado em dobro.",
          "é classificado como lavoura permanente.",
          "impede o recenseamento dos proprietários do gado."
        ],
        answer: 0,
        comment: "Boitel sem animais próprios e sem outra atividade agropecuária não é estabelecimento (p. 59).",
        tip: "Boitel só entra se tiver animais próprios ou outra atividade agro."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Sede vs. Maior Parte das Terras",
        stem: "Quando um estabelecimento contínuo possui Sede em um setor/município (p. 61),",
        options: [
          "ele é recenseado no setor/município da Sede, computando-se toda a sua produção nesse município.",
          "a produção é dividida proporcionalmente entre todos os municípios.",
          "a Sede é ignorada se outro município tiver mais terras.",
          "preenchem-se dois questionários completos.",
          "ele é excluído do levantamento."
        ],
        answer: 0,
        comment: "A Sede define o setor e o município onde toda a produção do estabelecimento é computada (p. 61).",
        tip: "Com Sede = prevalece sempre o município da Sede."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — 4 Condições",
        stem: "Para que duas áreas não contínuas do mesmo produtor sejam consideradas um único estabelecimento (p. 61–63), devem estar no mesmo município, usar os mesmos recursos técnicos, usar os mesmos recursos humanos e",
        options: [
          "estar subordinadas a uma única administração.",
          "ser contíguas sem nenhuma estrada entre elas.",
          "ter exatamente a mesma área.",
          "pertencer a estados diferentes.",
          "possuir dois administradores distintos."
        ],
        answer: 0,
        comment: "As 4 condições simultâneas estão na página 61.",
        tip: "4 condições: Mesmo Município + Rec. Técnicos + Rec. Humanos + Administração Única."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Na página 65, se cada herdeiro em uma partilha ocupa e explora separadamente uma parte do imóvel rural,",
        options: [
          "cada parte ocupada e explorada por cada herdeiro constitui um estabelecimento diferente.",
          "todos respondem em um único questionário.",
          "nenhum herdeiro é entrevistado.",
          "apenas o mais velho responde.",
          "trata-se como unidade de lazer."
        ],
        answer: 0,
        comment: "Exploração separada por cada herdeiro = estabelecimentos diferentes (p. 65).",
        tip: "Partilha: consenso = 1 | exploração separada por herdeiro = separados."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "Estabelecimentos com pés novos (ainda sem colheita) ou perda total por seca/geada em 2026 (p. 65–66) devem",
        options: [
          "ser recenseados normalmente, anotando-se o motivo da ausência de produção no campo Observações do DMC.",
          "ser excluídos da lista prévia.",
          "ser classificados como prisões.",
          "ter produção fictícia lançada.",
          "ser ignorados pelo recenseador."
        ],
        answer: 0,
        comment: "Recenseia-se e anota-se o motivo em Observações do DMC (p. 66).",
        tip: "Sem produção por pés novos ou clima = recenseia + Observações no DMC."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária",
        stem: "Na exploração comunitária (p. 66), quando as famílias trabalham juntas numa mesma área e dividem a produção (produção coletiva), preenche-se",
        options: [
          "apenas um questionário.",
          "um questionário por família.",
          "um questionário por morador.",
          "nenhum questionário.",
          "dois questionários por hectare."
        ],
        answer: 0,
        comment: "Produção coletiva = apenas um questionário (p. 66).",
        tip: "Coletiva = 1 questionário | Individual = 1 por família."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Hierarquia no Posto Censitário",
        stem: "No Posto Censitário (p. 14–16), o superior imediato do Recenseador em campo é o",
        options: [
          "Agente Censitário Supervisor (ACS).",
          "Analista Nacional do CNQ.",
          "Presidente do IBGE.",
          "Agente Censitário de Informática (ACI).",
          "Agente Censitário Administrativo (ACA)."
        ],
        answer: 0,
        comment: "O ACS supervisiona diretamente os Recenseadores (p. 17).",
        tip: "Recenseador reporta-se ao ACS."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — MME e Verso do Mapa do Setor",
        stem: "O Mapa Municipal Estatístico (MME) fica fixado no posto para localizar o setor no município, enquanto a descrição textual dos limites do setor encontra-se no Descritivo e no verso do",
        options: [
          "Mapa do Setor Censitário.",
          "questionário de produção.",
          "manual de informática.",
          "crachá do recenseador.",
          "cartão de vacina."
        ],
        answer: 0,
        comment: "O verso do Mapa do Setor Censitário traz a descrição dos seus limites (p. 20).",
        tip: "Verso do Mapa do Setor = descrição dos limites."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Linhas Secas",
        stem: "As retas imaginárias não materializadas no terreno usadas para fechar limites de setores rurais (p. 29) denominam-se",
        options: [
          "linhas secas.",
          "massas d'água.",
          "agrovilas.",
          "modificadores.",
          "complementos."
        ],
        answer: 0,
        comment: "Linhas secas = retas não materializadas no terreno (p. 29).",
        tip: "Linha seca = reta imaginária no terreno."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Setores a Serem Excluídos",
        stem: "No Descritivo do Setor (p. 30), \"Setores a serem excluídos\" indica",
        options: [
          "outros setores situados dentro do perímetro geral do seu setor nos quais você não deve coletar.",
          "áreas não setorizadas que você deve coletar.",
          "propriedades sem produção.",
          "rios navegáveis.",
          "centros urbanos."
        ],
        answer: 0,
        comment: "Setores a serem excluídos pertencem a outro recenseador e não devem ser coletados por você (p. 30).",
        tip: "Setor a ser excluído = não coleta."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa",
        stem: "Segundo a apostila (p. 32–33), os Subdistritos totalizam aproximadamente",
        options: [
          "645 no país (concentrados geralmente nas grandes cidades).",
          "5.569 no país.",
          "10.744 no país.",
          "27 no país.",
          "566 no país."
        ],
        answer: 0,
        comment: "São cerca de 645 subdistritos no Brasil (p. 33).",
        tip: "27 UFs | 5.569 Municípios | 10.744 Distritos | ~645 Subdistritos."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo",
        stem: "No geocódigo do setor censitário (p. 34), a sequência hierárquica correta é",
        options: [
          "Estado, Município, Distrito, Subdistrito e Setor.",
          "Setor, Distrito, Município, Subdistrito e Estado.",
          "Município, Estado, Setor, Distrito e Subdistrito.",
          "Estado, Subdistrito, Distrito, Município e Setor.",
          "Região, Estado, Setor, Município e Distrito."
        ],
        answer: 0,
        comment: "Estado → Município → Distrito → Subdistrito → Setor (p. 34).",
        tip: "Do maior para o menor: UF → Município → Distrito → Subdistrito → Setor."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Situação — Aglomerado Rural",
        stem: "Um aglomerado rural (p. 36) possui domicílios distantes entre si não mais que 50 metros e separados da franja das cidades e vilas por",
        options: [
          "mais de 1 km.",
          "menos de 100 metros.",
          "exatamente 50 metros.",
          "menos de 500 metros.",
          "zero metro."
        ],
        answer: 0,
        comment: "<= 50 m entre domicílios e > 1 km da franja urbana (p. 36).",
        tip: "Aglomerado rural: <= 50 m entre casas e > 1 km da cidade/vila."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Agrovila",
        stem: "Agrovila (p. 38) é um setor censitário com mais de 50 domicílios associados a",
        options: [
          "Projetos de Assentamento.",
          "Unidades Prisionais.",
          "Bases Militares.",
          "Hospitais psiquiátricos.",
          "Portos marítimos."
        ],
        answer: 0,
        comment: "Agrovila = > 50 domicílios ligados a Projetos de Assentamento (p. 38).",
        tip: "Agrovila = > 50 domicílios + Projeto de Assentamento."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs e AIOs",
        stem: "Quando um setor censitário está inserido em uma Área de Interesse Operacional (AIO) de PCTs (p. 41),",
        options: [
          "o DMC apresenta automaticamente perguntas específicas durante as entrevistas.",
          "o setor é cancelado.",
          "o recenseador não usa o DMC.",
          "o sigilo estatístico deixa de valer.",
          "a coleta ocorre apenas por carta."
        ],
        answer: 0,
        comment: "As AIOs acionam perguntas específicas automaticamente no DMC (p. 41).",
        tip: "AIO = perguntas específicas automáticas no DMC."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Lavoura Temporária vs. Permanente",
        stem: "São exemplos de lavoura temporária e lavoura permanente, respectivamente (p. 55–56):",
        options: [
          "milho/soja e café/laranja.",
          "café/uva e arroz/feijão.",
          "laranja/café e milho/mandioca.",
          "uva/banana e soja/arroz.",
          "hidroponia e boitel."
        ],
        answer: 0,
        comment: "Temporária = milho, feijão, arroz, soja; Permanente = café, laranja, uva (p. 55–56).",
        tip: "Temporária = replanta; Permanente = dura anos."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "Quando um mesmo produtor explora continuamente duas propriedades rurais vizinhas sob administração única e com os mesmos recursos (p. 60), elas constituem",
        options: [
          "um único estabelecimento agropecuário.",
          "dois estabelecimentos separados.",
          "dois municípios distintos.",
          "uma unidade não recenseável.",
          "um produtor sem área."
        ],
        answer: 0,
        comment: "Mais de uma propriedade rural explorada em conjunto pelo mesmo produtor forma um único estabelecimento (p. 60).",
        tip: "Mais de 1 propriedade sob mesma exploração contínua = 1 estabelecimento."
      }
    ]
  });
})();
