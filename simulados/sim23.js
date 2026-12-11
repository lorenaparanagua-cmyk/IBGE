/**
 * AProve — Simulado 23 Completo (31/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S23 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Kits de trabalho organizados por posto">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Materiais Distribuídos por Equipe</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">25</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">50</text>
        <rect x="86" y="72" width="52" height="96" rx="4" fill="#1D5FD1"/><text x="112" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">40</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Mapas</text>
        <rect x="176" y="96" width="52" height="72" rx="4" fill="#0F2D52"/><text x="202" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">30</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Descrit.</text>
        <rect x="266" y="60" width="52" height="108" rx="4" fill="#1D5FD1"/><text x="292" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">45</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">DMCs</text>
        <rect x="356" y="108" width="52" height="60" rx="4" fill="#10B981"/><text x="382" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">25</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Manuais</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 23,
    title: "Simulado 23",
    date: "31/12/2026",
    focus: "Setores a Serem Excluídos vs. Estruturas Não Setorizadas + MMC e MDC",
    texts: {
      T1: {
        title: "O que fica fora do roteiro e o que exige cuidado especial dentro dele",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Quando se desenha o contorno externo de um setor rural extenso, às vezes existe dentro desse perímetro uma pequena vila ou núcleo já atribuído a outro entrevistador. No documento de orientação, essa área interna aparece listada como setor a ser excluído — o que significa que não deve ser visitada por quem percorre o entorno.",
          "Situação bem diferente ocorre quando há um povoado rural ou uma localidade indígena que não constitui um setor separado, integrando o próprio setor designado. Nesse caso, o trabalho deve ser realizado normalmente ali dentro, observando as orientações de acesso e de abordagem respeitosa.",
          "Saber distinguir uma área excluída (de responsabilidade de outro colega) de uma estrutura interna não setorizada (que faz parte da própria rota) evita tanto a invasão de território alheio quanto o esquecimento de famílias."
        ]
      },
      T2: {
        title: "Encontros periódicos e divisões exatas sem sobras",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Duas situações clássicas da matemática básica aparecem com frequência na organização de escalas e materiais: descobrir quando eventos periódicos voltam a coincidir e repartir quantidades diferentes em grupos iguais sem deixar resto.",
          "Quando duas equipes saem em intervalos fixos diferentes e queremos saber a próxima data em que sairão juntas novamente, utilizamos o mínimo múltiplo comum (MMC). Já quando precisamos dividir dois lotes distintos no maior número possível de pacotes idênticos sem sobras, aplicamos o máximo divisor comum (MDC).",
          "Identificar qual das duas ideias o problema pede torna a resolução direta e segura."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o segundo parágrafo do Texto I, diante de um povoado rural ou localidade indígena que não constitui um setor separado, o entrevistador deve",
        options: [
          "realizar o trabalho normalmente ali dentro, observando as orientações de acesso e de abordagem respeitosa.",
          "pular a localidade por não haver um setor separado para ela.",
          "transferir a responsabilidade para outro município.",
          "excluir todas as famílias do cadastro.",
          "alterar os limites externos do setor."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma literalmente que o trabalho deve ser realizado normalmente ali dentro, observando acesso e abordagem respeitosa.",
        tip: "Não setorizado = coleta normal dentro do seu setor."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de diferenciar setores a serem excluídos (parágrafo 1) e estruturas internas não setorizadas (parágrafo 2), o autor",
        options: [
          "conclui que distinguir essas duas situações evita tanto a invasão de território alheio quanto o esquecimento de famílias.",
          "afirma que áreas excluídas devem ser visitadas em dobro.",
          "critica a divisão de setores entre entrevistadores.",
          "descreve a construção de estradas vicinais.",
          "nega que existam núcleos dentro de setores rurais extensos."
        ],
        answer: 0,
        comment: "O terceiro parágrafo sintetiza a utilidade prática dessa distinção.",
        tip: "Leia o 3º parágrafo logo após o 2º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No primeiro parágrafo do Texto I, em \"essa área interna aparece listada como setor a ser excluído\", a expressão \"essa área interna\" retoma",
        options: [
          "a pequena vila ou núcleo já atribuído a outro entrevistador dentro do perímetro externo.",
          "o contorno externo de todo o município.",
          "a localidade indígena não setorizada.",
          "a rota completa do entorno.",
          "o documento de orientação."
        ],
        answer: 0,
        comment: "'Essa área interna' retoma a pequena vila ou núcleo citado na frase anterior.",
        tip: "'Essa' aponta para o termo mencionado imediatamente antes."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, em \"Nesse caso, o trabalho deve ser realizado normalmente ali dentro\", a expressão \"Nesse caso\" introduz",
        options: [
          "a consequência / conduta adequada para a situação descrita antes.",
          "uma oposição.",
          "uma condição negativa.",
          "um tempo passado.",
          "uma comparação."
        ],
        answer: 0,
        comment: "'Nesse caso' retoma a hipótese apresentada na frase anterior e indica o procedimento a ser adotado.",
        tip: "'Nesse caso' = nessa situação."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No último parágrafo do Texto I, o adjetivo \"alheio\" (em \"invasão de território alheio\") tem sentido equivalente a",
        options: [
          "de outrem / pertencente a outro.",
          "próprio.",
          "vizinho sem dono.",
          "abandonado.",
          "aberto."
        ],
        answer: 0,
        comment: "'Território alheio' significa território pertencente a outra pessoa/equipe.",
        tip: "Alheio = de outra pessoa (oposto de próprio)."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "A área interna já foi atribuída à equipe vizinha.",
          "O agente seguiu à pé até a entrada do povoado.",
          "Não houve referência à nenhuma vila excluída.",
          "O aviso foi entregue à ele no posto.",
          "O percurso começa à partir do trevo."
        ],
        answer: 0,
        comment: "'Atribuída à equipe' reúne preposição 'a' + artigo feminino 'a' ('a equipe'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'atribuída ao grupo vizinho' → no feminino, 'à equipe vizinha'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "A pequena vila interna, aparece listada como setor a ser excluído.",
          "No documento de orientação, essa área interna aparece listada com clareza.",
          "Os povoados rurais não setorizados, integram o próprio setor.",
          "A distinção correta, evita o esquecimento de famílias.",
          "As equipes de campo, seguem as orientações de acesso."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar deslocado ('No documento de orientação'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem estruturas internas que fazem parte da própria rota.",
          "Fazem muitos anos que aquela vila foi fundada.",
          "Houveram dúvidas sobre a área excluída no mapa.",
          "Falta informações sobre o acesso ao povoado.",
          "Devem haver poucas casas dentro daquele núcleo."
        ],
        answer: 0,
        comment: "'Existem estruturas internas' concorda com o sujeito plural. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, aplica-se o máximo divisor comum (MDC) quando",
        options: [
          "precisamos dividir dois lotes distintos no maior número possível de pacotes idênticos sem sobras.",
          "queremos descobrir a próxima data em que eventos periódicos coincidirão.",
          "somamos todas as distâncias percorridas na semana.",
          "calculamos a média aritmética de cinco valores.",
          "convertemos metros cúbicos em litros."
        ],
        answer: 0,
        comment: "O segundo parágrafo explica exatamente quando se usa MMC (coincidência de eventos periódicos) e quando se usa MDC (divisão em pacotes idênticos sem sobras).",
        tip: "MMC = coincidência no tempo; MDC = maior divisão exata sem sobra."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "identificar se o problema envolve coincidência periódica (MMC) ou divisão exata sem sobras (MDC) torna a solução direta e segura.",
          "MMC e MDC servem exatamente para o mesmo tipo de problema.",
          "dividir materiais sem sobras exige calcular o mínimo múltiplo comum.",
          "escalas periódicas são resolvidas apenas por subtração.",
          "não há diferença prática entre múltiplos e divisores."
        ],
        answer: 0,
        comment: "Os três parágrafos convergem para a distinção prática entre MMC e MDC.",
        tip: "Busque a síntese fiel aos três parágrafos do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"Já quando precisamos dividir dois lotes distintos...\", o vocábulo \"Já\" estabelece",
        options: [
          "distinção / passagem da aplicação do MMC para a aplicação do MDC.",
          "tempo passado.",
          "causa exclusiva.",
          "finalidade.",
          "condição negativa."
        ],
        answer: 0,
        comment: "'Já' contrapõe o segundo caso (MDC) ao primeiro caso (MMC).",
        tip: "'Já' no início da oração contrapõe situações."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "mínimo — múltiplo — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "máximo — dêem — saude"
        ],
        answer: 0,
        comment: "'Mínimo' e 'múltiplo' são proparoxítonas; 'possível' é paroxítona em 'l'. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('mínimo', 'múltiplo', 'máximo') são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A aula começou _______ dez minutos e trata _______ múltiplos e divisores.\"",
        options: [
          "há — acerca de",
          "a — há cerca de",
          "há — à cerca de",
          "a — acerca de",
          "há cerca — a cerca de"
        ],
        answer: 0,
        comment: "'Há dez minutos' = tempo passado; 'acerca de múltiplos' = sobre múltiplos.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A organização dos materiais ajuda na distribuição das equipes.",
          "Os técnicos assistiram a palestra sobre escalas de trabalho.",
          "Eles obedeceram todas as orientações do coordenador.",
          "O agente preferiu contar manualmente do que agrupar em kits.",
          "A equipe informou os colegas sobre a data de entrega."
        ],
        answer: 0,
        comment: "'Ajuda na distribuição' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"pacotes idênticos sem sobras\", o vocábulo \"idênticos\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Idênticos' qualifica o substantivo 'pacotes', sendo um adjetivo.",
        tip: "Palavra que qualifica substantivo ('pacotes idênticos') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "MMC",
        stem: "Três equipes entregam relatórios no posto: a primeira a cada 4 dias, a segunda a cada 6 dias e a terceira a cada 9 dias. Se todas entregaram juntas no dia 2 de junho, a próxima data em que coincidirão será",
        options: [
          "20 de junho.",
          "26 de junho.",
          "2 de julho.",
          "8 de julho.",
          "14 de julho."
        ],
        answer: 3,
        comment: "MMC(4, 6, 9) = 36 dias. Junho tem 30 dias: 2 + 36 = 38 → 38 - 30 = 8 de julho.",
        tip: "MMC(4, 6, 9) = 36 dias; lembre-se de que junho tem 30 dias!"
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "MDC",
        stem: "Um coordenador quer distribuir 84 mapas e 108 descritivos em pacotes iguais, cada um com a mesma quantidade de mapas e de descritivos, sem sobras. Qual é o maior número de pacotes idênticos que podem ser formados?",
        options: [
          "6.",
          "12.",
          "14.",
          "18.",
          "24."
        ],
        answer: 1,
        comment: "MDC(84, 108): 84 = 7 × 12 e 108 = 9 × 12 → MDC = 12 pacotes.",
        tip: "12 divide 84 (7) e 108 (9) → MDC = 12 pacotes."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "MDC — Total de Kits",
        stem: "Duas cordas medem 45 m e 75 m e devem ser cortadas em pedaços iguais do maior comprimento inteiro possível, sem sobra. Quantos pedaços serão obtidos ao todo?",
        options: [
          "5.",
          "8.",
          "12.",
          "15.",
          "20."
        ],
        answer: 1,
        comment: "MDC(45, 75) = 15 m por pedaço. Pedaços: 45/15 = 3 e 75/15 = 5 → Total = 3 + 5 = 8 pedaços.",
        tip: "MDC = 15 m → 3 + 5 = 8 pedaços."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "De 220 setores de um município, 15% são urbanos e os demais são rurais. Quantos setores são rurais?",
        options: [
          "33.",
          "177.",
          "187.",
          "197.",
          "205."
        ],
        answer: 2,
        comment: "15% de 220 = 22 + 11 = 33 urbanos → Rurais: 220 - 33 = 187.",
        tip: "10% = 22; 5% = 11 → 33 urbanos; 220 - 33 = 187."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De 600 formulários, 1/5 foi usado na primeira semana e 3/8 do restante na segunda semana. Quantos formulários sobraram?",
        options: [
          "240.",
          "270.",
          "300.",
          "330.",
          "360."
        ],
        answer: 2,
        comment: "1ª semana: 1/5 de 600 = 120 → restam 480. 2ª semana: 3/8 de 480 = 180 → sobram 480 - 180 = 300.",
        tip: "600 - 120 = 480 restantes; sobram 5/8 de 480 = 300."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Se 7 kits custam R$ 168,00, quanto custarão 11 kits iguais?",
        options: [
          "R$ 242,00.",
          "R$ 254,00.",
          "R$ 264,00.",
          "R$ 274,00.",
          "R$ 284,00."
        ],
        answer: 2,
        comment: "168 / 7 = R$ 24,00 por kit → 11 × 24 = R$ 264,00.",
        tip: "24 × 11 = 240 + 24 = R$ 264,00."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O triplo de um número somado a 19 é igual a 94. Qual é esse número?",
        options: [
          "21.",
          "23.",
          "25.",
          "27.",
          "29."
        ],
        answer: 2,
        comment: "3x + 19 = 94 → 3x = 75 → x = 25.",
        tip: "94 - 19 = 75; 75 / 3 = 25."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma área de 6,8 km² corresponde, em hectares (1 km² = 100 ha), a",
        options: [
          "68 ha.",
          "680 ha.",
          "6.800 ha.",
          "68.000 ha.",
          "0,68 ha."
        ],
        answer: 1,
        comment: "6,8 × 100 = 680 ha.",
        tip: "Multiplique km² por 100."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um terreno retangular tem 55 m de comprimento e 24 m de largura. Sua área, em m², é",
        options: [
          "158 m².",
          "660 m².",
          "1.220 m².",
          "1.320 m².",
          "2.640 m²."
        ],
        answer: 3,
        comment: "55 × 24 = 110 × 12 = 1.320 m².",
        tip: "Dobre 55 (110) e divida 24 por 2 (12): 110 × 12 = 1.320 m²."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um reservatório tem 16.500 litros. Em m³ (1 m³ = 1.000 L), esse volume é",
        options: [
          "1,65 m³.",
          "16,5 m³.",
          "165 m³.",
          "1.650 m³.",
          "0,165 m³."
        ],
        answer: 1,
        comment: "16.500 / 1.000 = 16,5 m³.",
        tip: "Divida litros por 1.000."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Totalização",
        stem: `Com base no gráfico de materiais distribuídos por equipe: ${SVG_BAR_S23} o total de materiais distribuídos é`,
        options: [
          "120.",
          "130.",
          "140.",
          "150.",
          "160."
        ],
        answer: 2,
        comment: "40 + 30 + 45 + 25 = 140 itens.",
        tip: "(40 + 30) + (45 + 25) = 70 + 70 = 140."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "Os números de setores por supervisor são: 7, 11, 6, 14 e 7. A média aritmética e a mediana desses valores são, respectivamente,",
        options: [
          "9 e 7.",
          "9 e 11.",
          "8 e 7.",
          "9 e 6.",
          "10 e 7."
        ],
        answer: 0,
        comment: "Soma = 7 + 11 + 6 + 14 + 7 = 45 → Média = 45 / 5 = 9. Ordem crescente: 6, 7, [7], 11, 14 → Mediana = 7.",
        tip: "Ordene: 6, 7, 7, 11, 14 → mediana = 7; média = 45 / 5 = 9."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:100.000, a distância entre dois povoados é de 17 cm. Na realidade, essa distância é",
        options: [
          "1,7 km.",
          "8,5 km.",
          "17 km.",
          "34 km.",
          "170 km."
        ],
        answer: 2,
        comment: "Na escala 1:100.000, 1 cm = 1 km → 17 cm = 17 km.",
        tip: "1:100.000 → 1 cm = 1 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um bloco retangular tem 5 cm de comprimento, 4 cm de largura e 3 cm de altura. Seu volume, em cm³, é",
        options: [
          "12 cm³.",
          "20 cm³.",
          "47 cm³.",
          "60 cm³.",
          "94 cm³."
        ],
        answer: 3,
        comment: "5 × 4 × 3 = 60 cm³.",
        tip: "5 × 4 = 20; 20 × 3 = 60 cm³."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um posto com 90 materiais, a razão entre mapas e descritivos é de 5 para 4. Quantos são os mapas?",
        options: [
          "40.",
          "45.",
          "50.",
          "55.",
          "60."
        ],
        answer: 2,
        comment: "Total de partes = 5 + 4 = 9. Cada parte = 90 / 9 = 10. Mapas = 5 × 10 = 50.",
        tip: "90 / 9 = 10 por parte → 5 × 10 = 50."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Setores a Serem Excluídos vs. Estruturas Não Setorizadas",
        stem: "De acordo com as páginas 30 e 31 da apostila, qual é a diferença operacional entre \"Setores a serem excluídos\" e \"Estruturas territoriais não setorizadas\"?",
        options: [
          "Em 'Setores a serem excluídos' você NÃO deve coletar (cabem a outro recenseador), enquanto em 'Estruturas territoriais não setorizadas' você DEVE coletar normalmente dentro do seu setor, com atenção ao acesso e à abordagem.",
          "Ambos devem ser pulados sem coleta.",
          "Ambos pertencem a outro município.",
          "Estruturas não setorizadas não devem ser visitadas.",
          "Setores a serem excluídos exigem entrevista em dobro."
        ],
        answer: 0,
        comment: "Páginas 30 e 31.",
        tip: "Excluído = NÃO coleta | Não setorizado = COLETA normalmente."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — 5 Partes",
        stem: "De acordo com a página 28, o Descritivo do Setor Censitário é organizado em cinco partes:",
        options: [
          "Ponto Inicial e Ponto Final; Limites; Setores a serem excluídos; Estruturas territoriais não setorizadas; e Acessibilidade e Observações.",
          "Cabeçalho; Escala; Legenda; Norte; e Sul.",
          "UF; Município; Distrito; Subdistrito; e Setor.",
          "Logradouro; Localidade; CEP; Número; e Complemento.",
          "Latitude; Longitude; Altitude; Clima; e Solo."
        ],
        answer: 0,
        comment: "Página 28.",
        tip: "5 partes do Descritivo (p. 28)."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Acessibilidade e Observações (Acesso Fluvial)",
        stem: "Na parte \"Acessibilidade e Observações\" do Descritivo do Setor (p. 31), restrições como acesso fluvial exigem",
        options: [
          "planejamento logístico prévio junto à supervisão.",
          "exclusão automática do setor.",
          "coleta apenas por telefone.",
          "alteração do perímetro do setor.",
          "dispensa do DMC."
        ],
        answer: 0,
        comment: "Página 31.",
        tip: "Acesso fluvial/restrito = planejamento logístico prévio com a supervisão."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Perímetro Inalterável",
        stem: "Em hipótese alguma o Recenseador pode alterar o perímetro do setor censitário (p. 30). Se encontrar divergência no terreno, deve",
        options: [
          "comunicar imediatamente a supervisão.",
          "redesenhar o mapa no DMC.",
          "invadir o setor vizinho.",
          "excluir o setor.",
          "apagar o descritivo."
        ],
        answer: 0,
        comment: "Página 30.",
        tip: "Perímetro inalterável."
      },
      {
        num: 35,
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
        num: 36,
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
        num: 37,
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
        num: 38,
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
        num: 39,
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
        num: 40,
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
        num: 45,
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
        num: 46,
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
        num: 47,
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
        num: 48,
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
        num: 49,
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
        num: 50,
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
        num: 51,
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
        num: 52,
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
        num: 53,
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
        num: 54,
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
        num: 55,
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
        num: 56,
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
        num: 57,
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
        num: 58,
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
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Histórico dos Censos Agropecuários",
        stem: "No século XXI, antes do 12º Censo Agropecuário, foram realizados Censos Agropecuários no Brasil em (p. 8)",
        options: [
          "2007 e 2017.",
          "2000 e 2010.",
          "2005 e 2015.",
          "2002 e 2012.",
          "2010 e 2022."
        ],
        answer: 0,
        comment: "Página 8.",
        tip: "2007 e 2017."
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
