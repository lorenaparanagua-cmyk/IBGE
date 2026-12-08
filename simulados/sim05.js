/**
 * AProve — Simulado 05 Completo (13/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S5 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Produção de mandioca por setor em toneladas">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Produção de Mandioca por Setor (toneladas)</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">40</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">80</text>
        <rect x="86" y="78" width="52" height="90" rx="4" fill="#1D5FD1"/><text x="112" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">60</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Setor 01</text>
        <rect x="176" y="108" width="52" height="60" rx="4" fill="#0F2D52"/><text x="202" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">40</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Setor 02</text>
        <rect x="266" y="63" width="52" height="105" rx="4" fill="#1D5FD1"/><text x="292" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">70</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Setor 03</text>
        <rect x="356" y="93" width="52" height="75" rx="4" fill="#1D5FD1"/><text x="382" y="87" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">50</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Setor 04</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 5,
    title: "Simulado 05",
    date: "13/12/2026",
    focus: "Simulação Oficial de Domingo: Cobertura Completa da Apostila + Crase e Vírgula",
    texts: {
      T1: {
        title: "Quando a cidade encontra o campo na mesma estrada",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Entre a área urbana e a zona rural de um município, nem sempre existe um muro visível separando dois mundos. Há trechos em que o asfalto cede lugar à estrada de terra, os lotes se espaçam aos poucos e o som das máquinas agrícolas passa a dividir espaço com o movimento de bairros em expansão.",
          "Para quem trabalha com levantamentos territoriais, reconhecer essa transição com clareza é essencial. Confundir uma área em formação com uma zona consolidada, ou deixar de notar um núcleo isolado mais adiante, pode alterar a organização de toda uma equipe.",
          "O mesmo cuidado vale para as regras combinadas de cada etapa. Cada delimitação tem um motivo prático: evitar que dois agentes cubram o mesmo lugar ou que algum trecho fique esquecido pelo caminho.",
          "Mais do que cumprir exigências formais, agir com atenção e respeito torna o trabalho mais justo e confiável. Afinal, por trás de cada endereço ou propriedade visitada, existem pessoas reais que merecem ser ouvidas com seriedade."
        ]
      },
      T2: {
        title: "A paciência de revisar antes de encerrar o dia",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Encerrar uma tarefa às pressas costuma parecer vantajoso apenas por alguns minutos. Quando o cansaço aperta no fim do dia, a vontade de terminar logo pode fazer passar despercebido um número digitado por engano, uma observação incompleta ou uma dúvida deixada para depois.",
          "Reservar alguns minutos para conferir o que foi feito transforma o encerramento em etapa de segurança. Com calma, é possível perceber inconsistências simples e corrigi-las antes que se tornem um problema maior no conjunto.",
          "Essa postura tranquila também fortalece o aprendizado. Quem revisa os próprios passos entende melhor onde costuma errar e constrói, pouco a pouco, maior firmeza para os desafios seguintes."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "Segundo o primeiro parágrafo do Texto I, a transição entre a área urbana e a zona rural",
        options: [
          "ocorre de modo gradual em muitos trechos, sem uma divisão física brusca como um muro visível.",
          "é sempre marcada por muros altos que impedem a passagem entre os dois espaços.",
          "impede qualquer expansão de bairros próximos a estradas de terra.",
          "acontece apenas em municípios sem atividades agrícolas.",
          "elimina totalmente a presença de estradas não pavimentadas."
        ],
        answer: 0,
        comment: "O primeiro parágrafo afirma que nem sempre existe um muro visível e que o asfalto cede lugar à estrada de terra com os lotes se espaçando aos poucos.",
        tip: "A resposta correta reflete a transição gradual descrita no início do texto."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de apontar que cada delimitação evita dupla cobertura ou esquecimento de trechos (parágrafo 3), o texto",
        options: [
          "descreve a pavimentação asfáltica das grandes capitais.",
          "destaca que agir com atenção e respeito torna o trabalho mais justo e confiável, valorizando as pessoas ouvidas.",
          "afirma que a transição entre campo e cidade dispensa critério técnico.",
          "enumera dados numéricos de colheitas de grãos.",
          "conclui que as equipes devem trabalhar sem delimitações."
        ],
        answer: 1,
        comment: "O quarto parágrafo apresenta essa conclusão humana e ética logo após a justificativa prática das delimitações no terceiro parágrafo.",
        tip: "Leia o 4º parágrafo para identificar o fechamento da argumentação do Texto I."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, em \"reconhecer essa transição com clareza é essencial\", a expressão \"essa transição\" refere-se",
        options: [
          "à passagem entre a área urbana e a zona rural descrita no primeiro parágrafo.",
          "à criação de um muro visível entre bairros e fazendas.",
          "ao encerramento de uma tarefa às pressas no fim do dia.",
          "à substituição de todos os trabalhadores por máquinas agrícolas.",
          "à abertura de novas rodovias estaduais."
        ],
        answer: 0,
        comment: "'Essa transição' retoma a mudança gradual entre a área urbana e a zona rural apresentada no primeiro parágrafo.",
        tip: "'Essa' costuma retomar uma ideia já mencionada no texto."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No último parágrafo do Texto I, em \"Afinal, por trás de cada endereço ou propriedade visitada, existem pessoas reais\", o conectivo \"Afinal\" introduz",
        options: [
          "uma justificativa / conclusão explicativa para o que foi afirmado antes.",
          "uma condição hipotética.",
          "uma oposição direta ao parágrafo anterior.",
          "uma relação de proporção matemática.",
          "uma ideia de tempo futuro."
        ],
        answer: 0,
        comment: "'Afinal' reforça e justifica a afirmação anterior de que o trabalho atento e respeitoso é mais justo e confiável.",
        tip: "'Afinal' frequentemente introduz explicação ou reforço conclusivo."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, o verbo \"confundir\" (em \"Confundir uma área em formação com uma zona consolidada\") aproxima-se do sentido de",
        options: [
          "tomar uma coisa pela outra.",
          "separar com exatidão.",
          "medir em quilômetros.",
          "iluminar durante a noite.",
          "registrar sem falha."
        ],
        answer: 0,
        comment: "No contexto, 'confundir' significa misturar ou tomar uma categoria pela outra por falta de distinção clara.",
        tip: "Observe o par 'uma área em formação com uma zona consolidada': confundir é não distinguir bem ambas."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "A equipe seguiu à fazenda vizinha logo após a conferência.",
          "Eles caminharam à pé até o fim da estrada de terra.",
          "O agente não chegou à nenhuma conclusão precipitada.",
          "O material foi entregue à ela no posto municipal.",
          "A reunião começou à partir das nove horas."
        ],
        answer: 0,
        comment: "'Seguiu à fazenda' reúne a preposição 'a' e o artigo feminino 'a' ('a fazenda'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ela' nem na expressão 'a partir de'.",
        tip: "Teste masculino: 'seguiu ao sítio' → no feminino, 'seguiu à fazenda'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "A estrada de terra, segue até a divisa do setor.",
          "Ao notar a mudança no terreno, o agente avisou a supervisão.",
          "Os moradores da área, acompanharam a explicação inicial.",
          "A delimitação clara, evita sobreposições no percurso.",
          "As informações coletadas, orientam o planejamento local."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola corretamente a oração temporal deslocada ('Ao notar a mudança no terreno'). Nas demais, separa indevidamente o sujeito do verbo.",
        tip: "Não coloque vírgula única entre sujeito e verbo."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem dúvidas sobre o ponto exato da divisa.",
          "Fazem oito anos que aquela estrada foi aberta.",
          "Houveram muitas alterações no trajeto após a chuva.",
          "Falta orientações claras sobre o acesso ao ramal.",
          "Devem haver poucos estabelecimentos isolados nesse trecho."
        ],
        answer: 0,
        comment: "'Existem dúvidas' concorda com o sujeito plural 'dúvidas'. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') são impessoais e ficam no singular; em D, 'faltam orientações claras'.",
        tip: "Na locução com verbo principal 'haver' (= existir), o auxiliar fica no singular: 'deve haver'."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "Segundo o Texto II, encerrar uma tarefa às pressas no fim do dia pode fazer passar despercebido",
        options: [
          "um número digitado por engano, uma observação incompleta ou uma dúvida deixada para depois.",
          "a obrigação de respeitar a data de referência do censo.",
          "a existência de municípios brasileiros.",
          "a necessidade de ler o enunciado da prova.",
          "o cálculo da área de um quadrado."
        ],
        answer: 0,
        comment: "O primeiro parágrafo lista exatamente esses três descuidos provocados pela pressa ao encerrar o trabalho.",
        tip: "A resposta correta reproduz os exemplos concretos do primeiro parágrafo."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central defendida no Texto II é que",
        options: [
          "reservar alguns minutos para conferir o trabalho evita problemas maiores e fortalece a segurança e o aprendizado.",
          "a pressa no fim do dia é a melhor forma de garantir qualidade.",
          "revisar o que foi feito é perda de tempo em tarefas simples.",
          "dúvidas devem ser ignoradas para não atrasar a entrega.",
          "erros iniciais nunca se ampliam no conjunto."
        ],
        answer: 0,
        comment: "Os parágrafos 2 e 3 mostram que conferir com calma evita problemas maiores e fortalece a segurança e o aprendizado.",
        tip: "Busque a alternativa que resume o benefício da revisão tranquila."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No terceiro parágrafo do Texto II, em \"Essa postura tranquila também fortalece o aprendizado\", a palavra \"também\" indica",
        options: [
          "adição / acréscimo de mais um benefício.",
          "oposição / contrariedade.",
          "causa / motivo.",
          "condição / hipótese.",
          "tempo / duração."
        ],
        answer: 0,
        comment: "'Também' acrescenta o fortalecimento do aprendizado ao benefício anterior de evitar problemas maiores.",
        tip: "'Também' é advérbio/conector de inclusão ou acréscimo."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "técnico — dúvida — possível",
          "público — vôo — prática",
          "número — idéia — crítica",
          "média — crêem — órgão",
          "segurança — dêem — saude"
        ],
        answer: 0,
        comment: "'Técnico' e 'dúvida' são proparoxítonas; 'possível' é paroxítona terminada em 'l'. Nas demais, há palavras com acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Verifique sempre se há ditongo aberto 'ei/oi' ou hiato 'oo/ee' com acento indevido."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A conferência começou _______ duas horas e o texto trata _______ importância da revisão.\"",
        options: [
          "há — acerca da",
          "a — há cerca da",
          "há — à cerca da",
          "a — acerca da",
          "há cerca — a cerca da"
        ],
        answer: 0,
        comment: "'Há duas horas' indica tempo passado; 'acerca da importância' equivale a 'sobre a importância'.",
        tip: "'Há' (tempo decorrido) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A revisão cuidadosa ajuda na segurança do trabalho.",
          "Os agentes assistiram a reunião de alinhamento no posto.",
          "Eles obedeceram todas as regras sem dificuldade.",
          "O estudante preferiu revisar o conteúdo do que dormir tarde.",
          "A equipe informou os agentes sobre o horário da visita."
        ],
        answer: 0,
        comment: "'Ajuda na segurança' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Atenção à regência de 'assistir a' e 'preferir X a Y'."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"perceber inconsistências simples\", o adjetivo \"simples\" concorda em gênero e número com",
        options: [
          "\"inconsistências\".",
          "\"segurança\".",
          "\"encerramento\".",
          "\"calma\".",
          "\"conjunto\"."
        ],
        answer: 0,
        comment: "'Simples' qualifica 'inconsistências' (inconsistências simples).",
        tip: "O adjetivo acompanha o substantivo a que se refere ('inconsistências simples')."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "Um produtor colheu 800 kg de arroz. Vendeu 1/4 na primeira semana e, do que restou, separou 1/5 para doação. Quantos quilogramas sobraram após essas duas etapas?",
        options: [
          "420 kg.",
          "460 kg.",
          "480 kg.",
          "500 kg.",
          "540 kg."
        ],
        answer: 2,
        comment: "1ª semana: 1/4 de 800 = 200 kg → restam 600 kg. Doação: 1/5 de 600 = 120 kg → sobram 600 - 120 = 480 kg.",
        tip: "Calcule 1/5 sobre os 600 kg que sobraram, não sobre os 800 kg iniciais."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "Em um reservatório com 1.200 litros de água, gastou-se 1/3 no primeiro dia e, no segundo dia, utilizou-se 1/4 do volume que havia sobrado. Quantos litros restaram no reservatório?",
        options: [
          "400 litros.",
          "500 litros.",
          "600 litros.",
          "700 litros.",
          "800 litros."
        ],
        answer: 2,
        comment: "1º dia: 1/3 de 1.200 = 400 L → sobram 800 L. 2º dia: 1/4 de 800 = 200 L → restam 800 - 200 = 600 L.",
        tip: "Subtraia o gasto do 1º dia (400 L) antes de calcular 1/4 do restante (800 L)."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Composta",
        stem: "Seis recenseadores cobrem 72 estabelecimentos em 6 dias, trabalhando 4 horas por dia. Em quantos dias 9 recenseadores cobrirão 108 estabelecimentos, trabalhando 6 horas por dia, no mesmo ritmo?",
        options: [
          "3 dias.",
          "4 dias.",
          "5 dias.",
          "6 dias.",
          "8 dias."
        ],
        answer: 1,
        comment: "Mais agentes → menos dias (6/9). Mais estabelecimentos → mais dias (108/72 = 1,5). Mais horas/dia → menos dias (4/6). x = 6 × (6/9) × (108/72) × (4/6) = 6 × (2/3) × (3/2) × (2/3) = 4 dias.",
        tip: "Simplifique as frações antes de multiplicar: (6/9) × (108/72) = (2/3) × (3/2) = 1."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem Sucessiva",
        stem: "Um produto que custava R$ 300,00 teve aumento de 10% em um mês e, no mês seguinte, sofreu redução de 10% sobre o novo preço. O preço final desse produto é",
        options: [
          "R$ 300,00.",
          "R$ 298,00.",
          "R$ 297,00.",
          "R$ 295,00.",
          "R$ 290,00."
        ],
        answer: 2,
        comment: "Aumento de 10%: 300 × 1,10 = R$ 330,00. Redução de 10% sobre 330: 330 × 0,90 = R$ 297,00.",
        tip: "Aumento de 10% seguido de desconto de 10% reduz o valor original em 1% (300 - 3 = 297)."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "A terça parte de um número somada a 8 é igual a 20. Qual é esse número?",
        options: [
          "24.",
          "30.",
          "36.",
          "42.",
          "48."
        ],
        answer: 2,
        comment: "x/3 + 8 = 20 → x/3 = 12 → x = 12 × 3 = 36.",
        tip: "Subtraia 8 de 20 (12) e multiplique por 3."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Conversão de Hectares e km²",
        stem: "Uma área de 650 hectares equivale, em quilômetros quadrados (1 km² = 100 ha), a",
        options: [
          "0,65 km².",
          "6,5 km².",
          "65 km².",
          "650 km².",
          "6.500 km²."
        ],
        answer: 1,
        comment: "650 / 100 = 6,5 km².",
        tip: "Divida hectares por 100 para obter km²."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Proporcionalidade Direta",
        stem: "Um agente preenche 15 formulários em 30 minutos. Mantendo o mesmo ritmo, quantos formulários preencherá em 1 hora e 20 minutos?",
        options: [
          "30.",
          "35.",
          "40.",
          "45.",
          "50."
        ],
        answer: 2,
        comment: "15 formulários em 30 min = 1 formulário a cada 2 minutos. 1h20min = 80 minutos → 80 / 2 = 40 formulários.",
        tip: "Converta 1h20min para 80 minutos e divida por 2 minutos por formulário."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Área de Retângulo",
        stem: "Um terreno retangular mede 35 m de comprimento por 18 m de largura. A área desse terreno, em metros quadrados, é",
        options: [
          "106 m².",
          "530 m².",
          "630 m².",
          "700 m².",
          "720 m²."
        ],
        answer: 2,
        comment: "Área do retângulo = comprimento × largura = 35 × 18 = 630 m².",
        tip: "35 × 18 = 35 × (20 - 2) = 700 - 70 = 630 m²."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um reservatório em formato de bloco retangular mede 4 m × 2,5 m × 1,5 m. Qual é a capacidade máxima desse reservatório em litros (1 m³ = 1.000 L)?",
        options: [
          "12.000 litros.",
          "13.500 litros.",
          "15.000 litros.",
          "16.500 litros.",
          "18.000 litros."
        ],
        answer: 2,
        comment: "Volume = 4 × 2,5 × 1,5 = 10 × 1,5 = 15 m³. Em litros: 15 × 1.000 = 15.000 litros.",
        tip: "4 × 2,5 = 10; 10 × 1,5 = 15 m³ = 15.000 L."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Uma compra teve 4 itens de R$ 22,50 cada e 2 itens de R$ 15,00 cada. Qual foi o valor total da compra?",
        options: [
          "R$ 110,00.",
          "R$ 115,00.",
          "R$ 120,00.",
          "R$ 125,00.",
          "R$ 130,00."
        ],
        answer: 2,
        comment: "4 × 22,50 = R$ 90,00; 2 × 15,00 = R$ 30,00. Total: 90,00 + 30,00 = R$ 120,00.",
        tip: "4 × 22,50 = 90 e 2 × 15 = 30; 90 + 30 = 120."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Operações",
        stem: `Com base no gráfico de produção de mandioca por setor: ${SVG_BAR_S5} a soma da produção dos Setores 01 e 03 é igual a`,
        options: [
          "100 toneladas.",
          "110 toneladas.",
          "120 toneladas.",
          "130 toneladas.",
          "140 toneladas."
        ],
        answer: 3,
        comment: "Setor 01 = 60 t; Setor 03 = 70 t. Soma: 60 + 70 = 130 toneladas.",
        tip: "Confira cada barra pelo rótulo (Setor 01 = 60; Setor 03 = 70) antes de somar."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "Os valores diários registrados em cinco dias foram: 12, 16, 20, 14 e 18. A média aritmética e a mediana desses cinco valores são, respectivamente,",
        options: [
          "16 e 16.",
          "16 e 18.",
          "15 e 16.",
          "17 e 16.",
          "16 e 14."
        ],
        answer: 0,
        comment: "Soma = 12 + 16 + 20 + 14 + 18 = 80 → Média = 80 / 5 = 16. Ordem crescente: 12, 14, [16], 18, 20 → Mediana = 16.",
        tip: "Ordene os números: 12, 14, 16, 18, 20; o termo central é 16."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:50.000, uma estrada reta mede 8 cm no papel. Na realidade, essa estrada tem comprimento de",
        options: [
          "2 km.",
          "4 km.",
          "8 km.",
          "16 km.",
          "40 km."
        ],
        answer: 1,
        comment: "8 × 50.000 = 400.000 cm = 4.000 m = 4 km.",
        tip: "Na escala 1:50.000, 1 cm = 0,5 km; portanto, 8 cm = 4 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um cubo tem aresta de 3 cm. A soma das áreas de todas as seis faces desse cubo é",
        options: [
          "9 cm².",
          "27 cm².",
          "36 cm².",
          "54 cm².",
          "81 cm²."
        ],
        answer: 3,
        comment: "Cada face tem área 3² = 9 cm². Em 6 faces: 6 × 9 = 54 cm².",
        tip: "6 faces × (3 × 3) = 6 × 9 = 54 cm²."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um setor com 60 estabelecimentos, a razão entre os que possuem irrigação e os que não possuem é de 1 para 4. Quantos estabelecimentos possuem irrigação?",
        options: [
          "10.",
          "12.",
          "15.",
          "20.",
          "24."
        ],
        answer: 1,
        comment: "Total de partes = 1 + 4 = 5. Cada parte = 60 / 5 = 12. Possuem irrigação = 1 parte = 12 estabelecimentos.",
        tip: "Divida o total (60) pela soma das partes (1 + 4 = 5) para achar 12."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "IBGE e Rede Nacional",
        stem: "De acordo com a apostila (p. 5), a rede nacional do IBGE é composta por",
        options: [
          "27 Superintendências Estaduais (26 nas capitais e 1 no DF) e 566 Agências municipais.",
          "26 Superintendências Estaduais e 5.569 Agências municipais.",
          "5 Superintendências Regionais e 10.744 Agências distritais.",
          "27 Centros de Qualidade e 645 Agências municipais.",
          "566 Superintendências Estaduais e 27 Agências municipais."
        ],
        answer: 0,
        comment: "A página 5 apresenta 27 Superintendências Estaduais e 566 Agências municipais na rede permanente do IBGE.",
        tip: "27 SES + 566 Agências."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Histórico dos Censos Agropecuários",
        stem: "Sobre o histórico dos Censos Agropecuários no Brasil, o primeiro Censo Agropecuário brasileiro ocorreu em",
        options: [
          "1920.",
          "1936.",
          "1970.",
          "1996.",
          "2007."
        ],
        answer: 0,
        comment: "O primeiro Censo Agropecuário brasileiro foi realizado em 1920.",
        tip: "1º Censo Agropecuário = 1920; IBGE criado em 1936; 12º Censo Agro coletado em 2027."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Conceitos: Agropecuário, Florestal e Aquícola",
        stem: "Na apostila (p. 7), as atividades investigadas no 12º Censo Agropecuário envolvem",
        options: [
          "agricultura e pecuária, atividade florestal e atividade aquícola.",
          "apenas mineração, siderurgia e comércio atacadista.",
          "somente construção civil e transporte rodoviário.",
          "exclusivamente serviços bancários e turismo urbano.",
          "apenas criação de animais de estimação."
        ],
        answer: 0,
        comment: "O título e o conteúdo da página 7 abrangem agropecuária, florestal e aquícola.",
        tip: "Agropecuária + Florestal + Aquícola."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Concepção e Impactos (FAO e Pronaf)",
        stem: "De acordo com a apostila (p. 10), o 12º Censo Agropecuário segue recomendações da FAO e subsidia políticas públicas como o",
        options: [
          "Pronaf.",
          "SIGC.",
          "CNEFE.",
          "MME.",
          "CNQ."
        ],
        answer: 0,
        comment: "A página 10 cita a FAO e o Pronaf no contexto da concepção e utilidade das informações do Censo Agropecuário.",
        tip: "FAO + Pronaf aparecem na página 10."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Permanente vs. Temporária",
        stem: "Pertencem à estrutura temporária do 12º Censo Agropecuário (p. 12–13)",
        options: [
          "o Centro Nacional de Qualidade (CNQ), o Centro Estadual de Qualidade (CEQ) e os Postos Censitários.",
          "a Diretoria de Geociências (DGC) e a Diretoria de Pesquisas (DPE).",
          "as Superintendências Estaduais (SES) e a Presidência do IBGE.",
          "apenas as Agências municipais permanentes.",
          "somente os ministérios estaduais."
        ],
        answer: 0,
        comment: "CNQ, CEQ e Postos Censitários compõem a estrutura temporária (~36 mil profissionais).",
        tip: "Sede e SES são permanentes; CNQ, CEQ e Postos Censitários são temporários."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Hierarquia no Posto Censitário",
        stem: "No Posto Censitário, quem faz a gestão do posto e tem o Agente Censitário Regional (ACR) diretamente subordinado a si é o",
        options: [
          "Assistente Operacional Regional (AOR).",
          "Agente Censitário Supervisor (ACS).",
          "Recenseador.",
          "Analista Censitário Nacional.",
          "Guia-intérprete."
        ],
        answer: 0,
        comment: "O AOR gere o Posto Censitário e tem o ACR subordinado a ele (p. 14–16).",
        tip: "AOR → ACR → ACS → Recenseador."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Atribuições do ACS e SIGC",
        stem: "Entre as funções do Agente Censitário Supervisor (ACS) (p. 17–18), está",
        options: [
          "treinar e supervisionar os Recenseadores, analisar relatórios e acompanhar alertas no SIGC.",
          "gerir o Posto Censitário no lugar do AOR.",
          "alterar os limites oficiais dos municípios.",
          "emitir escrituras de propriedade rural.",
          "atuar exclusivamente na Sede em Brasília."
        ],
        answer: 0,
        comment: "O ACS supervisiona e treina os Recenseadores, analisa relatórios e gerencia alertas no SIGC.",
        tip: "Supervisor direto do Recenseador em campo = ACS."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — MME, Mapa do Setor e DMC",
        stem: "Sobre os instrumentos de trabalho (p. 20–21), assinale a alternativa correta.",
        options: [
          "O Mapa Municipal Estatístico (MME) fica fixado no posto; o Mapa do Setor e o Descritivo orientam dentro do setor; e o DMC traz a lista prévia e o questionário eletrônico.",
          "O DMC é um mapa de papel que não possui tela nem questionário.",
          "O MME mostra apenas um único lote de terra sem vias de acesso.",
          "A lista prévia no DMC não pode ser atualizada em campo.",
          "O verso do Mapa do Setor não contém informações úteis."
        ],
        answer: 0,
        comment: "As páginas 20 e 21 apresentam essa função exata de MME, Mapa do Setor, Descritivo e DMC.",
        tip: "MME = posto/município | Mapa + Descritivo = setor | DMC = lista prévia + questionário."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Navegação e Imagens de Satélite",
        stem: "Na leitura de imagens de satélite ou orbitais em campo (p. 26–27), o Recenseador observa características como",
        options: [
          "forma, tamanho, localização e cores.",
          "apenas o nome do prefeito e o número do CEP.",
          "somente a profundidade dos oceanos.",
          "exclusivamente o valor da moeda estrangeira.",
          "apenas o número de habitantes por quarteirão."
        ],
        answer: 0,
        comment: "As páginas 26 e 27 destacam forma, tamanho, localização e cores.",
        tip: "Imagem de satélite: forma, tamanho, localização e cores."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — 5 Partes",
        stem: "De acordo com a página 28, o Descritivo do Setor Censitário é dividido em",
        options: [
          "cinco partes: Ponto Inicial e Ponto Final; Limites; Setores a serem excluídos; Estruturas territoriais não setorizadas; e Acessibilidade e Observações.",
          "duas partes: Introdução e Conclusão.",
          "três partes: Mapa, Escala e Legenda.",
          "quatro partes: Latitude, Longitude, Geocódigo e CEP.",
          "seis partes: Município, Distrito, Subdistrito, Bairro, Quadra e Lote."
        ],
        answer: 0,
        comment: "A página 28 apresenta essas exatas cinco partes do Descritivo do Setor.",
        tip: "5 partes do Descritivo: Ponto Inicial/Final, Limites, Setores a excluir, Não setorizadas e Acessibilidade/Observações."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Limites e Linhas Secas",
        stem: "Sobre limites de setores censitários e linhas secas (p. 29–30), assinale a alternativa correta.",
        options: [
          "Linhas secas são retas imaginárias não materializadas no terreno, e o recenseador não pode alterar os limites do setor, devendo comunicar imediatamente a supervisão em caso de dúvida.",
          "Linhas secas são cercas de arame farpado construídas pelo IBGE.",
          "O recenseador pode alterar o perímetro do setor sempre que encontrar um desvio.",
          "Rios, córregos e estradas nunca podem ser usados como limite.",
          "Dúvidas sobre limites devem ser resolvidas apenas no fim do censo."
        ],
        answer: 0,
        comment: "As páginas 29 e 30 definem linhas secas e proíbem alterar limites, exigindo comunicação imediata à supervisão em caso de dúvida.",
        tip: "Limite do setor não se altera; dúvida vai para a supervisão."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Setores a Excluir vs. Não Setorizados",
        stem: "De acordo com as páginas 30 e 31, \"Setores a serem excluídos\" e \"Estruturas territoriais não setorizadas\" diferenciam-se porque",
        options: [
          "em setores a serem excluídos você não deve coletar (cabem a outro recenseador), enquanto em estruturas não setorizadas você deve coletar normalmente no seu setor, com atenção ao acesso e à abordagem.",
          "ambos devem ser ignorados e deixados sem coleta.",
          "ambos pertencem obrigatoriamente a outro município.",
          "estruturas não setorizadas são proibidas de serem visitadas.",
          "setores a serem excluídos exigem entrevista em dobro."
        ],
        answer: 0,
        comment: "A página 30 trata dos setores a serem excluídos (não coletar) e a página 31 das estruturas não setorizadas (coletar normalmente no setor).",
        tip: "Excluído = não coleta. Não setorizado = coleta normalmente."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa",
        stem: "Segundo a apostila (p. 32–33), os totais da divisão político-administrativa do Brasil são",
        options: [
          "27 Unidades da Federação, 5.569 municípios, 10.744 distritos e cerca de 645 subdistritos.",
          "26 Unidades da Federação, 5.570 municípios, 566 distritos e 27 subdistritos.",
          "27 Unidades da Federação, 10.744 municípios, 5.569 distritos e 645 subdistritos.",
          "5 Unidades da Federação, 27 municípios, 566 distritos e 5.569 subdistritos.",
          "27 Unidades da Federação, 566 municípios, 10.744 distritos e 5.569 subdistritos."
        ],
        answer: 0,
        comment: "As páginas 32 e 33 trazem 27 UFs, 5.569 municípios, 10.744 distritos e cerca de 645 subdistritos.",
        tip: "5.569 Municípios | 10.744 Distritos | ~645 Subdistritos."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo e Situação",
        stem: "O geocódigo do setor censitário (p. 34) serve para",
        options: [
          "identificar unicamente cada setor no território nacional, evitando confusão entre nomes repetidos.",
          "substituir o questionário eletrônico do DMC.",
          "registrar o nome completo dos produtores.",
          "calcular o valor do imposto municipal.",
          "definir a cor da roupa do recenseador."
        ],
        answer: 0,
        comment: "O geocódigo identifica de forma única cada setor em todo o país (p. 34).",
        tip: "Geocódigo = identificação única do setor no Brasil."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais de Setores",
        stem: "Sobre os tipos especiais de setores censitários (p. 37–38), assinale a alternativa correta.",
        options: [
          "Agrupamento Indígena e Agrupamento Quilombola relacionam-se a 15 ou mais indivíduos; já Agrovila relaciona-se a mais de 50 domicílios associados a Projetos de Assentamento.",
          "ILPI refere-se a creches para bebês e IACA a abrigos para idosos.",
          "Setor com Baixo Patamar Domiciliar exige mais de 500 domicílios.",
          "Unidade Prisional aplica-se apenas a delegacias sem detentos.",
          "Quartel ou Base Militar não pode ser classificado como tipo especial."
        ],
        answer: 0,
        comment: "As páginas 37 e 38 apresentam esses critérios: 15+ para agrupamentos indígena/quilombola; > 50 domicílios em assentamento para agrovila; ILPI = idosos; IACA = crianças/adolescentes.",
        tip: "Indígena/Quilombola = 15+; Agrovila = > 50 domicílios em assentamento."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs e AIOs",
        stem: "Ao atuar com Povos e Comunidades Tradicionais (p. 39–42), o Recenseador deve",
        options: [
          "respeitar a autodeclaração, a multiplicidade de identidades, a escuta atenta, o sigilo e as perguntas específicas ativadas no DMC quando o setor estiver em AIO.",
          "exigir documento de identidade para aceitar a autodeclaração étnica.",
          "proibir a presença de guia-intérprete quando houver barreira de idioma.",
          "divulgar informações individuais às lideranças locais sem sigilo.",
          "ignorar as perguntas específicas do DMC em áreas de AIO."
        ],
        answer: 0,
        comment: "As páginas 39 a 42 destacam autodeclaração, multiplicidade de identidades, respeito, sigilo e AIOs no DMC.",
        tip: "PCTs: autodeclaração + respeito + sigilo + AIO no DMC."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE e Sigilo",
        stem: "No registro de endereços segundo o CNEFE e o sigilo estatístico (p. 43–47),",
        options: [
          "não se deve incluir nome de moradores ou proprietários no endereço ou ponto de referência, pois isso fere o sigilo estatístico.",
          "o nome completo do produtor deve sempre constar no ponto de referência.",
          "o modificador acompanha o número (como KM ou B), e o complemento detalha a unidade.",
          "o ponto de referência é obrigatório quando falta número ou complemento para localizar no logradouro.",
          "as alternativas A, C e D estão corretas."
        ],
        answer: 4,
        comment: "Todas as afirmações em A, C e D correspondem exatamente às orientações das páginas 46 e 47.",
        tip: "Sem nome de pessoa no endereço + modificador com número + ponto de referência quando faltar localização."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas",
        stem: "Sobre coordenadas geográficas em áreas rurais (p. 48–50), é correto afirmar que",
        options: [
          "a captura deve ser feita manualmente, preferencialmente na entrada da sede do estabelecimento, conferindo latitude (Norte/Sul, 0° a 90°) e longitude (Leste/Oeste, 0° a 180°).",
          "no Brasil, a latitude e a longitude são sempre positivas.",
          "a latitude mede a distância até o Meridiano de Greenwich.",
          "a captura rural dispensa conferência manual.",
          "a longitude varia de 0° a 90°."
        ],
        answer: 0,
        comment: "A captura rural é manual, preferencialmente na entrada da sede, com atenção a latitude (Equador, 0°–90°) e longitude (Greenwich, 0°–180°).",
        tip: "Rural = captura manual na entrada da sede."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Data e Período de Referência",
        stem: "No 12º Censo Agropecuário, a data de referência e o período de referência correspondem, respectivamente, a",
        options: [
          "31/12/2026 e 01/01/2026 a 31/12/2026.",
          "31/12/2027 e 01/01/2027 a 31/12/2027.",
          "01/01/2026 e 01/01/2025 a 31/12/2025.",
          "31/12/2025 e 01/01/2026 a 31/12/2026.",
          "30/06/2026 e 01/01/2026 a 30/06/2026."
        ],
        answer: 0,
        comment: "Data de referência = 31/12/2026; Período de referência = 01/01/2026 a 31/12/2026 (p. 51).",
        tip: "Data: 31/12/2026 | Período: 01/01/2026 a 31/12/2026."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Unidades Excluídas e Subsistência vs. Lazer",
        stem: "De acordo com as páginas 52 a 55, é unidade recenseável, e NÃO excluída:",
        options: [
          "pequena produção agrícola ou animal voltada à subsistência da família ou à venda/troca.",
          "criação de cães, gatos ou pássaros domésticos de estimação.",
          "cultivo ou criação exclusivamente para lazer, passatempo ou deleite.",
          "estação experimental, hotel-fazenda, prisão, hospital ou convento.",
          "animais destinados a laboratório ou produção de vacinas."
        ],
        answer: 0,
        comment: "Subsistência familiar e venda/troca são recenseáveis; pets, lazer/passatempo, laboratório/vacinas, hotel-fazenda, prisão, hospital e convento são excluídos.",
        tip: "Subsistência/venda = recenseável; lazer/passatempo/pets/instituições excluídas = não recenseável."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Lavouras e Pesque-Pague",
        stem: "Sobre lavouras e pesque-pague (p. 55–56), assinale a alternativa correta.",
        options: [
          "Lavoura temporária exige novo plantio após a colheita (ex.: milho, feijão, arroz, soja); lavoura permanente dura anos sem replantio (ex.: café, laranja, uva); e o pesque-pague entra quando há criação e engorda de peixes.",
          "Lavoura permanente é aquela plantada e colhida no mesmo ano, como a soja.",
          "Lavoura temporária inclui o café e a laranja.",
          "O pesque-pague entra mesmo que haja apenas compra de peixes já criados sem criação/engorda.",
          "Hidroponia é proibida no Censo Agropecuário."
        ],
        answer: 0,
        comment: "A distinção entre lavoura temporária, lavoura permanente e pesque-pague com criação/engorda consta nas páginas 55 e 56.",
        tip: "Temporária = replanta; Permanente = dura anos; Pesque-pague = criação e engorda."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Quando um produtor atuou em 2026 em terras arrendadas, em comodato, em parceria ou vazantes e não estava mais na área em 31/12/2026 (p. 57–58), ele",
        options: [
          "deve ser recenseado como produtor sem área referente à sua produção no período de referência.",
          "é excluído definitivamente por não estar na área em 31/12/2026.",
          "é registrado como unidade de lazer.",
          "não responde a nenhum questionário.",
          "transfere sua produção para o prefeito."
        ],
        answer: 0,
        comment: "Quem produziu no período de referência e deixou a área antes da data de referência é recenseado como produtor sem área (p. 57–58).",
        tip: "Produziu em 2026 e saiu antes de 31/12/2026 = produtor sem área."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Indústria e Boitel",
        stem: "Sobre estabelecimentos ligados a indústrias e boitel (p. 59), assinale a alternativa correta.",
        options: [
          "Em estabelecimento de indústria, o Censo Agro investiga a parte agropecuária/florestal/aquícola; no boitel, animais de terceiros são computados nos estabelecimentos de seus respectivos proprietários.",
          "No boitel, animais de terceiros são somados em dobro ao rebanho próprio.",
          "Estabelecimento de indústria tem toda a produção fabril somada ao Censo Agro.",
          "Boitel com animais próprios é sempre excluído.",
          "Animais de terceiros no boitel não pertencem a ninguém."
        ],
        answer: 0,
        comment: "A página 59 estabelece que a indústria tem investigada a parte agro/florestal/aquícola e que os animais de terceiros no boitel entram nos respectivos proprietários.",
        tip: "Boitel: animais de terceiros vão para o dono de cada animal."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "De acordo com a página 60, propriedade rural e estabelecimento agropecuário",
        options: [
          "não são sinônimos: uma propriedade pode ter mais de um estabelecimento (quando diferentes produtores exploram partes distintas com produção própria) e mais de uma propriedade pode formar um único estabelecimento.",
          "são sempre idênticos em todos os casos.",
          "nunca podem coexistir na mesma área.",
          "exigem sempre escritura pública em cartório.",
          "existem apenas fora do perímetro urbano."
        ],
        answer: 0,
        comment: "A página 60 explica que propriedade rural e estabelecimento agropecuário não se confundem.",
        tip: "Propriedade ≠ Estabelecimento."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Sede vs. Maior Parte das Terras",
        stem: "Quando um estabelecimento se estende por mais de um setor ou município (p. 61),",
        options: [
          "é recenseado onde fica a Sede (computando toda a produção no município da Sede); na ausência de Sede, considera-se onde está a maior parte das terras.",
          "é recenseado sempre no município de maior população, ignorando a Sede.",
          "divide a produção igualmente entre todos os setores.",
          "não é recenseado se cruzar divisa municipal.",
          "exige dois questionários idênticos."
        ],
        answer: 0,
        comment: "A Sede prevalece; sem Sede, vale a maior parte das terras (p. 61).",
        tip: "1º = Sede | 2º (sem sede) = Maior parte das terras."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — Rios/Estradas e 4 Condições",
        stem: "Sobre áreas não contínuas e elementos que cortam as terras (p. 61–63), assinale a alternativa correta.",
        options: [
          "Rios, estradas ou ferrovias cortando as terras não caracterizam descontinuidade; já áreas não contínuas só formam um único estabelecimento se atenderem às 4 condições (mesmo município, mesmos recursos técnicos, mesmos recursos humanos e administração única).",
          "Uma estrada de terra cortando a fazenda cria automaticamente dois estabelecimentos.",
          "Áreas não contínuas em municípios diferentes formam um único estabelecimento no município de maior área.",
          "Faltando administração única, continuam sendo obrigatoriamente um único estabelecimento.",
          "Rios que cortam a área impedem a coleta."
        ],
        answer: 0,
        comment: "As páginas 61 a 63 apresentam essas regras de continuidade e das 4 condições para áreas não contínuas.",
        tip: "Rio/estrada/ferrovia não divide área; áreas não contínuas exigem as 4 condições juntas."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Em casos de sucessão, partilha ou litígio (p. 65), é correto afirmar que",
        options: [
          "na partilha com consenso há 1 estabelecimento; quando cada herdeiro ocupa e explora separadamente sua parte, são estabelecimentos diferentes; e no litígio vale quem era responsável economicamente na data de referência.",
          "no litígio, o juiz é considerado o produtor responsável.",
          "na partilha sem divisão de área, cada filho gera um estabelecimento distinto automaticamente.",
          "disputa judicial impede o recenseamento da área.",
          "herdeiro que não explora a terra é sempre produtor sem área."
        ],
        answer: 0,
        comment: "A página 65 traz essas três regras de sucessão, partilha e litígio.",
        tip: "Consenso = 1 | Herdeiros em partes separadas = separados | Litígio = responsável econômico em 31/12/2026."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "De acordo com as páginas 65 e 66, um estabelecimento que não teve produção no período de referência por ter apenas pés novos ou por perda climática deve",
        options: [
          "ser recenseado normalmente, anotando o motivo no campo Observações do DMC.",
          "ser excluído da lista prévia por não ter colheita.",
          "ser registrado como hotel-fazenda.",
          "ser ignorado até o próximo censo.",
          "ser classificado como unidade de lazer."
        ],
        answer: 0,
        comment: "A página 66 orienta a recensear normalmente e registrar o motivo no campo Observações do DMC.",
        tip: "Pés novos ou perda climática = recenseia + anota em Observações do DMC."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Reservas Extrativistas",
        stem: "Segundo as notas da página 66, as reservas extrativistas têm subsistência baseada principalmente",
        options: [
          "no extrativismo, complementado por agricultura de subsistência e criação de animais de pequeno porte, com uso sustentável.",
          "na mineração pesada e em grandes indústrias.",
          "em parques temáticos urbanos.",
          "na monocultura extensiva sem controle ambiental.",
          "na criação de animais de laboratório."
        ],
        answer: 0,
        comment: "A nota 4 da página 66 descreve as reservas extrativistas com base no extrativismo, agricultura de subsistência e criação de pequeno porte, visando uso sustentável.",
        tip: "Reserva extrativista = extrativismo + subsistência/pequeno porte + uso sustentável."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária",
        stem: "Na exploração comunitária (p. 66), a produção coletiva e a produção individual diferenciam-se porque",
        options: [
          "na coletiva, trabalham juntos numa mesma área e dividem a produção (1 questionário); na individual, cada família decide o que produzir e o destino de sua produção (1 questionário por família).",
          "na coletiva preenche-se um questionário por família e na individual apenas 1 para toda a área.",
          "nenhuma das duas exige preenchimento de questionário.",
          "na individual não há decisão familiar sobre o destino da produção.",
          "apenas a produção individual ocorre em áreas comunitárias."
        ],
        answer: 0,
        comment: "A página 66 define exatamente que produção coletiva = 1 questionário e produção individual = 1 questionário por família.",
        tip: "Coletiva = 1 questionário; Individual = 1 questionário por família."
      }
    ]
  });
})();
