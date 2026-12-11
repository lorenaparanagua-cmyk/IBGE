/**
 * AProve — Simulado 24 Completo (01/01/2027)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S24 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Domicílios levantados por tipo especial de setor">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Domicílios em Setores Especiais por Tipo</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">40</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">80</text>
        <rect x="86" y="63" width="52" height="105" rx="4" fill="#1D5FD1"/><text x="112" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">70</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Agrovila</text>
        <rect x="176" y="123" width="52" height="45" rx="4" fill="#0F2D52"/><text x="202" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">30</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Quilomb.</text>
        <rect x="266" y="138" width="52" height="30" rx="4" fill="#1D5FD1"/><text x="292" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">20</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Indígena</text>
        <rect x="356" y="153" width="52" height="15" rx="4" fill="#10B981"/><text x="382" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">10</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">B. Patamar</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 24,
    title: "Simulado 24",
    date: "01/01/2027",
    focus: "Agrovila, ILPI/IACA, Baixo Patamar Domiciliar e Ortografia/Parônimos",
    texts: {
      T1: {
        title: "Assentamentos, instituições coletivas e lugares com poucas moradias",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Além das cidades movimentadas e das fazendas tradicionais, o mapa censitário do Brasil contempla formas especiais de ocupação humana. Em projetos de assentamento rural, por exemplo, quando as residências se agrupam em número expressivo formando uma vila organizada, surge a chamada agrovila.",
          "Há também espaços onde dezenas de pessoas residem de forma coletiva por longos períodos, como instituições de longa permanência para idosos, abrigos de acolhimento para crianças e adolescentes, alojamentos ou unidades prisionais. Conhecer a terminologia atualizada dessas instituições evita termos ultrapassados e garante respeito no atendimento.",
          "No extremo oposto da concentração, existem setores extensos com baixíssimo número de moradias. Nesses locais, justamente porque há poucas unidades espalhadas, deixar uma única propriedade sem visita compromete fortemente a cobertura da região."
        ]
      },
      T2: {
        title: "Palavras parecidas na escrita, mas diferentes no sentido",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Na escrita formal, algumas palavras possuem pronúncia idêntica ou muito semelhante, mas grafia e significado bem distintos. Confundir essas formas pode comprometer a clareza de um relatório ou bilhete.",
          "É o caso da diferença entre 'há' (do verbo haver, indicando tempo passado ou existência) e 'a' (preposição usada para tempo futuro ou distância). Da mesma forma, 'acerca de' significa 'sobre / a respeito de', enquanto 'a cerca de' indica proximidade ou distância aproximada.",
          "Observar o contexto da frase permite escolher a grafia exata sem hesitação."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o terceiro parágrafo do Texto I, nos setores extensos com baixíssimo número de moradias, deixar uma única propriedade sem visita é grave porque",
        options: [
          "compromete fortemente a cobertura da região justamente por haver poucas unidades espalhadas.",
          "elimina a necessidade de utilizar mapas durante o deslocamento.",
          "transforma automaticamente o setor em uma agrovila.",
          "dispensa o registro das unidades que já foram visitadas.",
          "impede o atendimento em instituições coletivas."
        ],
        answer: 0,
        comment: "O terceiro parágrafo explica que, por haver poucas unidades espalhadas, deixar uma única sem visita compromete fortemente a cobertura.",
        tip: "Localize no 3º parágrafo o impacto da omissão em setores com poucas moradias."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de abordar instituições coletivas e a importância de usar terminologia atualizada e respeitosa (parágrafo 2), o autor",
        options: [
          "passa ao extremo oposto da concentração, tratando de setores extensos com baixíssimo número de moradias.",
          "afirma que projetos de assentamento não possuem moradias agrupadas.",
          "critica a organização de vilas em áreas rurais.",
          "descreve a arquitetura de hospitais urbanos.",
          "nega que haja setores com poucas moradias no país."
        ],
        answer: 0,
        comment: "O terceiro parágrafo inicia exatamente com 'No extremo oposto da concentração...'.",
        tip: "Leia o 3º parágrafo logo após o 2º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"Nesses locais, justamente porque há poucas unidades espalhadas\", a expressão \"Nesses locais\" retoma",
        options: [
          "\"setores extensos com baixíssimo número de moradias\".",
          "\"projetos de assentamento rural\".",
          "\"instituições de longa permanência para idosos\".",
          "\"cidades movimentadas\".",
          "\"unidades prisionais\"."
        ],
        answer: 0,
        comment: "'Nesses locais' retoma o referente da frase imediatamente anterior.",
        tip: "'Nesses locais' aponta para o sujeito/tema da frase anterior."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"justamente porque há poucas unidades espalhadas\", o vocábulo \"porque\" introduz ideia de",
        options: [
          "causa / explicação.",
          "oposição.",
          "finalidade.",
          "condição negativa.",
          "tempo futuro."
        ],
        answer: 0,
        comment: "'Porque' apresenta a razão/causa pela qual omitir uma unidade compromete a cobertura.",
        tip: "'Porque' = conjunção causal/explicativa."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No primeiro parágrafo do Texto I, o adjetivo \"expressivo\" (em \"em número expressivo\") tem sentido equivalente a",
        options: [
          "significativo / considerável.",
          "insignificante.",
          "nulo.",
          "provisório.",
          "secreto."
        ],
        answer: 0,
        comment: "'Número expressivo' significa quantidade significativa, considerável.",
        tip: "Descarte antônimos como 'insignificante' e 'nulo'."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche correta e respectivamente as lacunas: \"A entrevista ocorreu _______ duas semanas, o posto fica _______ dois quilômetros daqui e o relatório trata _______ produtividade rural.\"",
        options: [
          "há — a — acerca da",
          "a — há — acerca da",
          "há — à — há cerca da",
          "a — a — à cerca da",
          "há — a — a cerca da"
        ],
        answer: 0,
        comment: "'Há duas semanas' = tempo passado; 'a dois quilômetros' = distância; 'acerca da produtividade' = sobre a produtividade.",
        tip: "Passado = há | Distância/futuro = a | Sobre = acerca de."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa em que o emprego de \"onde\" ou \"aonde\" está de acordo com a norma-padrão.",
        options: [
          "O setor onde o recenseador trabalha fica próximo ao rio.",
          "Não sabemos onde os técnicos vão levar os equipamentos.",
          "A comunidade aonde moramos tem cinquenta famílias.",
          "O posto aonde fica a coordenação abre às oito horas.",
          "As estradas aonde passamos estavam bem conservadas."
        ],
        answer: 0,
        comment: "'Onde' indica permanência/lugar fixo ('trabalha onde'). 'Aonde' indica movimento/destino com verbo que rege preposição 'a' ('vão aonde').",
        tip: "Lugar fixo (morar, trabalhar, ficar) = ONDE | Movimento para algum lugar (ir, chegar) = AONDE."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "A terminologia atualizada garante respeito à dignidade das pessoas atendidas.",
          "O agente seguiu à pé até a entrada da agrovila.",
          "Não houve falha atribuída à nenhuma instituição.",
          "O relatório foi entregue à ele no posto.",
          "A visita começa à partir das nove horas."
        ],
        answer: 0,
        comment: "'Respeito à dignidade' reúne preposição 'a' + artigo feminino 'a' ('a dignidade'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'respeito ao direito' → no feminino, 'à dignidade'."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "O mapa censitário do Brasil, contempla formas especiais de ocupação.",
          "Em projetos de assentamento rural, as residências agrupadas podem formar uma agrovila.",
          "A terminologia atualizada das instituições, evita termos ultrapassados.",
          "Os setores extensos com poucas moradias, exigem cobertura cuidadosa.",
          "As propriedades mais afastadas, fazem parte da área de coleta."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar deslocado ('Em projetos de assentamento rural'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem setores extensos com baixíssimo número de moradias.",
          "Fazem muitos anos que aquela agrovila foi estruturada.",
          "Houveram dúvidas sobre a classificação da instituição.",
          "Falta informações sobre o acesso às moradias isoladas.",
          "Devem haver poucas residências nesse setor rural."
        ],
        answer: 0,
        comment: "'Existem setores extensos' concorda com o sujeito plural. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, a expressão \"a cerca de\" (separada e sem acento) é utilizada para indicar",
        options: [
          "proximidade ou distância aproximada.",
          "tempo passado.",
          "assunto ou tema ('sobre').",
          "uma cerca física de madeira.",
          "finalidade."
        ],
        answer: 0,
        comment: "O segundo parágrafo explica literalmente que 'a cerca de' indica proximidade ou distância aproximada.",
        tip: "Acerca de = sobre | Há cerca de = faz aproximadamente | A cerca de = distância/futuro aproximado."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "idêntica — pronúncia — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "grafia — dêem — saude"
        ],
        answer: 0,
        comment: "'Idêntica' (proparoxítona), 'pronúncia' (paroxítona em ditongo) e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas e paroxítonas em ditongo crescente são acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, a expressão \"Da mesma forma\" estabelece ideia de",
        options: [
          "semelhança / paralelismo entre pares de palavras homófonas ou parônimas.",
          "oposição.",
          "condição negativa.",
          "tempo passado.",
          "conclusão."
        ],
        answer: 0,
        comment: "'Da mesma forma' introduz um segundo exemplo paralelo ('acerca de' vs. 'a cerca de').",
        tip: "'Da mesma forma' = do mesmo modo."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "O contexto da frase ajuda na escolha da grafia exata.",
          "Os alunos assistiram a aula sobre ortografia.",
          "Eles obedeceram todas as regras de acentuação.",
          "O candidato preferiu escrever às pressas do que conferir o dicionário.",
          "A equipe informou os colegas sobre o resultado."
        ],
        answer: 0,
        comment: "'Ajuda na escolha' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No último parágrafo do Texto II, em \"escolher a grafia exata sem hesitação\", o vocábulo \"exata\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Exata' qualifica o substantivo 'grafia', sendo um adjetivo.",
        tip: "Palavra que qualifica substantivo ('grafia exata') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em uma agrovila com 80 domicílios, 45% possuem horta ou criação de aves voltada à subsistência ou venda. Quantos domicílios possuem essa atividade?",
        options: [
          "32.",
          "36.",
          "40.",
          "44.",
          "48."
        ],
        answer: 1,
        comment: "45% de 80 = 0,45 × 80 = 36 domicílios.",
        tip: "50% de 80 = 40; 5% de 80 = 4 → 40 - 4 = 36."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De 420 lotes de um projeto de assentamento, 2/7 ficam na área norte e, do restante, 3/5 ficam na área central. Quantos lotes ficam na área sul (o que sobrou)?",
        options: [
          "90.",
          "100.",
          "120.",
          "150.",
          "180."
        ],
        answer: 2,
        comment: "Norte: 2/7 de 420 = 120 → restam 300. Central: 3/5 de 300 = 180 → sobram 300 - 180 = 120.",
        tip: "420 - 120 = 300 restantes; sobram 2/5 de 300 = 120."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Um recenseador visita 12 domicílios em 3 horas em um setor de baixo patamar domiciliar. Mantendo o ritmo, quantos domicílios visitará em 7 horas?",
        options: [
          "24.",
          "26.",
          "28.",
          "30.",
          "32."
        ],
        answer: 2,
        comment: "12 / 3 = 4 por hora → 7 × 4 = 28 domicílios.",
        tip: "4 por hora × 7 horas = 28."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O dobro da quantidade de domicílios de uma agrovila, aumentado de 16, é igual a 148. Quantos domicílios há nessa agrovila?",
        options: [
          "58.",
          "62.",
          "66.",
          "70.",
          "82."
        ],
        answer: 2,
        comment: "2x + 16 = 148 → 2x = 132 → x = 66.",
        tip: "148 - 16 = 132; 132 / 2 = 66."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Um projeto de assentamento ocupa 14,5 km². Em hectares (1 km² = 100 ha), essa área corresponde a",
        options: [
          "145 ha.",
          "1.450 ha.",
          "14.500 ha.",
          "145.000 ha.",
          "1,45 ha."
        ],
        answer: 1,
        comment: "14,5 × 100 = 1.450 ha.",
        tip: "Multiplique km² por 100."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Uma praça comunitária retangular de uma agrovila mede 40 m por 28 m. Sua área, em m², é",
        options: [
          "136 m².",
          "560 m².",
          "1.020 m².",
          "1.120 m².",
          "2.240 m²."
        ],
        answer: 3,
        comment: "40 × 28 = 1.120 m².",
        tip: "4 × 28 = 112 → 40 × 28 = 1.120 m²."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Uma caixa d'água comunitária armazena 7.500 litros. Em m³ (1 m³ = 1.000 L), esse volume é",
        options: [
          "0,75 m³.",
          "7,5 m³.",
          "75 m³.",
          "750 m³.",
          "7.500 m³."
        ],
        answer: 1,
        comment: "7.500 / 1.000 = 7,5 m³.",
        tip: "Divida litros por 1.000."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Uma associação comprou 5 sacos de sementes a R$ 78,40 cada. Quanto gastou ao todo?",
        options: [
          "R$ 382,00.",
          "R$ 388,00.",
          "R$ 392,00.",
          "R$ 396,00.",
          "R$ 402,00."
        ],
        answer: 2,
        comment: "5 × 78,40 = 390 + 2 = R$ 392,00.",
        tip: "5 × 78 = 390; 5 × 0,40 = 2 → R$ 392,00."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Gráficos e Totalização",
        stem: `Com base no gráfico de domicílios em setores especiais: ${SVG_BAR_S24} o total de domicílios representados no gráfico é`,
        options: [
          "110.",
          "120.",
          "130.",
          "140.",
          "150."
        ],
        answer: 2,
        comment: "70 + 30 + 20 + 10 = 130 domicílios.",
        tip: "70 + 30 = 100; 20 + 10 = 30 → 130."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "As quantidades de domicílios em cinco setores de baixo patamar são: 6, 12, 4, 15 e 8. A média aritmética e a mediana dessas quantidades são, respectivamente,",
        options: [
          "9 e 8.",
          "9 e 12.",
          "8 e 9.",
          "10 e 8.",
          "9 e 6."
        ],
        answer: 0,
        comment: "Soma = 6 + 12 + 4 + 15 + 8 = 45 → Média = 45 / 5 = 9. Ordem crescente: 4, 6, [8], 12, 15 → Mediana = 8.",
        tip: "Ordene: 4, 6, 8, 12, 15 → mediana = 8; média = 45 / 5 = 9."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:50.000, a extensão de uma agrovila mede 3,4 cm. Na realidade, essa extensão é",
        options: [
          "1,7 km.",
          "3,4 km.",
          "6,8 km.",
          "17 km.",
          "34 km."
        ],
        answer: 0,
        comment: "3,4 × 50.000 = 170.000 cm = 1.700 m = 1,7 km.",
        tip: "Na escala 1:50.000, 1 cm = 0,5 km → metade de 3,4 = 1,7 km."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um cubo tem aresta de 9 cm. A área de uma única face desse cubo é",
        options: [
          "18 cm².",
          "36 cm².",
          "81 cm².",
          "486 cm².",
          "729 cm³."
        ],
        answer: 2,
        comment: "9² = 81 cm².",
        tip: "Área de 1 face = 9 × 9 = 81 cm²."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em uma agrovila com 84 lotes, a razão entre lotes ocupados e lotes vagos é de 11 para 1. Quantos lotes estão ocupados?",
        options: [
          "7.",
          "70.",
          "77.",
          "80.",
          "83."
        ],
        answer: 2,
        comment: "Total de partes = 11 + 1 = 12. Cada parte = 84 / 12 = 7. Ocupados = 11 × 7 = 77.",
        tip: "84 / 12 = 7 por parte → 11 × 7 = 77."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "MDC",
        stem: "Dois lotes de mudas com 60 e 90 unidades serão divididos em caixas iguais com a maior quantidade possível por caixa, sem sobra. Quantas mudas terá cada caixa?",
        options: [
          "10.",
          "15.",
          "20.",
          "30.",
          "45."
        ],
        answer: 3,
        comment: "MDC(60, 90) = 30 mudas por caixa.",
        tip: "30 divide 60 (2) e 90 (3) → MDC = 30."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Sistema do 1º Grau",
        stem: "A soma de dois números é 98, e a diferença entre eles é 24. Qual é o menor número?",
        options: [
          "35.",
          "37.",
          "39.",
          "61.",
          "74."
        ],
        answer: 1,
        comment: "(98 - 24) / 2 = 74 / 2 = 37.",
        tip: "Menor = (Soma - Diferença) / 2 = 74 / 2 = 37."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Agrovila",
        stem: "De acordo com a página 38 da apostila, \"Agrovila\" é definida como",
        options: [
          "setor censitário com mais de 50 domicílios associados a Projetos de Assentamento.",
          "qualquer bairro comercial de uma capital.",
          "um agrupamento indígena com menos de 15 moradores.",
          "uma unidade prisional estadual.",
          "uma massa d'água navegável."
        ],
        answer: 0,
        comment: "Página 38.",
        tip: "Agrovila = > 50 domicílios associados a Projetos de Assentamento."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — ILPI e IACA",
        stem: "Segundo as páginas 37 e 38, ILPI e IACA correspondem, respectivamente, a",
        options: [
          "Instituição de Longa Permanência para Idosos (substituindo termos antigos como asilo) e Instituição de Acolhimento de Crianças e Adolescentes (substituindo termos antigos como orfanato).",
          "Instituto Local de Pesquisa Industrial e Instituto Agrícola de Cultivo Aquático.",
          "Índice Local de Produção Interna e Índice Anual de Coleta Agropecuária.",
          "Inspetoria Local de Postos Indígenas e Inspetoria de Assentamentos.",
          "Informação Limite de Perímetro Interno e Identificação de Área Comunitária."
        ],
        answer: 0,
        comment: "Páginas 37 e 38.",
        tip: "ILPI = Idosos | IACA = Crianças/Adolescentes."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Setor com Baixo Patamar Domiciliar",
        stem: "De acordo com a página 38, o \"Setor com Baixo Patamar Domiciliar\"",
        options: [
          "possui pequena quantidade de domicílios/unidades, exigindo atenção redobrada do recenseador para não omitir nenhuma unidade.",
          "tem mais de 1.000 edifícios.",
          "dispensa visita em campo.",
          "pertence sempre à área urbana de alta densidade.",
          "é excluído do levantamento."
        ],
        answer: 0,
        comment: "Página 38.",
        tip: "Baixo patamar domiciliar = poucas unidades; exige atenção para não pular nenhuma."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Agrupamento Indígena e Quilombola — Critério 15+",
        stem: "Segundo a página 37, Agrupamento Indígena e Agrupamento Quilombola exigem",
        options: [
          "15 ou mais indivíduos residentes.",
          "50 ou mais prédios comerciais.",
          "no máximo 3 habitantes.",
          "mais de 1.000 hectares.",
          "apenas áreas urbanas."
        ],
        answer: 0,
        comment: "Página 37.",
        tip: "Indígena e Quilombola = 15+ indivíduos; demais tipos especiais = 50."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Situação — Aglomerado Rural e Núcleo Urbano",
        stem: "No quadro de classificação por situação (p. 36), o aglomerado rural tem domicílios distantes entre si <= 50 m e separados de cidades e vilas por",
        options: [
          "mais de 1 km.",
          "menos de 100 metros.",
          "menos de 500 metros.",
          "exatamente 50 metros.",
          "zero metro."
        ],
        answer: 0,
        comment: "Página 36.",
        tip: "Aglomerado rural: <= 50 m e > 1 km."
      },
      {
        num: 36,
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
        num: 37,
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
        num: 38,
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
        num: 39,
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
        num: 40,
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
        num: 41,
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
        num: 42,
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
        num: 43,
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
        num: 44,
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
        num: 45,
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
        num: 46,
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
        num: 47,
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
        num: 48,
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
        num: 49,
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
        num: 50,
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
        num: 51,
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
        topic: "Limites — Perímetro Inalterável",
        stem: "O Recenseador pode alterar o perímetro do setor censitário (p. 30)?",
        options: [
          "Não, em hipótese alguma; deve comunicar imediatamente a supervisão.",
          "Sim, sempre que achar necessário.",
          "Sim, aos domingos.",
          "Sim, se o vizinho pedir.",
          "Sim, em áreas rurais."
        ],
        answer: 0,
        comment: "Página 30.",
        tip: "Perímetro inalterável."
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
