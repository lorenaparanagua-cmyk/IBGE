/**
 * AProve — Simulado 03 Completo (11/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S3 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Questionários concluídos por equipe no posto">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Questionários Concluídos por Equipe</text>
        <line x1="52" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="52" y1="35" x2="52" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="44" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="44" y="112" text-anchor="end" font-size="11" fill="#64748B">30</text>
        <text x="44" y="52" text-anchor="end" font-size="11" fill="#64748B">60</text>
        <rect x="85" y="78" width="52" height="90" rx="4" fill="#1D5FD1"/><text x="111" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">45</text><text x="111" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. A</text>
        <rect x="175" y="58" width="52" height="110" rx="4" fill="#0F2D52"/><text x="201" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">55</text><text x="201" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. B</text>
        <rect x="265" y="98" width="52" height="70" rx="4" fill="#1D5FD1"/><text x="291" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">35</text><text x="291" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. C</text>
        <rect x="355" y="118" width="52" height="50" rx="4" fill="#1D5FD1"/><text x="381" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">25</text><text x="381" y="186" text-anchor="middle" font-size="11" fill="#334155">Eq. D</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 3,
    title: "Simulado 03",
    date: "11/12/2026",
    focus: "Instrumentos de Trabalho (MME, DMC, Lista Prévia) e Interpretação de Textos",
    texts: {
      T1: {
        title: "Mapas na mão, passos no chão e paciência de quem observa",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Quem chega a uma área rural pela primeira vez costuma achar que o mapa basta para explicar tudo. Logo percebe, porém, que o desenho no papel é apenas o ponto de partida: o terreno real tem inclinações, cercas antigas, trilhas abertas pelo gado e distâncias que parecem curtas no olhar apressado, mas exigem horas de caminhada.",
          "Para não se perder nem deixar nenhuma parte do caminho para trás, o trabalho exige método. Conferir o ponto de partida, acompanhar cada limite com calma e observar onde começa ou termina a área de responsabilidade evitam idas e vindas desnecessárias.",
          "Além da orientação geográfica, o contato humano faz diferença decisiva. Muitas vezes, o morador que está na porteira ou na varanda sabe informar se o vizinho mudou de atividade, se houve venda de parte da terra ou se existe alguma família produzindo mais adiante.",
          "Ainda assim, a curiosidade profissional tem limites claros. Respeitar a privacidade, não expor nomes nem situações pessoais de terceiros e manter a postura cordial são hábitos que preservam a confiança de toda a comunidade.",
          "No fim do dia, quando cada ponto é conferido com critério, o percurso deixa de ser uma sequência de passos soltos e ganha sentido como parte de um retrato coletivo."
        ]
      },
      T2: {
        title: "Pequenos detalhes que sustentam grandes decisões",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Na vida pública, decisões importantes raramente nascem do nada. Elas costumam depender de informações reunidas pacientemente em milhares de lugares distintos, muitas vezes em condições simples e sem holofotes.",
          "Um erro pequeno cometido no início de um levantamento — como trocar um número, ignorar uma unidade produtiva nova ou repetir o mesmo registro em dois locais — pode parecer inofensivo na hora, mas ganha proporção quando os resultados são somados para um município inteiro.",
          "Por isso, a atenção aos detalhes não é excesso de burocracia: é cuidado com o resultado final. Revisar o que foi anotado, conferir prazos e tirar dúvidas antes que o problema se espalhe são práticas que economizam tempo e evitam retrabalho.",
          "Quando o cuidado se torna rotina, quem analisa os dados recebe um material firme para orientar investimentos, programas sociais e políticas de desenvolvimento que alcançam quem mais precisa."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o primeiro parágrafo do Texto I, a leitura apressada de um mapa pode levar a",
        options: [
          "confundir distâncias que parecem curtas, mas exigem longos deslocamentos no terreno real.",
          "apagar todas as trilhas, cercas e inclinações existentes na região.",
          "dispensar a conferência dos limites da área durante o percurso.",
          "substituir totalmente as informações fornecidas pelos moradores locais.",
          "tornar desnecessário o planejamento do ponto de partida."
        ],
        answer: 0,
        comment: "O primeiro parágrafo afirma que o terreno real tem distâncias que parecem curtas no olhar apressado, mas exigem horas de caminhada.",
        tip: "Na interpretação literal, procure a ideia que reproduz fielmente a relação de causa e efeito do texto."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias apresentadas no Texto I, depois de mencionar que o morador local costuma saber sobre mudanças na atividade ou na posse da terra (parágrafo 3), o texto",
        options: [
          "critica o uso de mapas impressos em áreas rurais de difícil acesso.",
          "destaca a necessidade de respeitar a privacidade, evitar a exposição de terceiros e manter cordialidade.",
          "explica por que o trabalho começa sempre antes do nascer do sol.",
          "afirma que as cercas antigas eliminam a necessidade de conferir limites.",
          "conclui que o contato humano dispensa qualquer critério de conferência."
        ],
        answer: 1,
        comment: "Logo após o terceiro parágrafo, o quarto parágrafo trata dos limites éticos: respeitar a privacidade, não expor nomes/situações pessoais e manter postura cordial.",
        tip: "Acompanhe a progressão entre os parágrafos: o 3º fala do contato com moradores; o 4º, da discrição e cordialidade."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No último parágrafo do Texto I, em \"o percurso deixa de ser uma sequência de passos soltos e ganha sentido\", o termo \"ganha sentido\" refere-se a",
        options: [
          "\"a curiosidade profissional\".",
          "\"a comunidade\".",
          "\"o percurso\".",
          "\"a porteira\".",
          "\"a privacidade\"."
        ],
        answer: 2,
        comment: "O sujeito de 'deixa de ser' e 'ganha sentido' é 'o percurso' realizado ao longo do dia.",
        tip: "Identifique quem pratica ou sofre a ação verbal para não confundir o núcleo do sujeito com complementos."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No quarto parágrafo do Texto I, a expressão \"Ainda assim\" introduz uma ideia de",
        options: [
          "finalidade.",
          "consequência.",
          "ressalva / oposição.",
          "proporção.",
          "comparação."
        ],
        answer: 2,
        comment: "'Ainda assim' funciona como conector adversativo/concessivo de ressalva, contrapondo o valor do contato com moradores ao limite do respeito à privacidade.",
        tip: "'Ainda assim', 'mesmo assim' e 'apesar disso' costumam marcar ressalva ou quebra de expectativa."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No quarto parágrafo do Texto I, o adjetivo \"cordial\" (em \"manter a postura cordial\") tem sentido equivalente a",
        options: [
          "rude.",
          "afastada.",
          "cortês.",
          "indiferente.",
          "rigorosa."
        ],
        answer: 2,
        comment: "No contexto de atendimento e diálogo com moradores, 'cordial' equivale a cortês, amável e respeitosa.",
        tip: "Descarte palavras com carga negativa ou oposta ('rude', 'indiferente')."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado corretamente, conforme a norma-padrão.",
        options: [
          "O agente retornou à sede do município no fim da tarde.",
          "A equipe caminhou à passos lentos pela estrada molhada.",
          "Não foi possível chegar à qualquer acordo sobre o desvio.",
          "O aviso foi dirigido à elas antes do início da rota.",
          "A atividade terá início à partir das oito horas."
        ],
        answer: 0,
        comment: "'Retornou à sede' une a preposição 'a' (de retornar a) ao artigo feminino 'a' (de 'a sede'). Não há crase antes de 'passos', 'qualquer', pronome 'elas' nem em 'a partir de'.",
        tip: "Teste: 'retornou à sede' → 'retornou ao posto'. Como há 'ao' no masculino, há 'à' no feminino."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "A estrada vicinal, apresentava trechos difíceis após a chuva.",
          "Ao iniciar a caminhada, o agente conferiu os limites da área.",
          "Os moradores da localidade, ajudaram a identificar o acesso.",
          "O terreno acidentado, exige atenção redobrada durante a rota.",
          "As anotações feitas no campo, garantem maior precisão."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula separa corretamente a oração subordinada adverbial temporal deslocada ('Ao iniciar a caminhada'). Nas demais, a vírgula separa indevidamente o sujeito do verbo.",
        tip: "Orações reduzidas ou adverbiais deslocadas no início do período pedem vírgula para isolá-las da oração principal."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal obedece à norma-padrão.",
        options: [
          "Existem muitas trilhas estreitas entre as propriedades rurais.",
          "Fazem dez anos que aquela cerca foi construída na divisa.",
          "Houveram dúvidas sobre o ponto exato da travessia.",
          "Falta informações claras sobre o desvio da estrada principal.",
          "Costuma-se conferir os mapas antes de sair para a rota."
        ],
        answer: 0,
        comment: "O verbo 'existir' é pessoal e concorda com o sujeito plural 'muitas trilhas estreitas'. Em B e C, 'fazer' (tempo) e 'haver' (= existir) são impessoais (ficam no singular); em D, 'faltam informações claras'.",
        tip: "Diferença clássica: 'HÁ muitas trilhas' (impessoal, singular) × 'EXISTEM muitas trilhas' (pessoal, concorda no plural)."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "Segundo o Texto II, um erro pequeno cometido no início de um levantamento pode tornar-se relevante porque",
        options: [
          "impede qualquer pessoa de ler os relatórios finais.",
          "ganha proporção quando os dados são somados para um município inteiro.",
          "anula automaticamente todas as entrevistas corretas já feitas.",
          "substitui a necessidade de conferir prazos e registros.",
          "ocorre apenas quando há excesso de informações nas redes sociais."
        ],
        answer: 1,
        comment: "O segundo parágrafo explica que um erro pequeno ganha proporção quando os resultados são somados para um município inteiro.",
        tip: "Atenção ao porquê apresentado no texto: soma municipal amplia o impacto de falhas isoladas."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Tipologia e Finalidade",
        textId: "T2",
        stem: "O objetivo principal do Texto II é",
        options: [
          "contar uma história de ficção sobre a rotina de um escritório público.",
          "mostrar que o cuidado com os detalhes e a conferência das informações sustentam boas decisões públicas.",
          "ensinar como operar aparelhos eletrônicos por meio de comandos obrigatórios.",
          "descrever a paisagem de uma cidade litorânea durante o inverno.",
          "defender que os erros iniciais não afetam o planejamento local."
        ],
        answer: 1,
        comment: "Todo o texto argumenta que pequenas falhas afetam o conjunto e que a revisão e o cuidado garantem dados úteis às decisões públicas.",
        tip: "A tese central reúne a ideia de cuidado nos detalhes com a utilidade das informações para políticas e decisões."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No terceiro parágrafo do Texto II, em \"Por isso, a atenção aos detalhes não é excesso de burocracia\", a expressão \"Por isso\" expressa",
        options: [
          "conclusão / consequência.",
          "condição.",
          "comparação.",
          "concessão.",
          "tempo."
        ],
        answer: 0,
        comment: "'Por isso' retoma o risco de ampliar erros na soma municipal e introduz a conclusão de que a atenção aos detalhes é necessária.",
        tip: "'Por isso', 'portanto' e 'logo' costumam indicar conclusão ou consequência do que foi dito antes."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente segundo a norma-padrão vigente.",
        options: [
          "município — análise — possível",
          "médico — vôo — prática",
          "número — idéia — crítica",
          "técnico — crêem — órgão",
          "pública — dêem — saude"
        ],
        answer: 0,
        comment: "'Município', 'análise' e 'crítica' são proparoxítonas; 'possível' é paroxítona terminada em 'l'. Nas demais, há palavras com acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Lembre-se: 'análise' e 'análises' são proparoxítonas e levam acento agudo."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A equipe iniciou a conferência _______ três dias e reuniu-se _______ da organização das rotas.\"",
        options: [
          "há — acerca",
          "a — há cerca",
          "há — à cerca",
          "a — acerca",
          "há cerca — a cerca"
        ],
        answer: 0,
        comment: "'Há três dias' indica tempo decorrido; 'acerca da organização' equivale a 'sobre a organização'.",
        tip: "Verifique se a lacuna pede tempo passado ('há') ou assunto ('acerca de')."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está em conformidade com a norma-padrão a frase:",
        options: [
          "A conferência dos dados exige cuidado com os prazos.",
          "Os agentes assistiram o encontro de capacitação no posto.",
          "Eles obedeceram todas as orientações sem questionar.",
          "A equipe preferiu sair mais cedo do que enfrentar calor forte.",
          "O supervisor informou os recenseadores dos novos roteiros."
        ],
        answer: 0,
        comment: "'Cuidado com os prazos' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' pede objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Evite 'preferir X do que Y' e 'assistir o filme/reunião' na norma culta."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No trecho \"que alcançam quem mais precisa\" (parágrafo 4), o vocábulo \"mais\" classifica-se como",
        options: [
          "substantivo.",
          "advérbio de intensidade.",
          "conjunção adversativa.",
          "artigo indefinido.",
          "preposição."
        ],
        answer: 1,
        comment: "Nesse contexto, 'mais' modifica o verbo 'precisa', intensificando o sentido e atuando como advérbio de intensidade.",
        tip: "Quando 'mais' intensifica verbo, adjetivo ou outro advérbio, é advérbio de intensidade."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Números Inteiros / Divisibilidade e MDC",
        stem: "Um agente separou 72 canetas e 96 pranchetas em kits iguais, cada um com o mesmo número de canetas e o mesmo número de pranchetas, sem deixar sobras. Qual é o maior número de kits que podem ser formados?",
        options: [
          "12.",
          "16.",
          "18.",
          "24.",
          "36."
        ],
        answer: 3,
        comment: "MDC(72, 96): 72 = 2³ × 3² e 96 = 2⁵ × 3. Fatores comuns com menores expoentes: 2³ × 3 = 8 × 3 = 24 kits (3 canetas e 4 pranchetas cada).",
        tip: "Decomponha em fatores primos e pegue os comuns de menor expoente para achar o MDC."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De uma quantia de R$ 1.200,00 reservada para despesas de campo, utilizou-se 2/5 na primeira semana e 1/3 do restante na segunda semana. Quanto sobrou ao final da segunda semana?",
        options: [
          "R$ 360,00.",
          "R$ 420,00.",
          "R$ 480,00.",
          "R$ 540,00.",
          "R$ 600,00."
        ],
        answer: 2,
        comment: "1ª semana: 2/5 de 1.200 = R$ 480,00. Restam R$ 720,00. 2ª semana: 1/3 de 720 = R$ 240,00. Sobra final: 720 - 240 = R$ 480,00.",
        tip: "Na 2ª semana, a fração incide sobre o que restou (R$ 720,00), não sobre R$ 1.200,00."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Simples e Composta",
        stem: "Quatro agentes visitam 36 estabelecimentos rurais em 3 dias. Mantendo a mesma capacidade de trabalho, quantos estabelecimentos serão visitados por 6 agentes em 5 dias?",
        options: [
          "60.",
          "72.",
          "80.",
          "90.",
          "108."
        ],
        answer: 3,
        comment: "Mais agentes → mais estabelecimentos (direta: 6/4). Mais dias → mais estabelecimentos (direta: 5/3). x = 36 × (6/4) × (5/3) = 36 × 1,5 × (5/3) = 54 × (5/3) = 90.",
        tip: "Quando 'estabelecimentos' é a grandeza procurada, mais gente e mais dias aumentam o total (ambas diretas)."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em um setor com 150 estabelecimentos recenseados, 40% possuem criação de bovinos. Entre os que possuem criação de bovinos, 30% também produzem leite. Quantos estabelecimentos desse setor produzem leite?",
        options: [
          "15.",
          "18.",
          "20.",
          "24.",
          "30."
        ],
        answer: 1,
        comment: "40% de 150 = 60 estabelecimentos com bovinos. 30% de 60 = 0,30 × 60 = 18 estabelecimentos.",
        tip: "Calcule primeiro o subgrupo (60) e depois aplique a segunda porcentagem (30% de 60 = 18)."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O triplo de um número somado a 14 é igual ao quíntuplo desse mesmo número menos 6. Qual é esse número?",
        options: [
          "8.",
          "9.",
          "10.",
          "12.",
          "14."
        ],
        answer: 2,
        comment: "3x + 14 = 5x - 6 → 14 + 6 = 5x - 3x → 20 = 2x → x = 10.",
        tip: "Traduza palavra por palavra: 'triplo + 14 = quíntuplo - 6'."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Conversão de Unidades de Superfície",
        stem: "Uma área de reflorestamento mede 2,4 km². Sabendo que 1 km² equivale a 100 hectares e que 1 hectare equivale a 10.000 m², essa área corresponde a",
        options: [
          "24 hectares.",
          "240 hectares.",
          "2.400 hectares.",
          "24.000 hectares.",
          "0,24 hectare."
        ],
        answer: 1,
        comment: "2,4 km² × 100 ha/km² = 240 hectares.",
        tip: "Multiplique por 100 para converter km² em hectares: 2,4 × 100 = 240."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Proporção",
        stem: "Um veículo percorre 90 km em 1 hora e 30 minutos. Mantendo a velocidade constante, que distância percorrerá em 2 horas e 15 minutos?",
        options: [
          "115 km.",
          "120 km.",
          "125 km.",
          "135 km.",
          "150 km."
        ],
        answer: 3,
        comment: "1h30min = 90 min → 90 km em 90 min = 1 km por minuto! 2h15min = 135 min → 135 × 1 = 135 km.",
        tip: "Converter para minutos revelou na hora a taxa de 1 km/min."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Área de Triângulo e Quadrado",
        stem: "Um terreno quadrado tem perímetro de 48 m. A área desse terreno, em metros quadrados, é",
        options: [
          "48 m².",
          "96 m².",
          "120 m².",
          "144 m².",
          "192 m²."
        ],
        answer: 3,
        comment: "Lado = 48 / 4 = 12 m. Área = 12 × 12 = 144 m².",
        tip: "Perímetro do quadrado = 4 × lado; Área = lado². Não confunda os dois!"
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Volume e Litros",
        stem: "Um reservatório cúbico tem aresta interna de 2 metros. Sabendo que 1 m³ equivale a 1.000 litros, quantos litros de água cabem totalmente nesse reservatório?",
        options: [
          "2.000 litros.",
          "4.000 litros.",
          "6.000 litros.",
          "8.000 litros.",
          "12.000 litros."
        ],
        answer: 3,
        comment: "Volume = 2³ = 8 m³. Em litros: 8 × 1.000 = 8.000 litros.",
        tip: "Volume do cubo é a³ (2 × 2 × 2 = 8), e não 2 × 3 = 6."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um trabalhador recebeu R$ 1.850,00 pelo serviço realizado e pagou 3 parcelas iguais de R$ 280,00. Quanto restou desse valor?",
        options: [
          "R$ 840,00.",
          "R$ 910,00.",
          "R$ 990,00.",
          "R$ 1.010,00.",
          "R$ 1.050,00."
        ],
        answer: 3,
        comment: "3 × 280 = R$ 840,00. Restou: 1.850 - 840 = R$ 1.010,00.",
        tip: "Calcule primeiro o total gasto nas 3 parcelas (840) e depois subtraia do total recebido."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Proporcionalidade",
        stem: `Com base no gráfico de questionários concluídos por quatro equipes: ${SVG_BAR_S3} o total concluído pela Equipe B supera o da Equipe D em`,
        options: [
          "20 questionários.",
          "25 questionários.",
          "30 questionários.",
          "35 questionários.",
          "40 questionários."
        ],
        answer: 2,
        comment: "Equipe B = 55; Equipe D = 25. Diferença: 55 - 25 = 30 questionários.",
        tip: "Leia o topo de cada barra com atenção antes de subtrair."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Estatística — Média e Mediana",
        stem: "Cinco setores rurais apresentaram, respectivamente, 14, 18, 22, 16 e 20 estabelecimentos agropecuários. A média aritmética e a mediana desse conjunto são, respectivamente,",
        options: [
          "18 e 18.",
          "18 e 20.",
          "17 e 18.",
          "19 e 18.",
          "18 e 16."
        ],
        answer: 0,
        comment: "Soma = 14 + 18 + 22 + 16 + 20 = 90 → Média = 90 / 5 = 18. Ordem crescente: 14, 16, [18], 20, 22 → Mediana = 18.",
        tip: "Quando os dados formam uma sequência simétrica/equidistante, média e mediana coincidem."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:100.000, uma rodovia é representada por um segmento de 8,5 cm. A extensão real dessa rodovia, em quilômetros, é",
        options: [
          "0,85 km.",
          "8,5 km.",
          "85 km.",
          "850 km.",
          "8.500 km."
        ],
        answer: 1,
        comment: "Na escala 1:100.000, 1 cm no mapa = 100.000 cm = 1 km na realidade. Logo, 8,5 cm = 8,5 km.",
        tip: "Guarde de cor: escala 1:100.000 significa que 1 cm no mapa equivale a exatamente 1 km real."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Uma sala retangular tem 6 m de comprimento, 4 m de largura e 3 m de altura. O volume dessa sala, em metros cúbicos, é",
        options: [
          "13 m³.",
          "24 m³.",
          "36 m³.",
          "72 m³.",
          "108 m³."
        ],
        answer: 3,
        comment: "Volume do paralelepípedo = comprimento × largura × altura = 6 × 4 × 3 = 72 m³.",
        tip: "Multiplique as três dimensões (6 × 4 × 3) para achar o volume."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em uma equipe de 36 pessoas, a razão entre homens e mulheres é de 4 para 5. Quantas mulheres há nessa equipe?",
        options: [
          "12.",
          "16.",
          "18.",
          "20.",
          "24."
        ],
        answer: 3,
        comment: "Total de partes = 4 + 5 = 9. Cada parte = 36 / 9 = 4. Mulheres = 5 partes = 5 × 4 = 20.",
        tip: "Some as partes da razão (4 + 5 = 9), divida o total (36) por 9 e multiplique pela parte pedida (5)."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Pesquisa Censitária e Universo",
        stem: "De acordo com a apostila (p. 6), uma pesquisa censitária difere de outras investigações porque",
        options: [
          "coleta dados de toda a população do universo investigado — no Censo Agropecuário, todos os estabelecimentos agropecuários situados no território nacional.",
          "investiga apenas estabelecimentos situados em capitais estaduais.",
          "coleta informações somente de propriedades com mais de 500 hectares.",
          "entrevista apenas os prefeitos de cada município.",
          "substitui a coleta de campo por estimativas de satélite sem visitas."
        ],
        answer: 0,
        comment: "Pesquisa censitária investiga toda a população do universo definido; no Censo Agro, são todos os estabelecimentos agropecuários no território nacional.",
        tip: "Censo = universo completo (todos os estabelecimentos agropecuários do país)."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "12º Censo Agropecuário — Objetivos e Cadastro",
        stem: "Entre os objetivos esperados para o 12º Censo Agropecuário, Florestal e Aquícola (p. 9), inclui-se",
        options: [
          "estruturar um cadastro de estabelecimentos agropecuários específico para a implementação de pesquisas amostrais.",
          "substituir todos os censos demográficos futuros do IBGE.",
          "restringir a divulgação dos resultados a relatórios impressos em um único município.",
          "avaliar apenas a criação de animais domésticos de estimação em apartamentos.",
          "eliminar a estratificação por tipologias como agricultura familiar e patronal."
        ],
        answer: 0,
        comment: "A página 9 aponta explicitamente a estruturação de um cadastro específico de estabelecimentos para pesquisas amostrais, além de edições digitais e estratificação por tipologias.",
        tip: "O Censo Agro também serve de base/cadastro para futuras pesquisas amostrais."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Conceito de Agropecuário",
        stem: "Na apostila (p. 7), o termo \"agropecuário\" refere-se especificamente às atividades de",
        options: [
          "agricultura e pecuária, ou seja, produção vegetal e criação de animais.",
          "mineração e extração de petróleo em bacias sedimentares.",
          "comércio varejista e serviços bancários em áreas urbanas.",
          "construção civil e transporte rodoviário de cargas.",
          "fabricação de máquinas agrícolas e fertilizantes químicos."
        ],
        answer: 0,
        comment: "Agropecuário = agricultura e pecuária (produção vegetal e criação de animais).",
        tip: "Agropecuário = agricultura + pecuária; Florestal = matas/florestas + extrativismo; Aquícola = meio aquático."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Organizacional — COAGRO e DPE",
        stem: "No organograma da estrutura censitária apresentado na apostila (p. 12), a Coordenação de Estatísticas Agropecuárias (COAGRO) vincula-se à",
        options: [
          "Diretoria de Pesquisas (DPE).",
          "Diretoria de Geociências (DGC).",
          "Superintendência Estadual do Rio de Janeiro.",
          "Agência Municipal do IBGE.",
          "Fundação Nacional dos Povos Indígenas (FUNAI)."
        ],
        answer: 0,
        comment: "Conforme o organograma da página 12, a COAGRO está vinculada à Diretoria de Pesquisas (DPE).",
        tip: "DGC = Geociências; DPE = Pesquisas (onde fica a COAGRO)."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Analistas Censitários (CNQ e CEQ)",
        stem: "Sobre o Analista Censitário Nacional e o Analista Censitário Estadual (p. 14–15), é correto afirmar que",
        options: [
          "ambos pertencem ao quadro temporário e atuam na supervisão da qualidade dos dados e coordenação dos Agentes Censitários de Qualidade (ACQ), em âmbito nacional e estadual, respectivamente.",
          "são cargos exclusivos de nível fundamental sem relação com a agropecuária.",
          "o Analista Censitário Estadual é subordinado ao Recenseador em cada setor.",
          "o Analista Censitário Nacional atua apenas em um único município.",
          "nenhum deles tem relação com o monitoramento da qualidade."
        ],
        answer: 0,
        comment: "As páginas 14 e 15 mostram que os analistas temporários (nível superior ligado a pesquisa/agropecuária) supervisionam a qualidade e coordenam ACQs no CNQ (nacional) e no CEQ (estadual).",
        tip: "CNQ = qualidade nacional; CEQ = qualidade estadual (ligado à SES)."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Apoio Administrativo e de TI no Posto",
        stem: "Nos Postos Censitários, os profissionais temporários responsáveis por apoiar o Assistente Operacional Regional (AOR) nas atividades administrativas e nas questões de tecnologia da informação são, respectivamente,",
        options: [
          "o ACS e o Recenseador.",
          "o Agente Censitário Administrativo (ACA) e o Agente Censitário de Informática (ACI).",
          "o Analista Nacional e o Analista Estadual.",
          "o ACR e o guia-intérprete.",
          "o ACA e o ACS."
        ],
        answer: 1,
        comment: "Conforme a página 15, o ACA apoia as atividades administrativas do AOR e o ACI presta apoio relativo a questões de tecnologia da informação ao AOR.",
        tip: "ACA = Administrativo; ACI = Informática."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Atribuições do Recenseador",
        stem: "Entre as atribuições do Recenseador listadas na apostila (p. 18), inclui-se",
        options: [
          "gerenciar o Posto Censitário no lugar do AOR.",
          "ir a campo diariamente na rota definida, abordar responsáveis, realizar entrevistas, registrar e transmitir dados (incluindo fotos, parcelas, coordenadas e questionários), agendar entrevistas e zelar pelo DMC e pelo sigilo.",
          "alterar os limites do setor sempre que julgar conveniente.",
          "definir o geocódigo dos municípios da Unidade da Federação.",
          "substituir o ACS na aplicação de treinamentos para outros supervisores."
        ],
        answer: 1,
        comment: "A página 18 resume essas atribuições essenciais do Recenseador em campo.",
        tip: "Recenseador = coleta presencial, rota, entrevistas, registro/transmissão no DMC, agendamento, zelo ao DMC e sigilo."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — Mapa do Setor e Descritivo",
        stem: "Sobre o Mapa do Setor Censitário e o Descritivo do Setor (p. 20 e 23), é correto afirmar que",
        options: [
          "o descritivo é um texto que define todo o contorno do setor, auxiliando no reconhecimento dos limites da área de coleta.",
          "o mapa do setor traz apenas rodovias pavimentadas e não possui legenda nem escala.",
          "o descritivo do setor é usado apenas para anotar o nome dos informantes.",
          "o recenseador deve usar apenas o descritivo e ignorar o mapa durante toda a coleta.",
          "nenhum dos dois ajuda a confirmar os limites da área de trabalho."
        ],
        answer: 0,
        comment: "O Descritivo do Setor define textualmente todo o contorno/limites do setor e orienta o reconhecimento da área de coleta.",
        tip: "Mapa + Descritivo trabalham juntos para localizar e confirmar os limites do setor."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Navegação — Interpretação de Imagens de Satélite",
        stem: "Ao interpretar imagens de satélite ou orbitais durante a navegação em campo (p. 26–27), o Recenseador deve observar características como",
        options: [
          "forma, tamanho, localização e cores — por exemplo, rotatórias em formato circular, galpões maiores que casas e pastagens em tons de verde.",
          "apenas o idioma falado pelos moradores de cada residência.",
          "somente o número do CEP impresso no céu da imagem.",
          "exclusivamente o valor de mercado das propriedades rurais.",
          "apenas a profundidade dos rios sem considerar estradas ou edificações."
        ],
        answer: 0,
        comment: "As páginas 26 e 27 destacam forma, tamanho, localização e cores como critérios práticos de leitura de imagens de satélite.",
        tip: "Imagem de satélite: observe FORMA, TAMANHO, LOCALIZAÇÃO e CORES."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Limites de Setores Rurais",
        stem: "Na descrição do perímetro de setores censitários rurais (p. 29), costumam ser utilizados como delimitadores",
        options: [
          "corpos hídricos (rios, córregos, igarapés, arroios, lagos etc.), rodovias/estradas/ferrovias, caminhos/ramais/acessos e linhas secas.",
          "apenas postes de iluminação pública e semáforos de avenidas.",
          "somente divisas de bairros comerciais com calçadas largas.",
          "exclusivamente linhas férreas desativadas há mais de um século.",
          "apenas cercas internas de um único curral."
        ],
        answer: 0,
        comment: "A página 29 agrupa os limites setoriais em corpos hídricos, vias (rodovias, estradas, ferrovias), caminhos/ramais e linhas secas.",
        tip: "Limites rurais comuns: água, estradas/ferrovias, ramais/caminhos e linhas secas."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa — Municípios e Estados",
        stem: "De acordo com a apostila (p. 32–33), os municípios brasileiros são unidades federativas autônomas de caráter local, dividem integralmente os estados e são criados, incorporados, fundidos ou desmembrados por",
        options: [
          "lei estadual, somando ao todo 5.569 municípios.",
          "decreto municipal do próprio prefeito, somando 10.744 municípios.",
          "lei complementar de cada distrito, somando 645 municípios.",
          "ato administrativo da superintendência do IBGE, somando 27 municípios.",
          "tratado internacional da FAO, somando 5.570 municípios."
        ],
        answer: 0,
        comment: "A página 32 informa que os municípios são criados/alterados por lei estadual e totalizam 5.569 no Brasil.",
        tip: "Municípios: criados/alterados por LEI ESTADUAL; total = 5.569."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Área de Atuação do Recenseador",
        stem: "De acordo com a página 33, o Recenseador não deve realizar registros de endereços de estabelecimentos agropecuários nem entrevistas",
        options: [
          "em dias úteis no período da manhã.",
          "fora da área do setor censitário para a qual foi designado.",
          "em propriedades rurais com mais de 10 hectares.",
          "quando o estabelecimento tiver criação de animais.",
          "em assentamentos rurais ou agrovilas."
        ],
        answer: 1,
        comment: "A página 33 enfatiza que não devem ser feitos registros de endereços nem entrevistas fora do setor censitário designado ao Recenseador.",
        tip: "Cada Recenseador coleta apenas dentro do seu setor censitário designado."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Classificação por Situação — Área Urbana",
        stem: "No quadro de classificação dos setores censitários (p. 36), a categoria \"Área urbana\" subdivide-se em",
        options: [
          "aglomerado rural e área rural.",
          "área urbana de alta densidade de edificações, área urbana de baixa densidade de edificações e núcleo urbano.",
          "massa d'água e linha seca.",
          "agrovila e agrupamento quilombola.",
          "unidade prisional e quartel."
        ],
        answer: 1,
        comment: "A tabela da página 36 divide Área urbana em: alta densidade de edificações, baixa densidade de edificações e núcleo urbano.",
        tip: "Situação urbana: alta densidade, baixa densidade e núcleo urbano."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Alojamento/Acampamento e Convento/Hospital",
        stem: "Com base nas páginas 37 e 38, assinale a alternativa correta sobre tipos de setores censitários.",
        options: [
          "Alojamento é um domicílio coletivo (como de universidades ou empresas) para moradia temporária, e acampamento é instalação improvisada (barracas, tendas, estruturas rústicas), exigindo no mínimo 50 habitantes residindo há mais de um ano.",
          "Quartel e Base Militar referem-se a instalações com no máximo 5 habitantes.",
          "ILPI significa Instituição de Longa Permanência para Infância e Adolescência.",
          "Setor com Baixo Patamar Domiciliar ocorre apenas em áreas com mais de 500 domicílios.",
          "Agrupamento Quilombola exige ao menos 500 domicílios urbanos."
        ],
        answer: 0,
        comment: "A definição de alojamento e acampamento (mínimo de 50 habitantes residindo há mais de um ano) está na página 37.",
        tip: "Alojamento/Acampamento: >= 50 habitantes residindo há > 1 ano."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs e Áreas de Interesse Operacional (AIOs)",
        stem: "Caso o setor censitário pertença total ou parcialmente a uma Área de Interesse Operacional (AIO) de algum povo ou comunidade tradicional (p. 41),",
        options: [
          "a área será automaticamente carregada no mapa do setor digital e as entrevistas terão perguntas específicas apresentadas automaticamente no DMC.",
          "o setor será cancelado e não terá nenhuma entrevista realizada.",
          "o recenseador deverá ignorar a AIO, pois ela não aparece no DMC.",
          "a entrevista será feita apenas por telefone sem visita local.",
          "todas as famílias deverão responder a um único questionário sem distinção."
        ],
        answer: 0,
        comment: "A página 41 explica que a AIO é carregada automaticamente no mapa digital e traz perguntas específicas automáticas no DMC.",
        tip: "Setor em AIO: carrega no mapa digital + ativa perguntas específicas no DMC."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE — Componentes",
        stem: "De acordo com a página 43, o endereço no padrão do CNEFE é registrado por meio dos seguintes sete componentes:",
        options: [
          "Logradouro, Localidade, CEP, Número e modificador, Complemento, Ponto de referência e Coordenadas geográficas.",
          "Bairro, Rua, Número, CPF, RG, Telefone e E-mail.",
          "Estado, Município, Distrito, Setor, Matrícula, Área e Produção.",
          "Logradouro, CEP, Nome do produtor, Renda, Área, Rebanho e Coordenadas.",
          "Localidade, Latitude, Longitude, Tipo de solo, Safra, CEP e Número."
        ],
        answer: 0,
        comment: "A lista exata dos 7 componentes do endereço CNEFE está na página 43.",
        tip: "Os 7 componentes do CNEFE: logradouro, localidade, CEP, número/modificador, complemento, ponto de referência e coordenadas."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE — Ponto de Referência",
        stem: "Sobre o uso do \"Ponto de referência\" no registro de endereços (p. 46–47), é correto afirmar que",
        options: [
          "é obrigatório nos casos em que o endereço não possui número ou complemento que permita sua localização no logradouro, sendo frequente em áreas rurais.",
          "deve sempre conter o nome completo e o apelido do morador para facilitar a busca.",
          "é proibido em áreas rurais e usado apenas em avenidas asfaltadas.",
          "deve ser repetido de forma redundante em todo endereço, mesmo quando há numeração formal.",
          "substitui a necessidade de registrar o município e o estado."
        ],
        answer: 0,
        comment: "A página 47 afirma que o ponto de referência é obrigatório quando falta número ou complemento para localizar no logradouro, comum em áreas rurais, e não deve ser usado de forma redundante nem identificar pessoas.",
        tip: "Sem número/complemento que localize = ponto de referência obrigatório (sem nome de pessoa)."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas — Definições",
        stem: "No Sistema de Coordenadas Geográficas (p. 48), a latitude e a longitude são medidas, respectivamente, em graus a partir",
        options: [
          "do Meridiano de Greenwich e da Linha do Equador.",
          "da Linha do Equador (0° a 90°, Norte ou Sul) e do Meridiano de Greenwich (0° a 180°, Leste ou Oeste).",
          "dos Trópicos de Câncer e de Capricórnio.",
          "do nível do mar e do polo magnético.",
          "da capital do estado e da sede do município."
        ],
        answer: 1,
        comment: "Latitude = afastamento da Linha do Equador (0° a 90°, Norte/Sul); Longitude = afastamento de Greenwich (0° a 180°, Leste/Oeste) (p. 48).",
        tip: "Latitude = Equador (0°–90°, N/S) | Longitude = Greenwich (0°–180°, L/O)."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Unidades Recenseáveis e Não Recenseáveis",
        stem: "Conforme a página 51, no 12º Censo Agropecuário, além de estabelecimentos agropecuários, também são recenseadas como unidades principais",
        options: [
          "escolas, igrejas, lojas e unidades domiciliares sem atividade produtiva investigada.",
          "apenas os estabelecimentos agropecuários; lojas, escolas, hospitais, igrejas e unidades domiciliares (sem exploração agropecuária/florestal/aquícola) não fazem parte da coleta do Censo Agro.",
          "hospitais e delegacias situados em zonas rurais.",
          "agências bancárias e postos de combustível.",
          "prédios comerciais de áreas urbanas de alta densidade."
        ],
        answer: 1,
        comment: "A página 51 deixa claro que apenas os estabelecimentos agropecuários são recenseados no Censo Agro; lojas, escolas, hospitais, igrejas e unidades domiciliares não fazem parte.",
        tip: "Censo Agro recenseia estabelecimentos agropecuários — não é Censo Demográfico de domicílios."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Conceito de Estabelecimento Agropecuário",
        stem: "Todo estabelecimento agropecuário tem como objetivo a produção — seja para venda (comercialização) ou para subsistência — independentemente de seu (sua)",
        options: [
          "tamanho, forma jurídica, localização (área rural ou urbana) ou valor da produção.",
          "extensão mínima obrigatória de 50 hectares contínuos.",
          "localização exclusiva fora do perímetro urbano.",
          "posse de registro em cartório com escritura definitiva.",
          "contratação de pelo menos cinco empregados permanentes."
        ],
        answer: 0,
        comment: "A página 55 destaca que o conceito independe de tamanho, forma jurídica, localização (rural ou urbana) ou valor da produção.",
        tip: "Estabelecimento agropecuário independe de tamanho, forma jurídica, área rural/urbana e valor da produção."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Lavoura Temporária, Permanente e Cultivos",
        stem: "Segundo as páginas 55 e 56, constituem exemplos corretos de lavoura temporária, lavoura permanente e cultivo em outros meios, respectivamente:",
        options: [
          "café, milho e pecuária.",
          "milho/feijão/arroz/soja, café/laranja/uva e hidroponia.",
          "laranja, soja e criação de abelhas.",
          "hidroponia, extração de madeira e aquicultura.",
          "soja, mandioca e criação de cães."
        ],
        answer: 1,
        comment: "Lavoura temporária: milho, feijão, arroz, soja; Lavoura permanente: café, laranja, uva; Outros meios: hidroponia (p. 55–56).",
        tip: "Temporária = replanta todo ano (milho, soja); Permanente = dura anos sem replantio (café, laranja, uva)."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área — Recursos Naturais e Áreas Temporárias",
        stem: "De acordo com a página 57, quando um produtor atua sem área própria ou espaço físico delimitado — utilizando recursos naturais ou áreas temporárias (como vazantes de rios, matas ou beira de estradas) — o Recenseador deve",
        options: [
          "ignorar a atividade, pois sem área delimitada não há estabelecimento.",
          "registrar a atividade desenvolvida pelo produtor e aplicar o questionário.",
          "encaminhar o produtor à prefeitura para regularizar a posse antes da entrevista.",
          "registrar apenas se houver escritura pública da área utilizada.",
          "classificar o produtor como unidade não recenseável."
        ],
        answer: 1,
        comment: "A página 57 afirma que, nos casos de produtores sem área, deve ser registrada a atividade desenvolvida e o questionário também deve ser aplicado.",
        tip: "Produtor sem área também responde ao questionário!"
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimentos Pertencentes a Indústrias",
        stem: "Em uma usina/indústria que também possui plantio próprio de cana ou criação de animais vinculada ao negócio, os dados referentes à atividade industrial propriamente dita (como produção industrial, venda, trabalhadores e salários da fábrica)",
        options: [
          "são coletados pelo Censo Agropecuário dentro do questionário de lavoura temporária.",
          "serão coletados por outras pesquisas do IBGE, cabendo ao Censo Agropecuário investigar somente a parte diretamente ligada à atividade agropecuária, florestal e aquícola.",
          "são somados em dobro no questionário agropecuário.",
          "são registrados no campo de coordenadas geográficas.",
          "impedem a coleta da parte agrícola."
        ],
        answer: 1,
        comment: "A página 59 esclarece que a atividade industrial será coletada por outras pesquisas do IBGE, restando ao Censo Agro a parte agropecuária, florestal e aquícola.",
        tip: "No Censo Agro, parte industrial vai para outras pesquisas do IBGE; só a parte agro/florestal/aquícola entra."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural e Múltiplos Estabelecimentos",
        stem: "Uma mesma propriedade rural pode abrigar mais de um estabelecimento agropecuário quando",
        options: [
          "dentro da mesma propriedade, diferentes produtores exploram partes distintas da área, cada um com sua própria produção.",
          "o proprietário possui apenas uma casa de veraneio sem nenhuma produção.",
          "a área total da propriedade é inferior a 1 hectare.",
          "há apenas criação de pássaros e cães domésticos.",
          "a propriedade está localizada em área urbana."
        ],
        answer: 0,
        comment: "Conforme a página 60, quando diferentes produtores exploram partes distintas da mesma propriedade com produção própria, cada exploração pode corresponder a um estabelecimento diferente.",
        tip: "Mais de 1 produtor com produções próprias em partes distintas da mesma fazenda = >1 estabelecimento."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Conceito de Sede",
        stem: "Na apostila (p. 61), \"Sede\" de um estabelecimento agropecuário é definida como",
        options: [
          "a prefeitura do município onde fica o setor censitário.",
          "o local destinado à administração dos trabalhos do estabelecimento, desde que esteja localizada na área do estabelecimento (em muitos casos, a residência do produtor).",
          "qualquer agência do IBGE na Unidade da Federação.",
          "a capital do estado onde a produção é comercializada.",
          "o maior rio que atravessa o setor censitário."
        ],
        answer: 1,
        comment: "A definição literal da página 61 é: local destinado à administração dos trabalhos do estabelecimento, desde que esteja localizada na área do estabelecimento.",
        tip: "Sede = administração dos trabalhos, DENTRO da área do estabelecimento."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — Condição Territorial",
        stem: "Um produtor explora três áreas separadas entre si, utilizando os mesmos recursos técnicos e humanos e sob administração única. Porém, duas áreas ficam no Município A e a terceira fica no Município B. Segundo a apostila (p. 61–63),",
        options: [
          "todas as três áreas formam um único estabelecimento no Município A.",
          "não se cumprem simultaneamente as quatro condições para um único estabelecimento (pois não estão no mesmo município), devendo a área de outro município ser tratada como outro estabelecimento e contatado o supervisor.",
          "nenhuma das três áreas deve ser recenseada por haver separação espacial.",
          "as três áreas passam a ser consideradas produtores sem área.",
          "a área do Município B deve ser somada à do Município A sem avisar a supervisão."
        ],
        answer: 1,
        comment: "Para formar um único estabelecimento a partir de áreas não contínuas, é obrigatório estar no mesmo município (além das demais condições). Área em outro município é outro estabelecimento e exige contato com o supervisor.",
        tip: "Áreas não contínuas só viram 1 estabelecimento se atenderem às 4 condições juntas — inclusive MESMO MUNICÍPIO."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão e Partilha com Consenso",
        stem: "Em um estabelecimento agropecuário em processo de sucessão ou partilha, quando há consenso entre os herdeiros, ele deve ser recenseado",
        options: [
          "como um único estabelecimento, cabendo ao inventariante, ao representante legal ou ao condômino responsável prestar as informações.",
          "como tantos estabelecimentos quantos forem os filhos do falecido, mesmo sem divisão de área.",
          "como unidade não recenseável até a emissão do formal de partilha.",
          "apenas se houver disputa judicial entre os herdeiros.",
          "como produtor sem área."
        ],
        answer: 0,
        comment: "A página 65 indica que, havendo consenso entre herdeiros em sucessão ou partilha, recenseia-se como um único estabelecimento, com informações prestadas por inventariante, representante legal ou condômino responsável.",
        tip: "Sucessão/Partilha com consenso = 1 estabelecimento."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção por Razões Climáticas",
        stem: "Um produtor teve perda total de sua lavoura em 2026 em razão de seca/geada (razões climáticas). De acordo com as páginas 65 e 66, esse estabelecimento",
        options: [
          "deve ser recenseado, registrando-se no campo Observações do DMC o motivo da ausência de produção.",
          "deve ser excluído do cadastro e não recenseado.",
          "deve ser registrado como hotel-fazenda.",
          "deve ter sua produção estimada pelo recenseador sem anotar nada no DMC.",
          "só entra se tiver rebanho bovino."
        ],
        answer: 0,
        comment: "Estabelecimento com perda de produção por razões climáticas deve ser recenseado, registrando o motivo no campo Observações do DMC (p. 65–66).",
        tip: "Perda climática em 2026: recenseia normalmente e anota o motivo em Observações do DMC."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Reservas Extrativistas e Terras Indígenas",
        stem: "Conforme as notas de rodapé da página 66, as reservas extrativistas são áreas utilizadas por populações tradicionais cuja subsistência se baseia principalmente",
        options: [
          "na mineração industrial em grande escala.",
          "no extrativismo, complementado por agricultura de subsistência e criação de animais de pequeno porte, visando à proteção dos meios de vida e ao uso sustentável.",
          "na instalação de resorts e parques temáticos urbanos.",
          "na monocultura extensiva de exportação sem controle ambiental.",
          "na criação exclusiva de animais de laboratório."
        ],
        answer: 1,
        comment: "A nota 4 da página 66 define reservas extrativistas exatamente com base no extrativismo, complementado por agricultura de subsistência e criação de animais de pequeno porte, com uso sustentável.",
        tip: "Reserva extrativista = extrativismo + subsistência/pequeno porte + uso sustentável."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária — Produção Coletiva",
        stem: "Em uma área de exploração comunitária na qual as famílias trabalham juntas numa mesma área e dividem a produção entre si (produção coletiva), o Recenseador deve (p. 66)",
        options: [
          "preencher apenas um questionário.",
          "preencher um questionário para cada família separadamente.",
          "aplicar um questionário para cada hectare da área coletiva.",
          "não preencher nenhum questionário, pois a produção é repartida.",
          "registrar cada família como um município distinto."
        ],
        answer: 0,
        comment: "Na produção coletiva (trabalham juntos na mesma área e dividem a produção), preenche-se apenas um questionário (p. 66).",
        tip: "Produção coletiva (juntos e dividem) = 1 questionário; Produção individual (cada família decide/destina) = 1 por família."
      }
    ]
  });
})();
