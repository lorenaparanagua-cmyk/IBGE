/**
 * AProve — Simulado 04 Completo (12/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S4 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Hectares cultivados por cultura no setor">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Área Cultivada por Cultura (em hectares)</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">50</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">100</text>
        <rect x="86" y="60" width="52" height="108" rx="4" fill="#1D5FD1"/><text x="112" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">90</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Milho</text>
        <rect x="176" y="84" width="52" height="84" rx="4" fill="#0F2D52"/><text x="202" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">70</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Feijão</text>
        <rect x="266" y="120" width="52" height="48" rx="4" fill="#1D5FD1"/><text x="292" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">40</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Mandioca</text>
        <rect x="356" y="108" width="52" height="60" rx="4" fill="#1D5FD1"/><text x="382" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">50</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Café</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 4,
    title: "Simulado 04",
    date: "12/12/2026",
    focus: "Descritivo do Setor (5 Partes), Limites/Linhas Secas e Frações Sucessivas",
    texts: {
      T1: {
        title: "Onde termina uma divisa e começa a próxima história",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Na zona rural, as divisas costumam aparecer desenhadas na paisagem por meio de marcas concretas ou combinadas: um córrego que atravessa o vale, uma linha de árvores antigas, uma estrada de chão batido ou uma cerca que acompanha a encosta. Saber onde cada trecho começa e termina evita confusões e mantém o trabalho dentro do território certo.",
          "Por isso, ler com calma as orientações de limite antes de sair a campo é uma etapa tão importante quanto preparar a mochila ou conferir a bateria do aparelho. Quem apressa essa leitura pode avançar sobre áreas vizinhas ou deixar de percorrer um ramal secundário.",
          "Em campo, porém, a paisagem nem sempre se apresenta idêntica ao que foi descrito. Uma porteira pode ter mudado de lugar, um caminho estreito pode estar tomado pelo mato ou uma ponte pode ter sido levada pela enxurrada. Nesses momentos, observar com critério e avisar a supervisão é a conduta mais segura.",
          "Cada limite respeitado reflete o cuidado com o método. A clareza geográfica não serve apenas para orientar quem caminha: ela assegura que cada área seja coberta uma única vez, sem sobreposições nem esquecimentos."
        ]
      },
      T2: {
        title: "A leitura cuidadosa antes de tomar qualquer decisão",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Muita gente tem pressa de responder antes mesmo de terminar de ler o que está sendo pedido. Na rotina de estudos ou de trabalho técnico, essa pressa costuma cobrar seu preço: troca-se uma exceção por uma regra, confunde-se um prazo com outro ou deixa-se escapar um detalhe decisivo.",
          "Ler com calma significa dar atenção ao sentido completo da frase, observar as palavras que restringem ou ampliam uma ideia e comparar as opções sem se deixar levar pela primeira impressão.",
          "Quando se cria o hábito de ler sem atropelos, o cansaço diminui e a segurança aumenta. O tempo investido na leitura atenta evita correções demoradas depois e torna cada passo mais firme."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o primeiro parágrafo do Texto I, conhecer onde cada trecho de divisa começa e termina ajuda a",
        options: [
          "evitar confusões e manter o trabalho dentro do território certo.",
          "dispensar a leitura das orientações de limite antes de sair a campo.",
          "eliminar qualquer mudança causada por chuvas ou porteiras deslocadas.",
          "substituir a comunicação com a supervisão quando há dúvidas.",
          "transformar estradas rurais em áreas urbanas de alta densidade."
        ],
        answer: 0,
        comment: "O primeiro parágrafo afirma diretamente que saber onde cada trecho começa e termina evita confusões e mantém o trabalho dentro do território certo.",
        tip: "A resposta correta costuma espelhar a relação exata apontada no trecho indicado do texto."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de apontar que mudanças no terreno (como porteira deslocada ou ponte levada por enxurrada) exigem observação e aviso à supervisão (parágrafo 3), o texto",
        options: [
          "lista os tipos de lavoura temporária e permanente.",
          "mostra que respeitar cada limite assegura cobertura única, sem sobreposições nem esquecimentos.",
          "explica como calcular a área de um trapézio em metros quadrados.",
          "afirma que a leitura apressada garante maior velocidade na coleta.",
          "conclui que os ramais secundários não devem ser percorridos."
        ],
        answer: 1,
        comment: "O quarto e último parágrafo destaca que a clareza geográfica e o respeito aos limites asseguram cobertura única, sem sobreposições nem esquecimentos.",
        tip: "Siga a sequência de parágrafos: o 3º trata de mudanças no terreno; o 4º conclui sobre cobertura única."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, em \"Quem apressa essa leitura pode avançar sobre áreas vizinhas\", a expressão \"essa leitura\" refere-se",
        options: [
          "à leitura das orientações de limite antes de sair a campo.",
          "à observação de uma ponte levada pela enxurrada.",
          "ao registro de dados no final da jornada.",
          "à conversa com moradores sobre o preço da terra.",
          "à definição do nome de um bairro urbano."
        ],
        answer: 0,
        comment: "'Essa leitura' retoma 'ler com calma as orientações de limite antes de sair a campo', mencionada na frase anterior.",
        tip: "'Essa/esse' normalmente retoma uma ideia já apresentada imediatamente antes na fala ou texto."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"Em campo, porém, a paisagem nem sempre se apresenta idêntica\", o conectivo \"porém\" indica",
        options: [
          "adição.",
          "oposição / contraste.",
          "explicação.",
          "conclusão.",
          "condição."
        ],
        answer: 1,
        comment: "'Porém' é conjunção coordenativa adversativa, marcando contraste entre o planejamento prévio e o que pode ser encontrado no terreno.",
        tip: "'Porém' tem o mesmo valor adversativo de 'mas', 'contudo' e 'todavia'."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No último parágrafo do Texto I, a palavra \"sobreposições\" (em \"sem sobreposições nem esquecimentos\") aproxima-se do sentido de",
        options: [
          "coberturas repetidas sobre a mesma área.",
          "ausências completas de registro.",
          "distâncias medidas em quilômetros.",
          "autorizações judiciais de posse.",
          "mudanças de estação do ano."
        ],
        answer: 0,
        comment: "No contexto de cobertura territorial, 'sobreposições' refere-se à incidência/cobertura repetida sobre uma mesma parte, em contraste com 'esquecimentos'.",
        tip: "Observe o par oposto na frase: 'sem sobreposições nem esquecimentos' (não repetir nem deixar de fora)."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "O agente dirigiu-se à porteira principal da fazenda.",
          "Eles caminharam à passo firme até o fim do ramal.",
          "A dúvida não chegou à nenhuma conclusão definitiva.",
          "O recado foi entregue à ela no posto censitário.",
          "A visita começou à partir das sete horas."
        ],
        answer: 0,
        comment: "'Dirigiu-se à porteira' reúne preposição 'a' + artigo 'a' ('a porteira'). Não ocorre crase antes de 'passo', 'nenhuma', pronome 'ela' nem na expressão 'a partir de'.",
        tip: "Se 'dirigiu-se ao portão' funciona no masculino, 'dirigiu-se à porteira' leva crase no feminino."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "A cerca antiga, delimitava a lateral da propriedade.",
          "Após a chuva forte, o córrego subiu de nível.",
          "Os responsáveis pela área, acompanharam a conferência.",
          "O ramal de terra, exige cuidado redobrado no inverno.",
          "As orientações do descritivo, guiam o percurso."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola corretamente o adjunto adverbial de tempo deslocado ('Após a chuva forte'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não coloque vírgula única entre sujeito ('A cerca antiga', 'Os responsáveis pela área') e seu verbo."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem dúvidas sobre o ponto exato da divisa.",
          "Fazem cinco anos que aquele córrego transbordou.",
          "Houveram muitas alterações no caminho após a chuva.",
          "Falta informações claras sobre o acesso ao ramal.",
          "Devem haver poucas porteiras fechadas nesse trecho."
        ],
        answer: 0,
        comment: "'Existem dúvidas' concorda com o sujeito plural 'dúvidas'. 'Fazer' (tempo) e 'haver' (= existir, inclusive em locução 'devem haver' → 'deve haver') são impessoais e ficam no singular; em D, 'faltam informações claras'.",
        tip: "Na locução com verbo principal 'haver' (= existir), o auxiliar também fica no singular: 'deve haver'."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "Segundo o Texto II, a pressa ao ler pode provocar problemas porque",
        options: [
          "leva a confundir exceção com regra, misturar prazos ou deixar escapar detalhes decisivos.",
          "impede qualquer pessoa de estudar em dias úteis.",
          "torna a leitura atenta desnecessária em tarefas técnicas.",
          "elimina a necessidade de comparar as alternativas.",
          "aumenta automaticamente a segurança de quem responde."
        ],
        answer: 0,
        comment: "O primeiro parágrafo aponta que a pressa faz trocar exceção por regra, confundir prazos ou deixar escapar detalhes decisivos.",
        tip: "A banca costuma reunir em uma alternativa os exatos prejuízos listados no parágrafo inicial."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Tipologia e Ideia Central",
        textId: "T2",
        stem: "A ideia central defendida no Texto II é que",
        options: [
          "a leitura cuidadosa e sem atropelos reduz o cansaço, aumenta a segurança e evita correções demoradas.",
          "responder sem ler o enunciado inteiro economiza tempo em provas técnicas.",
          "a primeira impressão é sempre mais confiável do que a análise comparativa.",
          "detalhes e prazos têm pouca importância em atividades técnicas.",
          "corrigir erros depois é mais simples do que ler com atenção no início."
        ],
        answer: 0,
        comment: "O terceiro parágrafo sintetiza que ler sem atropelos diminui o cansaço, aumenta a segurança e evita correções demoradas.",
        tip: "Procure na alternativa a síntese que resume o benefício da leitura atenta apontado no texto."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No terceiro parágrafo do Texto II, em \"Quando se cria o hábito de ler sem atropelos, o cansaço diminui\", a palavra \"Quando\" introduz ideia de",
        options: [
          "tempo / condição temporal.",
          "contraste.",
          "finalidade.",
          "conclusão.",
          "proporção."
        ],
        answer: 0,
        comment: "'Quando' introduz oração subordinada adverbial temporal, indicando a circunstância de tempo em que o cansaço diminui.",
        tip: "'Quando' é conjunção temporal por excelência."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "técnico — prática — possível",
          "público — vôo — dúvida",
          "média — idéia — crítica",
          "número — crêem — órgão",
          "segurança — dêem — saude"
        ],
        answer: 0,
        comment: "'Técnico' e 'prática' são proparoxítonas; 'possível' é paroxítona terminada em 'l'. Nas demais, há palavras com acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou sem acento ('saúde').",
        tip: "Verifique sempre se há ditongo aberto 'ei/oi' ('idéia') ou hiato 'oo/ee' ('vôo', 'crêem', 'dêem') com acento indevido."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A revisão começou _______ uma hora e o texto trata _______ importância da leitura atenta.\"",
        options: [
          "há — acerca da",
          "a — há cerca da",
          "há — à cerca da",
          "a — acerca da",
          "há cerca — a cerca da"
        ],
        answer: 0,
        comment: "'Há uma hora' indica tempo passado (faz uma hora); 'acerca da importância' equivale a 'sobre a importância'.",
        tip: "'Há' (passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A leitura atenta ajuda na compreensão do enunciado.",
          "Os candidatos assistiram a aula de revisão com atenção.",
          "Eles obedeceram todas as regras da prova sem dificuldade.",
          "O estudante preferiu revisar o conteúdo do que dormir tarde.",
          "A equipe informou os agentes sobre o horário da reunião."
        ],
        answer: 0,
        comment: "'Ajuda na compreensão' está correto. 'Assistir' (= comparecer a uma aula) e 'obedecer' exigem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Fique atento à regência de 'assistir' (aula/reunião = assistir A) e 'preferir' (preferir X A Y)."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"ler com calma significa dar atenção ao sentido completo da frase\", o adjetivo \"completo\" concorda em gênero e número com",
        options: [
          "\"sentido\".",
          "\"frase\".",
          "\"atenção\".",
          "\"leitura\".",
          "\"calma\"."
        ],
        answer: 0,
        comment: "'Completo' está no masculino singular para concordar com 'sentido' ('o sentido completo').",
        tip: "O adjetivo concorda em gênero e número com o substantivo a que se refere ('sentido completo')."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "Um produtor colheu 600 kg de grãos. Vendeu 1/4 dessa colheita na feira e, do que restou, separou 2/5 para consumo próprio. Quantos quilogramas sobraram após essas duas destinações?",
        options: [
          "180 kg.",
          "240 kg.",
          "270 kg.",
          "300 kg.",
          "360 kg."
        ],
        answer: 2,
        comment: "Venda: 1/4 de 600 = 150 kg. Restaram 600 - 150 = 450 kg. Consumo: 2/5 de 450 = 180 kg. Sobraram: 450 - 180 = 270 kg.",
        tip: "Após tirar 1/4 (150 kg), sobram 450 kg; 2/5 de 450 = 180 kg; 450 - 180 = 270 kg."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "Em um reservatório com 900 litros de água, utilizou-se 1/3 no primeiro dia e, no segundo dia, gastou-se 1/4 do volume que havia sobrado. Quantos litros restaram no reservatório?",
        options: [
          "300 litros.",
          "375 litros.",
          "450 litros.",
          "525 litros.",
          "600 litros."
        ],
        answer: 2,
        comment: "1º dia: 1/3 de 900 = 300 L → sobram 600 L. 2º dia: 1/4 de 600 = 150 L → restam 600 - 150 = 450 L.",
        tip: "Aplique a segunda fração sobre os 600 L restantes, não sobre os 900 L iniciais."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Composta",
        stem: "Oito recenseadores concluem a cobertura de 96 estabelecimentos em 6 dias, trabalhando 5 horas por dia. Em quantos dias 12 recenseadores cobrirão 144 estabelecimentos, trabalhando 6 horas por dia, no mesmo ritmo?",
        options: [
          "4 dias.",
          "5 dias.",
          "6 dias.",
          "8 dias.",
          "10 dias."
        ],
        answer: 1,
        comment: "Mais recenseadores → menos dias (8/12). Mais estabelecimentos → mais dias (144/96 = 1,5). Mais horas/dia → menos dias (5/6). x = 6 × (8/12) × (144/96) × (5/6) = 6 × (2/3) × (3/2) × (5/6) = 6 × 1 × (5/6) = 5 dias.",
        tip: "Simplifique frações antes de multiplicar: (8/12) × (144/96) = (2/3) × (3/2) = 1."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem Sucessiva",
        stem: "O preço de um saco de adubo de R$ 200,00 aumentou 15% em um mês e, no mês seguinte, sofreu redução de 15% sobre o novo valor. O preço final desse saco de adubo é",
        options: [
          "R$ 200,00.",
          "R$ 198,00.",
          "R$ 195,50.",
          "R$ 192,50.",
          "R$ 185,00."
        ],
        answer: 2,
        comment: "Aumento de 15%: 200 × 1,15 = R$ 230,00. Redução de 15% sobre 230: 230 × 0,85 = R$ 195,50 (1,15 × 0,85 = 0,9775).",
        tip: "Um aumento percentual seguido de igual desconto percentual NÃO volta ao valor original: sempre fica menor!"
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "A quarta parte de um número somada a 9 é igual a 24. Qual é esse número?",
        options: [
          "48.",
          "54.",
          "60.",
          "64.",
          "72."
        ],
        answer: 2,
        comment: "x/4 + 9 = 24 → x/4 = 15 → x = 15 × 4 = 60.",
        tip: "Isole x/4 (24 - 9 = 15) e multiplique por 4."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Conversão de Hectares e m²",
        stem: "Sabendo que 1 hectare equivale a 10.000 m², uma área de 4,5 hectares possui, em metros quadrados, extensão igual a",
        options: [
          "4.500 m².",
          "9.000 m².",
          "45.000 m².",
          "90.000 m².",
          "450.000 m²."
        ],
        answer: 2,
        comment: "4,5 × 10.000 = 45.000 m².",
        tip: "1 ha = 10.000 m² (4 zeros). Multiplique 4,5 por 10.000."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Proporcionalidade Direta",
        stem: "Para preencher 18 formulários, um agente leva 45 minutos. Mantendo o mesmo ritmo, quanto tempo levará para preencher 24 formulários?",
        options: [
          "50 minutos.",
          "55 minutos.",
          "60 minutos.",
          "65 minutos.",
          "70 minutos."
        ],
        answer: 2,
        comment: "18 formulários → 45 min. Dividindo por 3: 6 formulários → 15 min. Para 24 formulários (4 × 6): 4 × 15 = 60 minutos (1 hora).",
        tip: "Reduza para uma base comum (6 formulários = 15 min) e multiplique por 4."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Área de Triângulo",
        stem: "Um lote triangular tem base medindo 24 m e altura relativa a essa base medindo 15 m. A área desse lote, em metros quadrados, é",
        options: [
          "90 m².",
          "180 m².",
          "240 m².",
          "360 m².",
          "480 m²."
        ],
        answer: 1,
        comment: "Área do triângulo = (base × altura) / 2 = (24 × 15) / 2 = 12 × 15 = 180 m².",
        tip: "Não esqueça de dividir por 2 na área do triângulo!"
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Uma cisterna tem formato de paralelepípedo reto-retângulo com dimensões internas de 3 m × 2 m × 1,5 m. Qual é a capacidade máxima dessa cisterna em litros (1 m³ = 1.000 L)?",
        options: [
          "6.500 litros.",
          "7.500 litros.",
          "8.000 litros.",
          "9.000 litros.",
          "12.000 litros."
        ],
        answer: 3,
        comment: "Volume = 3 × 2 × 1,5 = 9 m³. Em litros: 9 × 1.000 = 9.000 litros.",
        tip: "3 × 2 = 6; 6 × 1,5 = 9 m³ = 9.000 L."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um agente comprou 5 agendas a R$ 16,40 cada e 3 canetas a R$ 4,50 cada. Qual foi o valor total gasto nessa compra?",
        options: [
          "R$ 91,50.",
          "R$ 93,50.",
          "R$ 95,50.",
          "R$ 97,50.",
          "R$ 99,50."
        ],
        answer: 2,
        comment: "Agendas: 5 × 16,40 = R$ 82,00. Canetas: 3 × 4,50 = R$ 13,50. Total: 82,00 + 13,50 = R$ 95,50.",
        tip: "Some separadamente os valores inteiros e os centavos para evitar erro de vírgula."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Operações",
        stem: `Com base no gráfico de área cultivada por cultura no setor: ${SVG_BAR_S4} a soma das áreas cultivadas com milho e mandioca é igual a`,
        options: [
          "110 hectares.",
          "120 hectares.",
          "130 hectares.",
          "140 hectares.",
          "150 hectares."
        ],
        answer: 2,
        comment: "Milho = 90 ha; Mandioca = 40 ha. Soma: 90 + 40 = 130 hectares.",
        tip: "Confira cada barra pelo rótulo embaixo (Milho = 90; Mandioca = 40) antes de somar."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "Em uma semana, os valores diários de combustível gastos por um veículo em rota foram: R$ 40, R$ 60, R$ 50, R$ 80 e R$ 50. A média aritmética e a mediana desses cinco valores são, respectivamente,",
        options: [
          "R$ 56 e R$ 50.",
          "R$ 56 e R$ 60.",
          "R$ 58 e R$ 50.",
          "R$ 54 e R$ 55.",
          "R$ 60 e R$ 50."
        ],
        answer: 0,
        comment: "Soma = 40 + 60 + 50 + 80 + 50 = 280 → Média = 280 / 5 = R$ 56. Ordem crescente: 40, 50, [50], 60, 80 → Mediana = R$ 50.",
        tip: "Mediana exige ordenar do menor para o maior: o 3º valor de 5 termos é R$ 50."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:50.000, uma cerca reta mede 12 cm no desenho. Na realidade, essa cerca tem comprimento de",
        options: [
          "3 km.",
          "6 km.",
          "12 km.",
          "24 km.",
          "60 km."
        ],
        answer: 1,
        comment: "12 × 50.000 = 600.000 cm = 6.000 m = 6 km.",
        tip: "Na escala 1:50.000, cada 2 cm no mapa equivalem a 1 km; logo, 12 cm equivalem a 6 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um cubo tem aresta de 4 cm. A razão entre o volume desse cubo (em cm³) e a área de uma de suas faces (em cm²) é igual a",
        options: [
          "2.",
          "4.",
          "8.",
          "16.",
          "64."
        ],
        answer: 1,
        comment: "Volume = 4³ = 64 cm³; Área de uma face = 4² = 16 cm². Razão: 64 / 16 = 4.",
        tip: "A razão entre o volume (a³) e a área de uma face (a²) de um cubo de aresta 'a' é sempre igual à própria aresta 'a' (4)."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um setor com 75 estabelecimentos, a razão entre os que possuem energia elétrica e os que não possuem é de 3 para 2. Quantos estabelecimentos NÃO possuem energia elétrica?",
        options: [
          "15.",
          "25.",
          "30.",
          "45.",
          "50."
        ],
        answer: 2,
        comment: "Total de partes = 3 + 2 = 5. Cada parte = 75 / 5 = 15. Não possuem energia = 2 partes = 2 × 15 = 30 estabelecimentos.",
        tip: "Leia com atenção: pede os que NÃO possuem energia (2 partes), e não os que possuem (3 partes = 45)."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — Estrutura em 5 Partes",
        stem: "De acordo com a apostila (p. 28), o Descritivo do Setor Censitário é dividido em cinco partes principais. Quais são essas cinco partes?",
        options: [
          "Ponto Inicial e Ponto Final; Limites; Setores a serem excluídos; Estruturas territoriais não setorizadas; e Acessibilidade e Observações.",
          "Cabeçalho; Geocódigo; Latitude; Longitude; e Assinatura do Produtor.",
          "Introdução; Histórico; Legislação; Orçamento; e Conclusão.",
          "Mapa; Escala; Legenda; Coordenadas; e Sigilo.",
          "Município; Distrito; Subdistrito; Agrovila; e Massa d'Água."
        ],
        answer: 0,
        comment: "A página 28 apresenta exatamente essas cinco partes do Descritivo do Setor Censitário.",
        tip: "Memorize as 5 partes: Ponto Inicial/Final, Limites, Setores a excluir, Não setorizadas e Acessibilidade/Observações."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — Ponto Final",
        stem: "Ainda sobre a primeira parte do Descritivo do Setor (p. 28), o \"Ponto Final\" indica",
        options: [
          "o ponto de referência onde o trabalho no setor deve ser encerrado (podendo coincidir ou não com o Ponto Inicial).",
          "obrigatoriamente a capital do estado.",
          "o local onde o recenseador deve alterar o perímetro do setor.",
          "apenas a saída de rodovias federais.",
          "o fim do período de referência do censo (31/12/2026)."
        ],
        answer: 0,
        comment: "O Ponto Final indica onde o trabalho no setor deve ser encerrado, podendo coincidir ou não com o Ponto Inicial (p. 28).",
        tip: "Ponto Inicial = onde começa o percurso do setor; Ponto Final = onde encerra (pode ou não coincidir)."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Corpos Hídricos",
        stem: "Ao utilizar corpos hídricos como limite de um setor censitário (p. 29), a apostila menciona exemplos como",
        options: [
          "rios, córregos, igarapés, arroios, canais, lagos, lagoas, açudes, barragens, represas e linhas de costa/mar.",
          "apenas viadutos, passarelas e linhas de transmissão.",
          "somente divisas de loteamentos urbanos asfaltados.",
          "exclusivamente cercas de arame farpado entre pastagens.",
          "apenas trilhas abertas por animais."
        ],
        answer: 0,
        comment: "A página 29 relaciona esses elementos hídricos e costeiros como delimitadores frequentes.",
        tip: "Água como limite vai de rios e córregos a igarapés, arroios, lagoas, açudes, barragens e linha de costa."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Vias e Caminhos",
        stem: "Na descrição de limites setoriais (p. 29), além de rodovias, estradas e ferrovias, aparecem como delimitadores",
        options: [
          "caminhos, ramais, travessias, acessos, trilhas, picadas e ruas/avenidas/becos.",
          "apenas coordenadas astronômicas de satélites meteorológicos.",
          "somente fronteiras internacionais entre países.",
          "exclusivamente áreas alagadas sem nenhuma via.",
          "apenas prédios públicos municipais."
        ],
        answer: 0,
        comment: "A página 29 lista caminhos, ramais, travessias, acessos, trilhas, picadas, bem como ruas, avenidas e becos.",
        tip: "Vias e acessos: rodovias, estradas, ferrovias, ramais, caminhos, trilhas, picadas, ruas/avenidas."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Linhas Secas e Alteração de Limites",
        stem: "Sobre linhas secas e alterações nos limites de um setor censitário (p. 29–30), assinale a alternativa correta.",
        options: [
          "Linhas secas são retas imaginárias não materializadas no terreno, e o recenseador jamais pode alterar os limites do setor, devendo comunicar imediatamente a supervisão em caso de dúvida ou divergência.",
          "Linhas secas são muros de concreto construídos pelo IBGE ao redor de cada setor.",
          "Se houver dúvida sobre o limite, o recenseador deve alterar o perímetro livremente no DMC sem avisar ninguém.",
          "Linhas secas existem apenas em áreas urbanas de alta densidade.",
          "Alterar o limite do setor é atribuição rotineira do recenseador em campo."
        ],
        answer: 0,
        comment: "As páginas 29 e 30 definem linhas secas e determinam que o recenseador não pode alterar os limites do setor, comunicando imediatamente a supervisão diante de dúvida ou divergência.",
        tip: "Regra de ouro: limites do setor são intocáveis pelo recenseador; qualquer dúvida vai para a supervisão."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo — Setores a Serem Excluídos",
        stem: "Se dentro do contorno geral do seu setor censitário há um setor vizinho já designado a outro recenseador, no Descritivo do Setor isso aparece em",
        options: [
          "Setores a serem excluídos, indicando áreas em que você não deve coletar.",
          "Ponto Inicial e Ponto Final.",
          "Estruturas territoriais não setorizadas.",
          "Geocódigo do Município.",
          "Quadro de Produção de Subsistência."
        ],
        answer: 0,
        comment: "A página 30 explica que 'Setores a serem excluídos' indica outros setores dentro do perímetro onde não se deve coletar, pois cabem a outro recenseador.",
        tip: "Setor a ser excluído = fora da sua coleta (pertence a outro recenseador)."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo — Estruturas Não Setorizadas",
        stem: "Ao encontrar no Descritivo do Setor uma referência a aglomerado rural ou localidade indígena não setorizada (p. 31), o Recenseador deve saber que",
        options: [
          "deve realizar a coleta normalmente nesse local dentro do seu setor, tendo atenção especial ao acesso e à abordagem.",
          "deve pular o local por não possuir setor censitário próprio.",
          "deve transferi-lo automaticamente para outro município.",
          "não precisa aplicar questionário aos estabelecimentos agropecuários ali existentes.",
          "deve encerrar o censo no município."
        ],
        answer: 0,
        comment: "A página 31 orienta que estruturas territoriais não setorizadas devem ser recenseadas normalmente no setor, com atenção especial ao acesso e à abordagem.",
        tip: "Não setorizado ≠ excluído! Coleta-se normalmente no seu setor."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo — Acessibilidade e Observações",
        stem: "Na quinta parte do Descritivo do Setor — \"Acessibilidade e Observações\" (p. 31) —, constam informações como",
        options: [
          "restrições de acesso (por exemplo, acesso fluvial, que exige planejamento logístico prévio com a supervisão) e orientações adicionais para a coleta.",
          "apenas o número de habitantes de cada residência.",
          "a relação de todos os cargos permanentes da Sede.",
          "o valor do salário mínimo vigente.",
          "a lista de municípios que não participam do censo."
        ],
        answer: 0,
        comment: "A página 31 destaca que esse item traz restrições de acesso (como acesso fluvial, com planejamento prévio com a supervisão) e observações operacionais relevantes.",
        tip: "Acesso fluvial ou restrito = planejamento logístico prévio com a supervisão."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — MME, Mapa do Setor e DMC",
        stem: "Sobre os instrumentos de trabalho do Recenseador (p. 20–21), assinale a alternativa correta.",
        options: [
          "O Mapa Municipal Estatístico (MME) fica fixado no posto para localizar o setor e planejar o acesso; o Mapa do Setor e o Descritivo auxiliam na orientação dentro do setor; e o DMC contém a lista prévia de endereços e o questionário eletrônico.",
          "O DMC é um mapa de papel fixado na parede da agência municipal.",
          "O Mapa Municipal Estatístico mostra apenas as casas de um único quarteirão.",
          "A lista prévia não pode ser atualizada em campo.",
          "O questionário eletrônico é aplicado apenas por carta."
        ],
        answer: 0,
        comment: "As páginas 20 e 21 apresentam essa função articulada de MME, Mapa do Setor, Descritivo e DMC.",
        tip: "MME = município/acesso (no posto) | Mapa + Descritivo = setor | DMC = lista prévia + questionário."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Navegação — Mapas e Escala",
        stem: "Durante a navegação em campo (p. 23–25), a escala de um mapa indica",
        options: [
          "a relação entre as distâncias representadas no mapa e as distâncias reais no terreno.",
          "a quantidade de habitantes de cada agrovila.",
          "o nome do recenseador responsável pelo setor.",
          "a data de referência do censo (31/12/2026).",
          "o total de cabeças de gado do município."
        ],
        answer: 0,
        comment: "A escala expressa a proporção entre a medida no mapa e a medida real correspondente no terreno (p. 24–25).",
        tip: "Escala = proporção entre mapa e realidade."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa — Totais Oficiais",
        stem: "De acordo com a divisão político-administrativa do Brasil apresentada na apostila (p. 32–33), os totais oficiais indicados são:",
        options: [
          "27 Unidades da Federação, 5.569 municípios, 10.744 distritos e cerca de 645 subdistritos.",
          "26 Unidades da Federação, 5.570 municípios, 566 distritos e 27 subdistritos.",
          "27 Unidades da Federação, 566 municípios, 5.569 distritos e 10.744 subdistritos.",
          "5 Unidades da Federação, 27 municípios, 566 distritos e 5.569 subdistritos.",
          "27 Unidades da Federação, 10.744 municípios, 5.569 distritos e 645 subdistritos."
        ],
        answer: 0,
        comment: "As páginas 32 e 33 trazem exatamente: 27 UFs, 5.569 municípios, 10.744 distritos e cerca de 645 subdistritos.",
        tip: "5.569 Municípios | 10.744 Distritos | ~645 Subdistritos."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo — Identificação Única",
        stem: "De acordo com a página 34, o geocódigo do setor censitário é importante porque",
        options: [
          "identifica unicamente cada setor no território nacional, evitando confusão mesmo quando há nomes repetidos em municípios diferentes.",
          "substitui a necessidade de preencher o endereço no CNEFE.",
          "muda toda semana conforme a produção do recenseador.",
          "serve apenas para identificar agências bancárias.",
          "indica o número de filhos de cada informante."
        ],
        answer: 0,
        comment: "O geocódigo identifica de forma única cada setor no país, evitando ambiguidade de nomes repetidos (p. 34).",
        tip: "Geocódigo = identificação única do setor em todo o Brasil."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Situação — Área Rural (Excluindo Aglomerados)",
        stem: "No quadro de classificação por situação (p. 36), a categoria \"Área rural (excluindo aglomerados)\" abrange",
        options: [
          "áreas fora do perímetro urbano e fora dos aglomerados rurais, caracterizadas por ocupação mais dispersa ou isolada (como fazendas, sítios, chácaras e áreas de produção dispersas).",
          "centros comerciais de capitais estaduais.",
          "conjuntos habitacionais urbanos com mais de 500 prédios.",
          "grandes lagos e reservatórios sem atividades.",
          "apenas aeroportos internacionais."
        ],
        answer: 0,
        comment: "A página 36 define essa categoria para áreas rurais fora dos aglomerados (ocupação dispersa/isolada).",
        tip: "Área rural (excluindo aglomerados) = fora da cidade e fora de aglomerado rural; ocupação mais dispersa."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais — Baixo Patamar Domiciliar",
        stem: "Sobre o \"Setor com Baixo Patamar Domiciliar\" (p. 38), assinale a alternativa correta.",
        options: [
          "Refere-se a setores que possuem baixa quantidade de domicílios/unidades, exigindo atenção do recenseador para não deixar nenhuma unidade sem visita.",
          "É um setor exclusivo de áreas industriais com mais de 1.000 fábricas.",
          "Corresponde a um município inteiro sem distritos.",
          "É uma unidade prisional com capacidade superior a 500 detentos.",
          "Substitui todas as áreas rurais do país."
        ],
        answer: 0,
        comment: "A página 38 trata dos setores de baixo patamar domiciliar como setores com poucas unidades, demandando cobertura cuidadosa.",
        tip: "Baixo patamar domiciliar = poucas unidades no setor; exige atenção para não pular nenhuma."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs — Respeito e Postura em Campo",
        stem: "Ao atuar em áreas de Povos e Comunidades Tradicionais (p. 39–42), a postura adequada do Recenseador é",
        options: [
          "agir com respeito, escuta, paciência e observância dos protocolos e orientações da supervisão, respeitando a autodeclaração e o sigilo.",
          "impor pressa para concluir a entrevista em poucos minutos, independentemente do contexto.",
          "questionar a identidade declarada pelo informante caso pareça diferente do padrão local.",
          "divulgar informações coletadas a vizinhos ou lideranças sem autorização legal.",
          "dispensar o guia-intérprete quando houver dificuldade de idioma."
        ],
        answer: 0,
        comment: "A seção de PCTs (p. 39–42) enfatiza respeito, escuta, autodeclaração, sigilo e observância das orientações operacionais e culturais.",
        tip: "Com PCTs: respeito, escuta, autodeclaração e sigilo sempre."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE — Número e Modificador",
        stem: "Na página 46, ao tratar do componente \"Número e modificador\" do endereço no CNEFE, a apostila exemplifica modificadores como",
        options: [
          "indicadores associados ao número, como 'KM' (quilômetro) ou 'B' (bis), quando aplicáveis.",
          "o nome do estado e o código do IBGE.",
          "a quantidade de cabeças de gado e a área em hectares.",
          "o nome completo do produtor rural.",
          "a previsão do tempo para a semana."
        ],
        answer: 0,
        comment: "A página 46 explica que o modificador acompanha o número (por exemplo, em rodovias com KM ou numeração com 'B').",
        tip: "Modificador acompanha o número (ex.: KM, B); complemento detalha a unidade (lote, casa, apto)."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Sigilo Estatístico e Endereço",
        stem: "De acordo com a página 47, por que não se deve incluir o nome de moradores ou proprietários no campo de ponto de referência ou endereço?",
        options: [
          "Porque a identificação individual de pessoas fere o princípio do sigilo estatístico e a proteção das informações do informante.",
          "Porque o DMC aceita apenas números de 0 a 9.",
          "Porque nomes de pessoas só podem constar no mapa municipal.",
          "Porque a lei proíbe entrevistar proprietários de terras.",
          "Porque o ponto de referência serve apenas para estradas pavimentadas."
        ],
        answer: 0,
        comment: "O sigilo estatístico protege a identidade e os dados individuais dos informantes (p. 47).",
        tip: "Sigilo estatístico = zero identificação pessoal indevida; dados divulgados apenas de forma agregada."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas — Cuidados em Campo",
        stem: "Sobre a coleta de coordenadas geográficas em áreas rurais (p. 48–50), é correto afirmar que",
        options: [
          "o recenseador deve realizar a captura manualmente (preferencialmente na entrada da sede do estabelecimento) e conferir com atenção os valores de latitude e longitude.",
          "a latitude e a longitude são sempre iguais no território brasileiro.",
          "o recenseador não precisa registrar coordenadas em estabelecimentos rurais.",
          "valores de latitude no Brasil são positivos por estarmos ao norte do Equador.",
          "valores de longitude no Brasil são positivos por estarmos a leste de Greenwich."
        ],
        answer: 0,
        comment: "Em áreas rurais, a captura é feita manualmente (preferencialmente na entrada da sede), e o Brasil está ao sul do Equador (lat -) e a oeste de Greenwich (lon -) (p. 48–50).",
        tip: "Rural = captura manual na entrada da sede; Brasil = latitude negativa (Sul) e longitude negativa (Oeste)."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Data e Período de Referência — Reaplicação",
        stem: "Relembrando os marcos temporais do 12º Censo Agropecuário (p. 51), a data de referência e o período de referência correspondem, respectivamente, a",
        options: [
          "31/12/2026 e 01/01/2026 a 31/12/2026.",
          "31/12/2027 e 01/01/2027 a 31/12/2027.",
          "01/01/2026 e 01/01/2025 a 31/12/2025.",
          "30/06/2026 e 01/06/2026 a 31/12/2026.",
          "31/12/2025 e 01/01/2025 a 31/12/2025."
        ],
        answer: 0,
        comment: "Data de referência = 31/12/2026; Período de referência = de 01/01/2026 a 31/12/2026 (p. 51).",
        tip: "Data: 31/12/2026 | Período: 01/01/2026 a 31/12/2026."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Unidades Excluídas — Animais Domésticos e Lazer",
        stem: "Conforme as páginas 53 e 54, qual das situações abaixo NÃO configura estabelecimento agropecuário recenseável?",
        options: [
          "Criação de cães, gatos ou pássaros domésticos de estimação sem finalidade produtiva agropecuária, ou criação/cultivo exclusivamente para lazer/passatempo.",
          "Cultivo de hortaliças para venda em feira livre local.",
          "Criação de galinhas para consumo alimentar da família (subsistência).",
          "Cultivo de café em propriedade de 8 hectares.",
          "Criação de peixes para venda em tanque escavado."
        ],
        answer: 0,
        comment: "A página 54 cita explicitamente a exclusão de cães, gatos e pássaros domésticos, bem como atividades voltadas exclusivamente a lazer, passatempo ou deleite.",
        tip: "Pet doméstico (cão, gato, pássaro) ou lazer/passatempo = NÃO é estabelecimento agropecuário."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Unidades Excluídas — Instituições e Pesquisas",
        stem: "Entre os locais ou atividades excluídos da investigação do 12º Censo Agropecuário (p. 54–55), figuram",
        options: [
          "animais de laboratório/vacinas, estações experimentais, hortos, hotéis-fazenda, conventos, hospitais, escolas profissionalizantes e prisões.",
          "estabelecimentos de agricultura familiar e assentamentos rurais.",
          "lavouras temporárias e permanentes com produção em 2026.",
          "criação de abelhas e aquicultura comercial.",
          "produtores sem área que atuaram em terras arrendadas em 2026."
        ],
        answer: 0,
        comment: "A lista literal de exclusões na página 54 inclui esses locais e atividades.",
        tip: "Estação experimental, vacina/laboratório, hotel-fazenda, prisão, hospital, convento e escola profissionalizante são excluídos."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Condições de Exploração (Propriedade, Arrendamento, Comodato, Parceria)",
        stem: "De acordo com a página 55, o estabelecimento agropecuário pode ser explorado sob diferentes condições, tais como",
        options: [
          "proprietário, arrendatário, parceiro, comodatário, ocupante, entre outras formas de posse/uso previstas no questionário.",
          "apenas por proprietário com escritura definitiva registrada no ano de 2026.",
          "somente por arrendatário com contrato superior a dez anos.",
          "exclusivamente por órgãos públicos estaduais.",
          "apenas por quem não possui vínculo com a atividade."
        ],
        answer: 0,
        comment: "A página 55 mostra que o produtor pode explorar a terra como proprietário, arrendatário, parceiro, comodatário, ocupante etc.",
        tip: "Não precisa ser proprietário com escritura: arrendatário, parceiro, comodatário e ocupante também contam."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área — Saída Antes da Data de Referência",
        stem: "Um agricultor cultivou milho em terra arrendada durante parte de 2026, mas encerrou o arrendamento em outubro de 2026, não estando mais na área em 31/12/2026 (p. 57–58). Na coleta em 2027, ele é tratado como",
        options: [
          "produtor sem área, devendo responder ao questionário referente à sua produção no período de referência.",
          "excluído definitivo, pois já havia deixado a terra antes de 31/12/2026.",
          "proprietário da terra arrendada.",
          "unidade de lazer e recreação.",
          "estabelecimento industrial."
        ],
        answer: 0,
        comment: "Conforme as páginas 57 e 58, quem produziu no período de referência e deixou a área antes da data de referência é recenseado como produtor sem área.",
        tip: "Produziu em 2026 e saiu antes de 31/12/2026 = produtor sem área (aplica o questionário)."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel e Animais de Terceiros",
        stem: "Em um confinamento de gado (boitel) que também mantém rebanho próprio (p. 59),",
        options: [
          "a unidade é recenseada como estabelecimento agropecuário, e os animais de terceiros ali confinados são computados nos estabelecimentos de seus respectivos proprietários.",
          "a unidade é excluída por manter animais de terceiros.",
          "os animais de terceiros são somados em dobro ao rebanho próprio do boitel.",
          "o boitel não tem qualquer ligação com o Censo Agropecuário.",
          "os donos dos animais de terceiros não são recenseados."
        ],
        answer: 0,
        comment: "A página 59 explica que, quando o boitel tem animais próprios ou outra atividade agropecuária, ele é estabelecimento, e os animais de terceiros entram nos respectivos proprietários.",
        tip: "Animais de terceiros no boitel vão para o estabelecimento do dono de cada animal."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede vs. Maior Parte das Terras",
        stem: "Um estabelecimento agropecuário contínuo abrange terras em dois municípios (Município 1 e Município 2). A Sede do estabelecimento fica no Município 1, mas 65% da área total ficam no Município 2. De acordo com a página 61,",
        options: [
          "o estabelecimento é recenseado no Município 1 (onde fica a Sede), e toda a produção é computada no Município 1.",
          "o estabelecimento é recenseado no Município 2, por ter 65% das terras.",
          "a produção é dividida na proporção de 65% e 35% entre os dois municípios.",
          "o estabelecimento não é recenseado por atravessar divisa municipal.",
          "apenas o Município 2 computa a produção."
        ],
        answer: 0,
        comment: "A Sede prevalece sobre a maior parte das terras quando existe Sede localizada no estabelecimento (p. 61). Só se não houver Sede é que se usa a maior parte das terras.",
        tip: "Tem Sede? Vai para o município da Sede (mesmo que a maior parte das terras esteja em outro)."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — Mesmo Município",
        stem: "Um produtor explora duas áreas não contínuas dentro do MESMO município, utilizando os mesmos recursos técnicos, os mesmos recursos humanos e uma única administração (p. 61–63). Nesse caso, essas duas áreas formam",
        options: [
          "um único estabelecimento agropecuário.",
          "dois estabelecimentos independentes obrigatoriamente.",
          "nenhum estabelecimento, por não serem contínuas.",
          "dois municípios diferentes.",
          "uma unidade não recenseável."
        ],
        answer: 0,
        comment: "Atendidas simultaneamente as 4 condições (mesmo município, mesmos recursos técnicos, mesmos recursos humanos e administração única), áreas não contínuas formam um único estabelecimento (p. 61–63).",
        tip: "4 condições atendidas = 1 único estabelecimento."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas — Recursos ou Administração Distintos",
        stem: "Se duas áreas não contínuas do mesmo produtor ficam no mesmo município, mas utilizam recursos técnicos ou humanos distintos ou têm administrações diferentes (p. 63), elas devem ser tratadas como",
        options: [
          "estabelecimentos diferentes (uma para cada exploração distinta).",
          "um único estabelecimento sem distinção.",
          "áreas excluídas da coleta.",
          "apenas um ponto de referência no CNEFE.",
          "unidades de lazer."
        ],
        answer: 0,
        comment: "Quando não há unidade de recursos técnicos/humanos ou de administração (ou não estão no mesmo município), tratam-se como estabelecimentos diferentes (p. 63).",
        tip: "Faltou qualquer uma das 4 condições? Tratam-se como estabelecimentos diferentes."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão e Partilha — Divisão de Fato Entre Herdeiros",
        stem: "Na página 65, quando um estabelecimento em sucessão ou partilha é ocupado e explorado separadamente por cada herdeiro em partes distintas, o Recenseador deve",
        options: [
          "considerar cada parte ocupada e explorada por cada herdeiro como um estabelecimento diferente.",
          "preencher um único questionário sem separar as áreas.",
          "aguardar decisão judicial sem entrevistar ninguém.",
          "excluir o estabelecimento do 12º Censo Agropecuário.",
          "registrar tudo como produtor sem área."
        ],
        answer: 0,
        comment: "Quando cada herdeiro ocupa e explora separadamente uma parte, cada exploração distinta configura um estabelecimento diferente (p. 65).",
        tip: "Partilha: consenso = 1 estabelecimento; cada herdeiro explorando sua parte = estabelecimentos diferentes."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção — Pés Novos",
        stem: "De acordo com as páginas 65 e 66, um estabelecimento agropecuário que possui apenas plantas novas (ainda sem produção no período de referência) deve",
        options: [
          "ser recenseado normalmente, anotando-se o motivo da ausência de produção no campo Observações do DMC.",
          "ser desconsiderado por não ter colheita em 2026.",
          "ser classificado como massa d'água.",
          "ser transferido para outro recenseador.",
          "ser excluído da lista prévia."
        ],
        answer: 0,
        comment: "A página 66 orienta a recensear estabelecimentos sem produção por pés novos ou perda climática, registrando o motivo no campo Observações do DMC.",
        tip: "Pés novos sem produção em 2026: recenseia + anota o motivo em Observações do DMC."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária — Critério Coletivo vs. Individual",
        stem: "De acordo com a página 66, o que diferencia a exploração comunitária de produção coletiva daquela de produção individual?",
        options: [
          "Na produção coletiva, trabalham juntos numa mesma área e dividem a produção (1 questionário); na individual, cada família decide o que produzir e o destino de sua produção (1 questionário por família).",
          "Na produção coletiva não há coleta de dados; na individual, coleta-se apenas a cada dez anos.",
          "Na produção coletiva preenche-se um questionário por árvore; na individual, nenhum.",
          "Não há diferença entre elas na aplicação do questionário.",
          "Apenas a produção coletiva ocorre em terras indígenas."
        ],
        answer: 0,
        comment: "A distinção exata entre produção coletiva e individual em áreas de exploração comunitária está na página 66.",
        tip: "Coletiva = trabalham juntos + dividem produção (1 questionário). Individual = cada família decide/destina (1 por família)."
      }
    ]
  });
})();
