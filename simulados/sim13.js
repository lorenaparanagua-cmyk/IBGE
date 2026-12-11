/**
 * AProve — Simulado 13 Completo (21/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S13 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Produtores sem área por categoria">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Produtores sem Área Levantados por Perfil</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">20</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">40</text>
        <rect x="86" y="78" width="52" height="90" rx="4" fill="#1D5FD1"/><text x="112" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">30</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Extrativ.</text>
        <rect x="176" y="108" width="52" height="60" rx="4" fill="#0F2D52"/><text x="202" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">20</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Vazante</text>
        <rect x="266" y="93" width="52" height="75" rx="4" fill="#1D5FD1"/><text x="292" y="87" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">25</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Apicult.</text>
        <rect x="356" y="123" width="52" height="45" rx="4" fill="#10B981"/><text x="382" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">15</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Saíram</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 13,
    title: "Simulado 13",
    date: "21/12/2026",
    focus: "Produtores sem Área, Comodato, Arrendamento e Regra de Três Composta",
    texts: {
      T1: {
        title: "Quem produz sem ter terra própria no papel",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Nem todo trabalhador que planta, colhe ou cria animais no campo é dono de uma fazenda com cerca e escritura. Em muitas regiões do Brasil, famílias inteiras garantem seu sustento utilizando recursos da natureza ou áreas temporárias: coletam frutos e castanhas nas matas, cultivam feijão nas vazantes dos rios quando as águas baixam ou instalam colmeias em terrenos cedidos por terceiros.",
          "Há também aqueles que trabalharam durante boa parte do ano em terras arrendadas, em parceria ou em comodato, mas encerraram o acordo antes do fim do ano. Mesmo sem estarem mais naquela área na data final de referência, sua colheita fez parte da produção real do município.",
          "Deixar esses trabalhadores fora das estatísticas significaria apagar uma parcela importante da produção de alimentos e da economia rural. Por isso, os levantamentos oficiais registram sua atividade e aplicam o questionário adequado, mesmo quando não há um terreno próprio delimitado.",
          "Reconhecer essas formas diversas de produzir mostra que a estatística pública olha para o trabalho concreto das pessoas, e não apenas para o registro em cartório."
        ]
      },
      T2: {
        title: "Quando várias grandezas variam ao mesmo tempo",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "No planejamento de uma operação de campo, muitas variáveis atuam juntas: o número de agentes disponíveis, a quantidade de horas trabalhadas por dia, o total de visitas previstas e o prazo em dias para concluir a tarefa.",
          "Para prever com segurança quanto tempo uma equipe levará para cumprir uma nova meta, é preciso analisar cada relação com cuidado. Aumentar o número de trabalhadores reduz o prazo necessário; por outro lado, aumentar a quantidade de visitas exige mais dias de trabalho.",
          "Comparar cada fator separadamente com a grandeza procurada evita inversões de cálculo e torna o planejamento realista."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o segundo parágrafo do Texto I, os trabalhadores que atuaram em terras arrendadas, em parceria ou em comodato e encerraram o acordo antes do fim do ano",
        options: [
          "devem ter sua atividade registrada, pois sua colheita fez parte da produção real do município.",
          "são excluídos das estatísticas por não estarem na terra na data final de referência.",
          "têm sua produção atribuída exclusivamente ao dono do cartório local.",
          "só respondem à pesquisa se comprarem uma propriedade própria.",
          "não contribuem para a produção de alimentos do país."
        ],
        answer: 0,
        comment: "Os parágrafos 2 e 3 explicam que sua colheita fez parte da produção real e por isso os levantamentos registram sua atividade e aplicam o questionário.",
        tip: "Localize no 2º e 3º parágrafos o tratamento dado a quem produziu no ano e saiu antes do fim do período."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de explicar que os levantamentos oficiais registram a atividade desses trabalhadores mesmo sem terreno próprio delimitado (parágrafo 3), o autor",
        options: [
          "conclui que a estatística pública valoriza o trabalho concreto das pessoas, e não apenas o registro em cartório.",
          "afirma que as vazantes dos rios nunca são cultivadas.",
          "critica a instalação de colmeias em terrenos cedidos.",
          "descreve os documentos exigidos para abrir uma empresa.",
          "nega a existência de contratos de parceria e comodato."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto com essa síntese sobre o foco no trabalho concreto.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, a expressão \"esses trabalhadores\" retoma",
        options: [
          "os extrativistas, cultivadores em vazantes, apicultores em terras cedidas e produtores que atuaram em arrendamento/parceria/comodato descritos nos parágrafos 1 e 2.",
          "apenas os donos de grandes fazendas com escritura.",
          "os funcionários dos cartórios de registro de imóveis.",
          "os moradores de edifícios urbanos.",
          "os técnicos responsáveis pelos relatórios finais."
        ],
        answer: 0,
        comment: "'Esses trabalhadores' retoma os grupos de produtores sem área própria apresentados nos dois primeiros parágrafos.",
        tip: "'Esses' sintetiza os sujeitos descritos imediatamente antes."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, em \"Mesmo sem estarem mais naquela área na data final de referência, sua colheita fez parte da produção real\", a expressão \"Mesmo sem\" introduz ideia de",
        options: [
          "concessão.",
          "finalidade.",
          "consequência.",
          "proporção.",
          "tempo futuro."
        ],
        answer: 0,
        comment: "'Mesmo sem...' indica um obstáculo aparente (não estar mais na terra) que não impede a validade da produção realizada (valor concessivo).",
        tip: "'Mesmo sem' equivale a 'ainda que não estivessem'."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No primeiro parágrafo do Texto I, a palavra \"sustento\" (em \"garantem seu sustento\") aproxima-se do sentido de",
        options: [
          "subsistência.",
          "recreação.",
          "esquecimento.",
          "duplicidade.",
          "ausência."
        ],
        answer: 0,
        comment: "Garantir o 'sustento' equivale a assegurar a manutenção e subsistência da família.",
        tip: "Sustento = subsistência, manutenção alimentar e material."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "A pesquisa deu visibilidade à produção realizada nas vazantes dos rios.",
          "Os coletores foram à pé até a mata nativa.",
          "Não houve recusa atribuída à nenhum produtor sem área.",
          "O questionário foi aplicado à ela no fim da manhã.",
          "A colheita começa à partir de setembro."
        ],
        answer: 0,
        comment: "'Deu visibilidade à produção' reúne preposição 'a' + artigo feminino 'a' ('a produção'). Não há crase antes de 'pé', 'nenhum', pronome 'ela' nem em 'a partir de'.",
        tip: "Teste masculino: 'deu visibilidade ao trabalho' → no feminino, 'à produção'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "Os trabalhadores sem terra própria, garantem parte importante dos alimentos.",
          "Em muitas regiões do Brasil, famílias inteiras cultivam nas vazantes dos rios.",
          "O registro da atividade produtiva, evita distorções nas estatísticas.",
          "As colmeias instaladas em terrenos cedidos, produzem mel comercial.",
          "O questionário aplicado em campo, abrange diferentes formas de posse."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar anteposto ('Em muitas regiões do Brasil'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Nunca separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem produtores que atuam em terras arrendadas ou em comodato.",
          "Fazem muitos anos que aquela família trabalha nas vazantes.",
          "Houveram dúvidas sobre o cadastro de um apicultor sem terra.",
          "Falta informações sobre o período do contrato de parceria.",
          "Devem haver poucos produtores nessa situação no distrito."
        ],
        answer: 0,
        comment: "'Existem produtores' concorda com o sujeito plural 'produtores'. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, ao analisar o prazo em dias de uma operação de campo,",
        options: [
          "aumentar o número de trabalhadores reduz o prazo necessário, enquanto aumentar a quantidade de visitas exige mais dias de trabalho.",
          "aumentar o número de trabalhadores aumenta na mesma proporção o prazo em dias.",
          "aumentar a quantidade de visitas reduz o número de dias necessários.",
          "todas as variáveis aumentam ou diminuem sempre no mesmo sentido.",
          "não é possível relacionar trabalhadores, visitas e dias."
        ],
        answer: 0,
        comment: "O segundo parágrafo descreve exatamente a relação inversa entre trabalhadores e dias e a relação direta entre visitas e dias.",
        tip: "Mais trabalhadores = menos dias (inversa); Mais visitas = mais dias (direta)."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "comparar cada grandeza separadamente com o prazo procurado evita inversões de cálculo e torna o planejamento realista.",
          "a regra de três composta dispensa verificar se as grandezas são diretas ou inversas.",
          "horas trabalhadas por dia não influenciam o prazo de conclusão.",
          "planejar operações de campo depende apenas de estimativas sem cálculo.",
          "aumentar visitas nunca exige mais tempo de equipe."
        ],
        answer: 0,
        comment: "O terceiro parágrafo sintetiza a ideia central do texto.",
        tip: "Busque a alternativa que reflete a conclusão do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, a expressão \"por outro lado\" (em \"por outro lado, aumentar a quantidade de visitas exige mais dias\") marca",
        options: [
          "contraposição entre o efeito de aumentar trabalhadores e o efeito de aumentar visitas.",
          "conclusão final.",
          "causa exclusiva.",
          "tempo passado.",
          "exemplificação."
        ],
        answer: 0,
        comment: "'Por outro lado' contrapõe os dois sentidos de variação (inverso vs. direto).",
        tip: "'Por outro lado' = contraste entre duas relações."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "variáveis — cálculo — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "horário — dêem — saude"
        ],
        answer: 0,
        comment: "'Variáveis' (paroxítona em ditongo), 'cálculo' (proparoxítona) e 'possível' (paroxítona em 'l') estão corretas. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas e paroxítonas terminadas em ditongo crescente são acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A equipe iniciou o planejamento _______ duas horas e conversou _______ das metas da semana.\"",
        options: [
          "há — acerca",
          "a — há cerca",
          "há — à cerca",
          "a — acerca",
          "há cerca — a cerca"
        ],
        answer: 0,
        comment: "'Há duas horas' = tempo passado; 'acerca das metas' = sobre as metas.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A análise cuidadosa conduz ao planejamento realista da coleta.",
          "Os agentes assistiram a palestra sobre contratos rurais.",
          "Eles obedeceram todas as orientações do supervisor.",
          "O técnico preferiu calcular de cabeça do que anotar os passos.",
          "A equipe informou os produtores sobre o questionário."
        ],
        answer: 0,
        comment: "'Conduz ao planejamento' está correto (conduzir a + o). 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No último parágrafo do Texto II, em \"torna o planejamento realista\", o vocábulo \"realista\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Realista' qualifica 'planejamento', funcionando como adjetivo.",
        tip: "Palavra que caracteriza 'planejamento' ('planejamento realista') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Regra de Três Composta",
        stem: "Cinco recenseadores entrevistam 60 produtores em 4 dias, trabalhando 6 horas por dia. Em quantos dias 8 recenseadores entrevistarão 96 produtores, trabalhando 4 horas por dia, mantendo o mesmo ritmo?",
        options: [
          "4 dias.",
          "5 dias.",
          "6 dias.",
          "7 dias.",
          "8 dias."
        ],
        answer: 2,
        comment: "Mais agentes → menos dias (5/8). Mais produtores → mais dias (96/60 = 8/5). Menos horas/dia → mais dias (6/4). x = 4 × (5/8) × (8/5) × (6/4) = 4 × 1 × (6/4) = 6 dias.",
        tip: "Note que (5/8) × (8/5) = 1, sobrando apenas 4 × (6/4) = 6 dias!"
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Regra de Três Composta",
        stem: "Três equipes revisam 90 cadastros em 5 dias, trabalhando 4 horas por dia. Quantos cadastros serão revisados por 4 equipes em 6 dias, trabalhando 5 horas por dia, no mesmo ritmo?",
        options: [
          "140.",
          "160.",
          "180.",
          "200.",
          "220."
        ],
        answer: 2,
        comment: "Mais equipes (4/3), mais dias (6/5) e mais horas/dia (5/4) aumentam os cadastros: x = 90 × (4/3) × (6/5) × (5/4) = 90 × 2 = 180 cadastros.",
        tip: "Simplifique: (4/3) × (6/5) × (5/4) = 6/3 = 2 → 90 × 2 = 180."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Inversa",
        stem: "Para colher uma área de feijão em vazante, 10 trabalhadores levam 12 dias. Se forem contratados 15 trabalhadores com o mesmo rendimento, em quantos dias a colheita será feita?",
        options: [
          "6 dias.",
          "8 dias.",
          "9 dias.",
          "10 dias.",
          "18 dias."
        ],
        answer: 1,
        comment: "Inversa: 15 × x = 10 × 12 → 15x = 120 → x = 8 dias.",
        tip: "10 × 12 = 120; 120 / 15 = 8 dias."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Dos 150 produtores entrevistados em uma região, 24% eram produtores sem área. Quantos produtores possuíam área delimitada?",
        options: [
          "36.",
          "96.",
          "104.",
          "114.",
          "126."
        ],
        answer: 3,
        comment: "24% de 150 = 36 sem área. Com área: 150 - 36 = 114 produtores.",
        tip: "10% de 150 = 15 → 20% = 30 + 4% (6) = 36; 150 - 36 = 114."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "Um apicultor colheu 540 kg de mel. Vendeu 2/9 na primeira semana e, do restante, vendeu 3/7 na segunda semana. Quantos quilogramas ainda restam?",
        options: [
          "180 kg.",
          "210 kg.",
          "240 kg.",
          "270 kg.",
          "300 kg."
        ],
        answer: 2,
        comment: "1ª semana: 2/9 de 540 = 120 kg → restam 420 kg. 2ª semana: 3/7 de 420 = 180 kg → restam 420 - 180 = 240 kg.",
        tip: "540 - 120 = 420 kg restantes; sobram 4/7 de 420 = 240 kg."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O dobro da soma de um número com 6 é igual a 50. Qual é esse número?",
        options: [
          "17.",
          "18.",
          "19.",
          "21.",
          "22."
        ],
        answer: 2,
        comment: "2 × (x + 6) = 50 → x + 6 = 25 → x = 19.",
        tip: "Divida 50 por 2 (25) e subtraia 6 → 19."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma área arrendada mede 75 hectares. Em metros quadrados (1 ha = 10.000 m²), essa área equivale a",
        options: [
          "7.500 m².",
          "75.000 m².",
          "750.000 m².",
          "7.500.000 m².",
          "0,75 m²."
        ],
        answer: 2,
        comment: "75 × 10.000 = 750.000 m².",
        tip: "Acrescente 4 zeros ao valor em hectares: 750.000 m²."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Uma parcela retangular em comodato tem 45 m de comprimento e 22 m de largura. Sua área, em m², é",
        options: [
          "134 m².",
          "880 m².",
          "900 m².",
          "990 m².",
          "1.080 m²."
        ],
        answer: 3,
        comment: "45 × 22 = 90 × 11 = 990 m².",
        tip: "Dobre 45 (90) e divida 22 por 2 (11): 90 × 11 = 990 m²."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um tambor contém 250 litros de mel. Sabendo que 1.000 litros = 1 m³, esse volume em metros cúbicos é",
        options: [
          "0,025 m³.",
          "0,25 m³.",
          "2,5 m³.",
          "25 m³.",
          "250 m³."
        ],
        answer: 1,
        comment: "250 / 1.000 = 0,25 m³.",
        tip: "Divida litros por 1.000 para obter m³."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um arrendatário pagou 4 parcelas de R$ 325,00 pelo uso da terra. Qual foi o valor total pago?",
        options: [
          "R$ 1.200,00.",
          "R$ 1.250,00.",
          "R$ 1.300,00.",
          "R$ 1.350,00.",
          "R$ 1.400,00."
        ],
        answer: 2,
        comment: "4 × 325 = 4 × 300 + 4 × 25 = 1.200 + 100 = R$ 1.300,00.",
        tip: "4 × 25 = 100; 4 × 300 = 1.200 → 1.300."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Operações",
        stem: `Com base no gráfico de produtores sem área levantados por perfil: ${SVG_BAR_S13} o total de produtores sem área levantados é igual a`,
        options: [
          "80.",
          "85.",
          "90.",
          "95.",
          "100."
        ],
        answer: 2,
        comment: "30 + 20 + 25 + 15 = 90 produtores.",
        tip: "(30 + 20) + (25 + 15) = 50 + 40 = 90."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "As quantidades de colmeias de cinco apicultores são: 16, 24, 12, 30 e 18. A média aritmética e a mediana dessas quantidades são, respectivamente,",
        options: [
          "20 e 18.",
          "20 e 24.",
          "19 e 18.",
          "20 e 16.",
          "21 e 18."
        ],
        answer: 0,
        comment: "Soma = 16 + 24 + 12 + 30 + 18 = 100 → Média = 100 / 5 = 20. Ordem crescente: 12, 16, [18], 24, 30 → Mediana = 18.",
        tip: "Ordene: 12, 16, 18, 24, 30 → mediana = 18; média = 100 / 5 = 20."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:250.000, a distância ao longo de um rio entre duas comunidades mede 3,6 cm. Na realidade, essa distância é de",
        options: [
          "0,9 km.",
          "3,6 km.",
          "7,2 km.",
          "9,0 km.",
          "18 km."
        ],
        answer: 3,
        comment: "3,6 × 250.000 = 900.000 cm = 9.000 m = 9,0 km.",
        tip: "Na escala 1:250.000, 1 cm = 2,5 km → 3,6 × 2,5 = 9 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Uma caixa em formato de bloco retangular tem 6 m de comprimento, 3 m de largura e 2 m de altura. A soma das áreas de todas as seis faces dessa caixa é",
        options: [
          "36 m².",
          "54 m².",
          "72 m².",
          "84 m².",
          "108 m²."
        ],
        answer: 2,
        comment: "Área total = 2 × (6×3 + 6×2 + 3×2) = 2 × (18 + 12 + 6) = 2 × 36 = 72 m².",
        tip: "Não confunda área total (72 m²) com volume (6 × 3 × 2 = 36 m³)."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um grupo de 65 produtores, a razão entre arrendatários e comodatários é de 8 para 5. Quantos são os arrendatários?",
        options: [
          "25.",
          "32.",
          "40.",
          "45.",
          "50."
        ],
        answer: 2,
        comment: "Total de partes = 8 + 5 = 13. Cada parte = 65 / 13 = 5. Arrendatários = 8 × 5 = 40.",
        tip: "65 / 13 = 5 por parte → 8 × 5 = 40."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área — Conceito e Exemplos",
        stem: "De acordo com a página 57 da apostila, caracterizam-se como \"produtores sem área\" aqueles que",
        options: [
          "desenvolvem atividade agropecuária, florestal ou aquícola sem possuir área própria ou espaço físico delimitado, utilizando recursos naturais ou áreas temporárias (como vazantes, matas, beira de estradas ou terras de terceiros).",
          "possuem fazendas com mais de 1.000 hectares escriturados.",
          "cultivam apenas flores ornamentais para lazer.",
          "administram hospitais ou prisões.",
          "não realizam nenhuma atividade produtiva."
        ],
        answer: 0,
        comment: "Definição e exemplos exatos da página 57.",
        tip: "Produtor sem área = produz usando recursos naturais ou áreas temporárias sem terra própria delimitada."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área — Saída Antes de 31/12/2026",
        stem: "Segundo as páginas 57 e 58, se um produtor cultivou ou criou animais em 2026 em terras arrendadas, em comodato, em parceria ou ocupadas, mas não estava mais nessas terras na data de referência (31/12/2026), o Recenseador deve",
        options: [
          "aplicar o questionário referente à produção realizada no período de referência, classificando-o como produtor sem área.",
          "deixar de recenseá-lo, pois ele saiu antes de 31/12/2026.",
          "registrar toda a produção em nome do proprietário atual da terra.",
          "classificá-lo como unidade de lazer.",
          "aguardar o próximo censo em 2037."
        ],
        answer: 0,
        comment: "Produziu no período de referência (2026) e saiu antes da data de referência (31/12/2026) = recenseia como produtor sem área (p. 57–58).",
        tip: "Produziu em 2026 e saiu antes de 31/12/2026 = produtor sem área."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Condições de Exploração — Comodato, Arrendamento e Parceria",
        stem: "De acordo com a página 55, o estabelecimento agropecuário pode ser explorado por produtor na condição de",
        options: [
          "proprietário, arrendatário, parceiro, comodatário, ocupante, entre outras formas previstas.",
          "apenas proprietário com escritura definitiva registrada.",
          "exclusivamente arrendatário com contrato bancário.",
          "somente servidor público.",
          "apenas empresa multinacional."
        ],
        answer: 0,
        comment: "Página 55: proprietário, arrendatário, parceiro, comodatário, ocupante etc.",
        tip: "Todas essas condições de uso/posse são investigadas no Censo Agro."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Apicultor e Extrativista sem Área",
        stem: "Um apicultor que instala colmeias em matas de terceiros sem possuir propriedade rural própria e um extrativista que coleta castanha em floresta nativa (p. 57)",
        options: [
          "devem ter suas atividades registradas e responder ao questionário como produtores sem área.",
          "são excluídos do 12º Censo Agropecuário.",
          "são registrados como hotéis-fazenda.",
          "são considerados unidades domiciliares urbanas.",
          "não respondem a nenhum questionário."
        ],
        answer: 0,
        comment: "Página 57.",
        tip: "Apicultor em terras de terceiros e extrativista sem terra própria = produtores sem área."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Data e Período de Referência",
        stem: "No 12º Censo Agropecuário (coleta em 2027), a data de referência é __________ e o período de referência é __________ (p. 51).",
        options: [
          "31/12/2026 — 01/01/2026 a 31/12/2026.",
          "31/12/2027 — 01/01/2027 a 31/12/2027.",
          "01/01/2026 — 01/01/2025 a 31/12/2025.",
          "31/12/2025 — 01/01/2026 a 31/12/2026.",
          "01/07/2026 — 01/07/2026 a 31/12/2026."
        ],
        answer: 0,
        comment: "Data = 31/12/2026; Período = 01/01/2026 a 31/12/2026 (p. 51).",
        tip: "Data: 31/12/2026 | Período: 01/01/2026 a 31/12/2026."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Subsistência vs. Lazer",
        stem: "Conforme as páginas 52 a 54, a produção voltada às necessidades vitais da família é recenseável (subsistência), enquanto a produção exclusiva para lazer, passatempo ou deleite",
        options: [
          "não é recenseável.",
          "é recenseável como lavoura permanente.",
          "é recenseável como indústria.",
          "é obrigatória em todas as casas urbanas.",
          "gera dois questionários."
        ],
        answer: 0,
        comment: "Lazer, passatempo ou deleite = não recenseável (p. 53–54).",
        tip: "Subsistência = sim; lazer/passatempo = não."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel e Indústrias",
        stem: "De acordo com a página 59, se um boitel possui apenas animais de terceiros e não desenvolve nenhuma outra atividade agropecuária,",
        options: [
          "ele não é considerado estabelecimento agropecuário, e os animais são computados nos estabelecimentos de seus respectivos proprietários.",
          "ele é recenseado como dono de todos os animais.",
          "os animais de terceiros são excluídos de todo o censo.",
          "ele é registrado como agrovila.",
          "ele responde como produtor sem área."
        ],
        answer: 0,
        comment: "Página 59.",
        tip: "Boitel sem animais próprios e sem outra atividade agro = não é estabelecimento."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "Quando um único produtor explora duas propriedades rurais vizinhas sob a mesma administração e com os mesmos recursos (p. 60),",
        options: [
          "as duas propriedades constituem um único estabelecimento agropecuário.",
          "constituem obrigatoriamente dois estabelecimentos distintos.",
          "nenhuma das duas é recenseável.",
          "constituem dois municípios.",
          "são tratadas como unidades de lazer."
        ],
        answer: 0,
        comment: "Página 60.",
        tip: "Mais de 1 propriedade sob mesma exploração contínua = 1 estabelecimento."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede vs. Maior Parte das Terras",
        stem: "Um estabelecimento contínuo estende-se por dois setores censitários. Havendo Sede na área do estabelecimento (p. 61), ele será recenseado",
        options: [
          "no setor onde está localizada a Sede.",
          "no setor onde está a menor parte das terras.",
          "em ambos os setores.",
          "em nenhum setor.",
          "na sede da prefeitura."
        ],
        answer: 0,
        comment: "A Sede define o setor de coleta (p. 61).",
        tip: "Com Sede → setor/município da Sede."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — 4 Condições",
        stem: "Para que áreas não contínuas exploradas pelo mesmo produtor sejam consideradas um único estabelecimento (p. 61–63), devem estar no mesmo município, usar os mesmos recursos técnicos, usar os mesmos recursos humanos e",
        options: [
          "estar subordinadas a uma única administração.",
          "ter exatamente a mesma área.",
          "estar separadas por menos de 20 metros.",
          "cultivar apenas milho.",
          "ter escrituras registradas no mesmo dia."
        ],
        answer: 0,
        comment: "As 4 condições simultâneas da página 61.",
        tip: "4 condições: Mesmo Município + Rec. Técnicos + Rec. Humanos + Administração Única."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Em caso de disputa judicial (litígio) sobre um estabelecimento agropecuário (p. 65), o estabelecimento é recenseado considerando como produtor",
        options: [
          "a pessoa que, na data de referência (31/12/2026), era responsável economicamente pela exploração.",
          "o juiz do processo.",
          "o advogado mais antigo.",
          "ninguém.",
          "o prefeito."
        ],
        answer: 0,
        comment: "Página 65.",
        tip: "Litígio = responsável econômico em 31/12/2026."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "Estabelecimentos com pés novos ou perda climática em 2026 (p. 65–66) devem",
        options: [
          "ser recenseados normalmente, anotando-se o motivo da ausência de produção no campo Observações do DMC.",
          "ser excluídos do cadastro.",
          "ser registrados como lazer.",
          "ter colheita inventada.",
          "ser ignorados."
        ],
        answer: 0,
        comment: "Página 66.",
        tip: "Sem produção por pés novos ou clima = recenseia + Observações no DMC."
      },
      {
        num: 43,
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
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Hierarquia no Posto Censitário",
        stem: "No Posto Censitário (p. 14–16), quem apoia o AOR nas atividades administrativas e quem o apoia na informática são, respectivamente, o",
        options: [
          "ACA e o ACI.",
          "ACS e o ACR.",
          "ACR e o ACS.",
          "ACI e o ACA.",
          "Recenseador e o ACS."
        ],
        answer: 0,
        comment: "ACA = Administrativo; ACI = Informática (p. 15).",
        tip: "ACA = Administrativo | ACI = Informática."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — Lista Prévia",
        stem: "Na atualização da lista prévia no DMC (p. 21), o Recenseador deve",
        options: [
          "confirmar os endereços existentes, incluir novos estabelecimentos encontrados e excluir os que não existem mais.",
          "apagar toda a lista antes de sair.",
          "visitar apenas os antigos sem incluir novos.",
          "alterar os limites do setor.",
          "colocar nomes de moradores no logradouro."
        ],
        answer: 0,
        comment: "Confirmar, incluir e excluir (p. 21).",
        tip: "Lista prévia: confirmar + incluir + excluir."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — Ponto Inicial",
        stem: "Caso o Ponto Inicial do Descritivo do Setor não seja de fácil acesso (p. 28), o Recenseador",
        options: [
          "pode adotar outro ponto de mais fácil acesso, comunicando sempre o Supervisor.",
          "deve alterar o perímetro externo do setor.",
          "deve abandonar o setor.",
          "deve coletar o setor vizinho.",
          "não avisa ninguém."
        ],
        answer: 0,
        comment: "Página 28.",
        tip: "Troca de ponto inicial = avise sempre o Supervisor."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Linhas Secas",
        stem: "As retas imaginárias não materializadas no terreno que delimitam setores rurais (p. 29) são chamadas de",
        options: [
          "linhas secas.",
          "massas d'água.",
          "agrovilas.",
          "modificadores.",
          "complementos."
        ],
        answer: 0,
        comment: "Página 29.",
        tip: "Linha seca = reta imaginária no terreno."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Setores a Excluir vs. Não Setorizados",
        stem: "Enquanto em \"Setores a serem excluídos\" você NÃO deve coletar, em \"Estruturas territoriais não setorizadas\" (p. 30–31) você",
        options: [
          "deve coletar normalmente dentro do seu setor, com atenção ao acesso e à abordagem.",
          "também não deve coletar.",
          "deve transferir para outro estado.",
          "deve excluir do DMC.",
          "deve coletar apenas por telefone."
        ],
        answer: 0,
        comment: "Páginas 30 e 31.",
        tip: "Excluído = não coleta | Não setorizado = coleta normalmente."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa",
        stem: "Segundo a apostila (p. 32–33), o Brasil tem 27 UFs, 5.569 municípios, 10.744 distritos e cerca de",
        options: [
          "645 subdistritos.",
          "566 subdistritos.",
          "100 subdistritos.",
          "2.000 subdistritos.",
          "5.569 subdistritos."
        ],
        answer: 0,
        comment: "Página 33.",
        tip: "27 UFs | 5.569 Municípios | 10.744 Distritos | ~645 Subdistritos."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo",
        stem: "O geocódigo do setor censitário (p. 34) garante",
        options: [
          "identificação única para cada setor no território nacional.",
          "a escritura pública da terra.",
          "o pagamento de impostos.",
          "a abertura de conta bancária.",
          "o preço mínimo da safra."
        ],
        answer: 0,
        comment: "Página 34.",
        tip: "Geocódigo = identificação única do setor no Brasil."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Situação — Aglomerado Rural",
        stem: "O aglomerado rural (p. 36) possui domicílios distantes entre si não mais que 50 metros e separados das cidades e vilas por",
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
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Agrovila",
        stem: "Agrovila (p. 38) é um setor censitário com mais de 50 domicílios associados a",
        options: [
          "Projetos de Assentamento.",
          "Unidades Prisionais.",
          "Bases Militares.",
          "Hospitais.",
          "Portos."
        ],
        answer: 0,
        comment: "Página 38.",
        tip: "Agrovila = > 50 domicílios + Projeto de Assentamento."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs — Autodeclaração",
        stem: "O pertencimento a Povos e Comunidades Tradicionais (p. 40) é definido por",
        options: [
          "autodeclaração do informante, sem julgamentos e admitindo multiplicidade de identidades.",
          "decisão do recenseador pela aparência.",
          "certidão de cartório.",
          "votação dos vizinhos.",
          "autorização da prefeitura."
        ],
        answer: 0,
        comment: "Página 40.",
        tip: "PCTs = autodeclaração + multiplicidade aceita."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "AIOs no DMC",
        stem: "Quando um setor está inserido em uma Área de Interesse Operacional (AIO) (p. 41),",
        options: [
          "o DMC exibe automaticamente perguntas específicas durante a coleta.",
          "o setor é cancelado.",
          "o recenseador não usa o DMC.",
          "o sigilo é dispensado.",
          "não há coleta."
        ],
        answer: 0,
        comment: "Página 41.",
        tip: "AIO = perguntas específicas automáticas no DMC."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE e Sigilo",
        stem: "Ao registrar um ponto de referência rural (p. 47), é proibido",
        options: [
          "incluir nome ou apelido de moradores ou proprietários (sigilo estatístico).",
          "citar pontes, escolas públicas ou entroncamentos.",
          "preencher o campo quando não houver número.",
          "descrever a posição no logradouro.",
          "usar marcos físicos permanentes."
        ],
        answer: 0,
        comment: "Página 47.",
        tip: "Nunca coloque nome de pessoa no endereço."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas",
        stem: "Em áreas rurais, as coordenadas geográficas (p. 49–50) devem ser capturadas",
        options: [
          "manualmente, preferencialmente na entrada da sede do estabelecimento.",
          "em movimento na rodovia.",
          "na capital do estado.",
          "sem conferir no mapa.",
          "apenas em áreas urbanas."
        ],
        answer: 0,
        comment: "Página 50.",
        tip: "Rural = captura manual na entrada da sede."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Rede Nacional do IBGE",
        stem: "A rede nacional permanente do IBGE (p. 5) conta com 27 Superintendências Estaduais e",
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
        num: 58,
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
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Pesque-Pague",
        stem: "Um pesque-pague que apenas compra peixes já criados, sem realizar criação nem engorda no local (p. 56),",
        options: [
          "não é considerado estabelecimento agropecuário.",
          "é considerado estabelecimento agropecuário.",
          "é registrado como lavoura permanente.",
          "é classificado como agrovila.",
          "entra como produtor sem área."
        ],
        answer: 0,
        comment: "Página 56.",
        tip: "Pesque-pague sem criação/engorda = não é estabelecimento."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimentos de Indústrias",
        stem: "Em um estabelecimento pertencente a uma indústria (p. 59), o Censo Agropecuário investiga",
        options: [
          "somente a parte diretamente ligada à atividade agropecuária, florestal e aquícola.",
          "apenas a linha de produção fabril.",
          "somente os impostos industriais.",
          "nada, pois indústrias são excluídas.",
          "apenas os salários da fábrica."
        ],
        answer: 0,
        comment: "Página 59.",
        tip: "Indústria: Censo Agro investiga só a parte agro/florestal/aquícola."
      }
    ]
  });
})();
