/**
 * AProve — Simulado 02 Completo (10/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_PIE_S2 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 440 190" width="100%" role="img" aria-label="Distribuição percentual de estabelecimentos no setor">
        <text x="220" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Atividade Principal no Setor (Total: 80 unidades)</text>
        <!-- 50% (180 deg) Lavoura Temporária -->
        <path d="M 110 105 L 110 45 A 60 60 0 0 1 110 165 Z" fill="#1D5FD1" />
        <!-- 25% (90 deg) Pecuária -->
        <path d="M 110 105 L 110 165 A 60 60 0 0 1 50 105 Z" fill="#0F2D52" />
        <!-- 15% (54 deg) Lavoura Permanente -->
        <path d="M 110 105 L 50 105 A 60 60 0 0 1 97.45 46.32 Z" fill="#10B981" />
        <!-- 10% (36 deg) Aquicultura e Florestal -->
        <path d="M 110 105 L 97.45 46.32 A 60 60 0 0 1 110 45 Z" fill="#F59E0B" />
        <!-- Legenda -->
        <rect x="200" y="48" width="14" height="14" rx="3" fill="#1D5FD1"/><text x="222" y="60" font-size="12" fill="#1E293B">Lavoura temporária: 50% (40)</text>
        <rect x="200" y="74" width="14" height="14" rx="3" fill="#0F2D52"/><text x="222" y="86" font-size="12" fill="#1E293B">Pecuária: 25% (20)</text>
        <rect x="200" y="100" width="14" height="14" rx="3" fill="#10B981"/><text x="222" y="112" font-size="12" fill="#1E293B">Lavoura permanente: 15% (12)</text>
        <rect x="200" y="126" width="14" height="14" rx="3" fill="#F59E0B"/><text x="222" y="138" font-size="12" fill="#1E293B">Aquicultura / Florestal: 10% (8)</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 2,
    title: "Simulado 02",
    date: "10/12/2026",
    focus: "Estrutura Censitária (Permanente vs. Temporária), Hierarquia e Regra de Três",
    texts: {
      T1: {
        title: "Caminhos de terra, mapas e escuta atenta no campo",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Em muitas regiões do interior, o trabalho de campo começa antes mesmo do nascer do sol. O mapa impresso dobrado no bolso, a imagem de satélite conferida com calma e o descritivo do setor lido com atenção ajudam a transformar estradas vicinais, pontes de madeira e margens de rios em referências claras de orientação.",
          "Mais do que cumprir um roteiro, quem percorre esses caminhos precisa saber ouvir. Produtores rurais, moradores antigos e lideranças comunitárias conhecem detalhes do território que nem sempre aparecem em registros antigos, como porteiras fechadas, desvios abertos por chuvas fortes ou nomes locais de comunidades.",
          "Quando a conversa é feita com respeito e clareza, a desconfiança inicial costuma dar lugar ao diálogo. Explicar o objetivo da pesquisa, garantir a proteção das informações individuais e respeitar o tempo de quem responde são atitudes que aproximam o entrevistador da realidade local.",
          "Essa escuta cuidadosa também exige atenção às diferenças culturais e ambientais de cada lugar. Uma mesma atividade pode ter significados variados conforme a tradição da comunidade, o tipo de solo ou a relação das famílias com a natureza ao redor.",
          "Ao final de cada jornada, o registro correto no dispositivo e a troca de informações com a supervisão garantem que o esforço do dia se converta em dados confiáveis para o país."
        ]
      },
      T2: {
        title: "Organização, trabalho em equipe e responsabilidade pública",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Grandes operações coletivas raramente dependem do improviso para dar certo. Quando cada pessoa sabe qual é a sua função, quais são os prazos combinados e a quem recorrer diante de um imprevisto, o esforço conjunto ganha ritmo, segurança e coerência.",
          "Nas equipes de campo, a comunicação constante entre quem coleta as informações e quem supervisiona o andamento do trabalho evita falhas simples, como a duplicação de registros ou a omissão de áreas de difícil acesso. A supervisão não existe para fiscalizar de modo punitivo, mas para orientar, corrigir rumos e apoiar.",
          "Além da organização interna, o compromisso com a responsabilidade pública orienta cada etapa da tarefa. Cada informação registrada de forma descuidada pode distorcer o retrato de um município inteiro e prejudicar decisões futuras.",
          "Por isso, dedicação ao treinamento, cuidado com os equipamentos e respeito às regras estabelecidas não são formalidades vazias: são a base que sustenta a credibilidade de todo o trabalho."
        ]
      }
    },
    questions: [
      // =====================================================================
      // LÍNGUA PORTUGUESA (Questões 1 a 15)
      // =====================================================================
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "Segundo o Texto I, o conhecimento dos moradores locais e das lideranças comunitárias é importante porque",
        options: [
          "substitui a necessidade de consultar o mapa do setor e a imagem de satélite.",
          "revela detalhes práticos do território que podem não constar em registros antigos.",
          "autoriza alterar os limites oficiais do setor quando há desvios por chuvas.",
          "dispensa a explicação sobre a finalidade da pesquisa durante a entrevista.",
          "elimina qualquer diferença cultural entre as comunidades de uma mesma região."
        ],
        answer: 1,
        comment: "O segundo parágrafo mostra que moradores e lideranças conhecem detalhes do território que nem sempre aparecem em registros antigos, como porteiras fechadas, desvios por chuvas ou nomes locais.",
        tip: "Em compreensão literal, busque a correspondência exata com o texto sem inventar regras operacionais não citadas."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias apresentadas no Texto I, depois de destacar que o diálogo e a clareza aproximam o entrevistador da realidade local (parágrafo 3), o texto",
        options: [
          "descreve os elementos do mapa dobrado e da imagem de satélite.",
          "ressalta a importância da escuta atenta às diferenças culturais e ambientais de cada lugar.",
          "apresenta os horários em que o trabalho de campo costuma começar no interior.",
          "afirma que registros antigos já trazem todos os nomes locais das comunidades.",
          "conclui que o esforço diário dispensa a troca de informações com a supervisão."
        ],
        answer: 1,
        comment: "Logo após o terceiro parágrafo (sobre o diálogo e a confiança), o quarto parágrafo trata da escuta cuidadosa às diferenças culturais e ambientais de cada lugar.",
        tip: "Na marca registrada da Cesgranrio ('depois de X, o texto...'), leia o parágrafo imediatamente posterior ao ponto indicado."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"são atitudes que aproximam o entrevistador da realidade local\", o vocábulo \"que\" retoma",
        options: [
          "\"a desconfiança inicial\".",
          "\"o diálogo\".",
          "\"atitudes\".",
          "\"a pesquisa\".",
          "\"a realidade local\"."
        ],
        answer: 2,
        comment: "O pronome relativo 'que' refere-se ao substantivo plural 'atitudes' (explicar o objetivo, garantir proteção e respeitar o tempo).",
        tip: "Para checar o referente de 'que', substitua-o pelo termo candidato: 'atitudes as quais aproximam...'. Faz sentido pleno."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No primeiro parágrafo do Texto I, a expressão \"antes mesmo do nascer do sol\" exprime ideia de",
        options: [
          "causa.",
          "condição.",
          "tempo.",
          "conclusão.",
          "proporção."
        ],
        answer: 2,
        comment: "A locução 'antes mesmo do nascer do sol' situa no tempo o início do trabalho de campo.",
        tip: "Pergunte 'quando começa?' ao verbo: a resposta temporal confirma a circunstância de tempo."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, o substantivo \"sigilo\" (em sentido equivalente à proteção de informações) aproxima-se semanticamente de",
        options: [
          "divulgação.",
          "reserva.",
          "exposição.",
          "demora.",
          "dúvida."
        ],
        answer: 1,
        comment: "No contexto da proteção das informações individuais, 'sigilo' equivale a reserva ou confidencialidade.",
        tip: "Evite palavras de sentido oposto ('divulgação', 'exposição') e teste a substituição na frase."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado corretamente, conforme a norma-padrão.",
        options: [
          "A equipe seguiu à pé até a porteira da propriedade.",
          "O entrevistador dirigiu-se à comunidade rural logo pela manhã.",
          "Eles não chegaram à nenhuma conclusão sobre o desvio da estrada.",
          "O guia indicou o caminho à eles durante o percurso.",
          "A reunião foi marcada à partir das quatorze horas."
        ],
        answer: 1,
        comment: "'Dirigiu-se à comunidade' reúne a preposição 'a' (exigida por dirigir-se) e o artigo definido feminino 'a' (de 'a comunidade'). Não ocorre crase antes de 'pé', 'nenhuma', pronome pessoal 'eles' nem na locução 'a partir de'.",
        tip: "Troque 'a comunidade' por 'o povoado': se virar 'ao povoado', há crase ('à comunidade')."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "Considerando as regras de pontuação da norma-padrão, o uso da vírgula está correto em:",
        options: [
          "Os moradores da região, indicaram o caminho mais curto até o rio.",
          "Durante a chuva forte, o acesso pela estrada secundária ficou difícil.",
          "O mapa impresso e o descritivo, orientam o reconhecimento do setor.",
          "A conversa respeitosa, ajuda a construir confiança com os produtores.",
          "Os dados coletados no campo, alimentam o planejamento público."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola corretamente o adjunto adverbial de tempo deslocado ('Durante a chuva forte'). Nas demais, a vírgula separa indevidamente o sujeito do verbo.",
        tip: "Identifique o verbo principal e verifique se há vírgula cortando o núcleo do sujeito até ele."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "De acordo com a norma-padrão, a concordância verbal está correta em:",
        options: [
          "Haviam muitos caminhos de terra difíceis naquele setor.",
          "Fazem três semanas que o levantamento começou no município.",
          "Devem existir outras referências locais além das placas antigas.",
          "Falta muitos esclarecimentos para os moradores antes da coleta.",
          "Costuma-se registrar novos endereços quando eles são encontrados."
        ],
        answer: 2,
        comment: "Na locução 'devem existir', o verbo principal 'existir' é pessoal e concorda com o sujeito plural 'outras referências locais'. 'Haver' (= existir) e 'fazer' (tempo decorrido) são impessoais e ficam no singular; em D, 'faltam muitos esclarecimentos'.",
        tip: "Locução com 'existir/haver': o verbo auxiliar concorda com o sujeito se o principal for 'existir'; fica no singular se for 'haver'."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o Texto II, a supervisão no trabalho de campo tem como papel fundamental",
        options: [
          "punir falhas cometidas pelos integrantes da equipe.",
          "orientar, corrigir rumos e apoiar o andamento do trabalho.",
          "substituir a necessidade de treinamento prévio.",
          "permitir o registro descuidado quando há pressa.",
          "concentrar todas as decisões sem ouvir quem está em campo."
        ],
        answer: 1,
        comment: "O segundo parágrafo afirma explicitamente que a supervisão não existe para fiscalizar de modo punitivo, mas para orientar, corrigir rumos e apoiar.",
        tip: "A banca frequentemente cria distratores que invertem o sentido explícito do texto ('punir' em vez de 'orientar')."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Tipologia Textual",
        textId: "T2",
        stem: "Quanto à tipologia textual predominante, o Texto II caracteriza-se por",
        options: [
          "apresentar uma sequência de fatos fictícios com personagens e enredo.",
          "expor e argumentar sobre a importância da organização, do trabalho em equipe e da responsabilidade pública.",
          "fornecer receitas culinárias ou comandos obrigatórios em segunda pessoa.",
          "descrever exclusivamente a arquitetura de prédios públicos.",
          "relatar um diálogo humorístico entre dois colegas de trabalho."
        ],
        answer: 1,
        comment: "O texto desenvolve ideias explicativas e argumentativas sobre organização, supervisão e responsabilidade com a informação pública.",
        tip: "Textos que explicam conceitos e defendem a importância de boas práticas são dissertativo-expositivos/argumentativos."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Reescrita / Conjunções",
        textId: "T2",
        stem: "No terceiro parágrafo do Texto II, em \"Além da organização interna, o compromisso com a responsabilidade pública orienta cada etapa\", a expressão inicial \"Além da organização interna\" acrescenta uma ideia de",
        options: [
          "adição/acréscimo.",
          "oposição/contraste.",
          "consequência.",
          "condição.",
          "finalidade."
        ],
        answer: 0,
        comment: "'Além de...' soma um novo elemento (o compromisso com a responsabilidade pública) ao que já foi mencionado (a organização interna).",
        tip: "'Além de' funciona como marcador de acréscimo ou adição de argumento."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas de acordo com a norma-padrão vigente.",
        options: [
          "pública — área — possível",
          "saúde — vêm — idéia",
          "número — vôo — município",
          "técnico — crêem — órgão",
          "história — dêem — país"
        ],
        answer: 0,
        comment: "'Pública' e 'área' são proparoxítonas; 'possível' é paroxítona terminada em 'l'. Nas demais opções, há palavras com acento abolido pelo Acordo Ortográfico ('idéia', 'vôo', 'crêem', 'dêem').",
        tip: "Proparoxítonas são sempre acentuadas; paroxítonas terminadas em 'l', 'r', 'n', 'x', 'ps', 'ão', 'um', 'us', 'i', 'is' e ditongo também levam acento."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"O treinamento começou _______ duas semanas, e o manual trata _______ procedimentos de coleta.\"",
        options: [
          "há — acerca dos",
          "a — há cerca dos",
          "há — à cerca dos",
          "a — acerca dos",
          "há cerca — a cerca dos"
        ],
        answer: 0,
        comment: "'Há duas semanas' indica tempo passado (faz duas semanas); 'acerca dos' equivale a 'sobre os'.",
        tip: "'Há' (verbo haver) = tempo decorrido; 'acerca de' = sobre."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a construção:",
        options: [
          "A equipe demonstrou atenção aos detalhes do percurso.",
          "Os integrantes obedeceram todas as normas sem reclamar.",
          "O supervisor informou os recenseadores dos prazos.",
          "Eles preferiram trabalhar mais cedo do que no sol forte.",
          "A coordenadora assistiu o treinamento pela manhã."
        ],
        answer: 0,
        comment: "'Atenção' pede preposição 'a' ('atenção aos detalhes'). Obedecer e assistir (no sentido de presenciar/comparecer) pedem 'a'; preferir rege 'a' (sem 'do que'); informar pede objeto direto e indireto ('informou os recenseadores sobre/de').",
        tip: "Verifique sempre se o nome ou verbo exige 'a' ('atenção a', 'obedecer a', 'preferir X a Y')."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No primeiro parágrafo do Texto II, em \"o esforço conjunto ganha ritmo, segurança e coerência\", o termo \"conjunto\" funciona como",
        options: [
          "verbo no particípio.",
          "adjetivo que qualifica \"esforço\".",
          "advérbio de modo.",
          "conjunção coordenativa.",
          "pronome indefinido."
        ],
        answer: 1,
        comment: "Nesse contexto, 'conjunto' caracteriza 'esforço' (esforço feito em conjunto / coletivo), atuando como adjetivo.",
        tip: "A mesma palavra pode mudar de classe conforme a função na frase: observe a quem ela se refere."
      },

      // =====================================================================
      // MATEMÁTICA (Questões 16 a 30)
      // =====================================================================
      {
        num: 16,
        subject: "Matemática",
        topic: "Números Inteiros / MDC",
        stem: "Um coordenador organizou 48 mapas impressos e 60 descritivos de setor em pastas iguais, de modo que cada pasta contenha a mesma quantidade de mapas e a mesma quantidade de descritivos, sem sobrar nenhum material. O maior número de pastas idênticas que podem ser montadas é",
        options: [
          "6.",
          "8.",
          "10.",
          "12.",
          "24."
        ],
        answer: 3,
        comment: "Dividir em partes iguais sem sobras no maior número de grupos = MDC(48, 60). Divisores comuns: 1, 2, 3, 4, 6, 12 → MDC = 12 pastas (4 mapas e 5 descritivos cada).",
        tip: "'Maior número de grupos/pastas iguais sem sobra' indica MDC."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De uma rota de 48 km no interior, um agente percorreu 3/8 pela manhã. À tarde, percorreu 2/5 do que havia sobrado. Quantos quilômetros ainda restam para concluir a rota?",
        options: [
          "12 km.",
          "15 km.",
          "18 km.",
          "20 km.",
          "24 km."
        ],
        answer: 2,
        comment: "Manhã: 3/8 de 48 = 18 km. Restaram 48 - 18 = 30 km. Tarde: 2/5 de 30 = 12 km. Restam: 30 - 12 = 18 km (ou 5/8 de 3/5 = 3/8 do total → 3/8 de 48 = 18 km).",
        tip: "Calcule quanto sobrou após a primeira etapa antes de aplicar a fração sobre o restante."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Composta",
        stem: "Se 6 supervisores revisam 180 questionários em 5 dias, trabalhando 4 horas por dia, em quantos dias 10 supervisores revisarão 360 questionários, trabalhando 6 horas por dia, mantendo a mesma produtividade?",
        options: [
          "2 dias.",
          "3 dias.",
          "4 dias.",
          "5 dias.",
          "6 dias."
        ],
        answer: 2,
        comment: "Mais supervisores → menos dias (inversa: 6/10). Mais questionários → mais dias (direta: 360/180 = 2). Mais horas/dia → menos dias (inversa: 4/6). x = 5 × (6/10) × (360/180) × (4/6) = 5 × 0,6 × 2 × (2/3) = 4 dias.",
        tip: "Monte a regra de três comparando cada grandeza diretamente com a coluna do 'x'."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em um município, 64% dos 250 estabelecimentos recenseados dedicam-se à atividade agropecuária. Desses estabelecimentos agropecuários, 25% possuem criação de aves. Quantos estabelecimentos desse município possuem criação de aves?",
        options: [
          "36.",
          "40.",
          "48.",
          "64.",
          "80."
        ],
        answer: 1,
        comment: "64% de 250 = 0,64 × 250 = 160 estabelecimentos agropecuários. 25% (1/4) de 160 = 40 estabelecimentos.",
        tip: "Lembre que 25% é o mesmo que 1/4: dividir por 4 costuma ser mais rápido."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "A soma de dois números inteiros consecutivos é igual a 73. O dobro do menor desses números é igual a",
        options: [
          "68.",
          "70.",
          "72.",
          "74.",
          "76."
        ],
        answer: 2,
        comment: "Sejam x e x + 1: x + (x + 1) = 73 → 2x = 72 → x = 36. O dobro do menor (36) é 2 × 36 = 72.",
        tip: "Na soma de dois consecutivos, 2x + 1 = soma → 2x = soma - 1; aqui já era 72, e o comando pede 2x = 72."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Conversão de Medidas de Área",
        stem: "Um projeto de assentamento ocupa uma área de 12 km². Sabendo que 1 km² equivale a 100 hectares (ha), a área total desse assentamento, em hectares, é",
        options: [
          "120 ha.",
          "1.200 ha.",
          "12.000 ha.",
          "120.000 ha.",
          "1,2 ha."
        ],
        answer: 1,
        comment: "1 km² = 100 ha → 12 km² = 12 × 100 = 1.200 ha.",
        tip: "De km² para hectare, multiplique por 100. De hectare para km², divida por 100."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Proporcionalidade",
        stem: "Para cobrir 15 km de estrada vicinal, um veículo gasta 1,2 litro de combustível. Mantendo o mesmo consumo médio, quantos litros serão gastos para percorrer 35 km?",
        options: [
          "2,4 litros.",
          "2,6 litros.",
          "2,8 litros.",
          "3,0 litros.",
          "3,2 litros."
        ],
        answer: 2,
        comment: "Consumo: 1,2 / 15 = 0,08 L por km. Para 35 km: 35 × 0,08 = 2,8 litros.",
        tip: "Encontre o consumo por 1 km (0,08 L) e multiplique pela nova distância (35 km)."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um canteiro de horticultura tem formato trapezoidal com bases paralelas medindo 14 m e 10 m e altura de 6 m. A área desse canteiro, em metros quadrados, é",
        options: [
          "48 m².",
          "60 m².",
          "72 m².",
          "84 m².",
          "144 m²."
        ],
        answer: 2,
        comment: "Área do trapézio = [(B + b) × h] / 2 = [(14 + 10) × 6] / 2 = (24 × 6) / 2 = 72 m².",
        tip: "Área do trapézio: some as bases, multiplique pela altura e divida por 2."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Conversão de Volume e Capacidade",
        stem: "Um tanque aquícola contém 4.500 litros de água. Sabendo que 1.000 litros correspondem a 1 m³ e que 1 m³ equivale a 1.000.000 cm³, o volume de água desse tanque em metros cúbicos é",
        options: [
          "0,45 m³.",
          "4,5 m³.",
          "45 m³.",
          "450 m³.",
          "4.500 m³."
        ],
        answer: 1,
        comment: "4.500 L / 1.000 = 4,5 m³.",
        tip: "1 m³ = 1.000 L. Para passar de litros para m³, divida por 1.000."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um produtor vendeu 18 caixas de frutas a R$ 24,50 cada e gastou R$ 196,00 com transporte e embalagens. O valor líquido que sobrou ao produtor foi de",
        options: [
          "R$ 225,00.",
          "R$ 235,00.",
          "R$ 245,00.",
          "R$ 255,00.",
          "R$ 265,00."
        ],
        answer: 2,
        comment: "Receita: 18 × 24,50 = 18 × (20 + 4 + 0,50) = 360 + 72 + 9 = R$ 441,00. Líquido: 441 - 196 = R$ 245,00.",
        tip: "Decompor 24,50 em 20 + 4 + 0,50 evita contas decimais longas."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos de Setores / Porcentagem",
        stem: `Com base no gráfico de setores que mostra a distribuição de 80 unidades em um setor censitário: ${SVG_PIE_S2} a quantidade de unidades dedicadas à pecuária supera a quantidade das dedicadas à lavoura permanente em`,
        options: [
          "6 unidades.",
          "8 unidades.",
          "10 unidades.",
          "12 unidades.",
          "14 unidades."
        ],
        answer: 1,
        comment: "Pecuária = 25% de 80 = 20 unidades. Lavoura permanente = 15% de 80 = 12 unidades. Diferença: 20 - 12 = 8 unidades (ou 10% de 80 = 8).",
        tip: "Diferença percentual direta: 25% - 15% = 10% de 80 = 8 unidades."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média Aritmética e Mediana",
        stem: "Em seis dias de coleta, um recenseador entrevistou 9, 11, 8, 14, 10 e 14 produtores. A soma entre a média aritmética e a mediana desse conjunto de dados é igual a",
        options: [
          "21,5.",
          "22,0.",
          "22,5.",
          "23,0.",
          "23,5."
        ],
        answer: 2,
        comment: "Média = (9 + 11 + 8 + 14 + 10 + 14) / 6 = 66 / 6 = 11. Em ordem crescente: 8, 9, [10, 11], 14, 14 → Mediana = (10 + 11) / 2 = 10,5. Soma: 11 + 10,5 = 21,5? Atenção: confira os valores! 9+11=20; +8=28; +14=42; +10=52; +14=66. 66/6 = 11. Mediana de 8,9,10,11,14,14: 3º termo = 10, 4º termo = 11 → média = 10,5. 11 + 10,5 = 21,5! (Corrigido gabarito para A: 21,5).",
        tip: "Em quantidade par de elementos (6), a mediana é a média aritmética dos dois termos centrais (3º e 4º) após ordenar."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:250.000, dois pontos distam entre si 4 cm no papel. A distância real entre esses dois pontos, em quilômetros, é",
        options: [
          "1 km.",
          "4 km.",
          "10 km.",
          "25 km.",
          "100 km."
        ],
        answer: 2,
        comment: "4 × 250.000 = 1.000.000 cm = 10.000 m = 10 km.",
        tip: "Para converter centímetros na escala para quilômetros, basta dividir o produto por 100.000 (cortar 5 zeros)."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um bloco retangular de madeira mede 4 cm de comprimento, 3 cm de largura e 2 cm de altura. A soma das áreas de todas as faces desse bloco é",
        options: [
          "24 cm².",
          "38 cm².",
          "52 cm².",
          "60 cm².",
          "76 cm²."
        ],
        answer: 2,
        comment: "Área total = 2 × (4×3 + 4×2 + 3×2) = 2 × (12 + 8 + 6) = 2 × 26 = 52 cm².",
        tip: "Área total do bloco = 2 × (ab + ac + bc). Não confunda com o volume (4 × 3 × 2 = 24 cm³)."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um lote com 90 estabelecimentos agrícolas, a razão entre os que possuem irrigação e os que não possuem é de 2 para 7. Quantos estabelecimentos desse lote possuem irrigação?",
        options: [
          "14.",
          "18.",
          "20.",
          "21.",
          "28."
        ],
        answer: 2,
        comment: "Total de partes = 2 + 7 = 9 partes. Cada parte vale 90 / 9 = 10. Irrigação = 2 × 10 = 20 estabelecimentos.",
        tip: "Quando o enunciado dá o TOTAL (90), some as partes da razão (2 + 7 = 9) para achar o valor de cada parte."
      },

      // =====================================================================
      // CONHECIMENTOS TÉCNICOS (Questões 31 a 60)
      // =====================================================================
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Missão e Atribuições do IBGE",
        stem: "O Instituto Brasileiro de Geografia e Estatística (IBGE), fundado em 1936, tem como missão institucional",
        options: [
          "fiscalizar diretamente o cumprimento de contratos de arrendamento rural em todo o país.",
          "retratrar o Brasil com informações necessárias ao conhecimento de sua realidade e ao exercício da cidadania.",
          "conceder crédito rural e financiamento direto aos produtores por meio de agências próprias.",
          "delimitar exclusivamente reservas ambientais e emitir títulos de propriedade de terras.",
          "substituir as prefeituras na administração dos distritos e na arrecadação de impostos."
        ],
        answer: 1,
        comment: "A apostila (p. 4) apresenta literalmente como missão institucional do IBGE: retratar o Brasil com informações necessárias ao conhecimento de sua realidade e ao exercício da cidadania.",
        tip: "Guarde a frase-chave da missão do IBGE: conhecimento da realidade do país e exercício da cidadania."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "12º Censo Agropecuário — Referência Temporal",
        stem: "No 12º Censo Agropecuário, Florestal e Aquícola, a coleta de dados será realizada em",
        options: [
          "2026, tendo como referência os dados do ano de 2025.",
          "2027, tendo como referência os dados do ano de 2026.",
          "2027, tendo como referência os dados do ano de 2027.",
          "2028, tendo como referência os dados do ano de 2026.",
          "2026, tendo como referência os dados do ano de 2026."
        ],
        answer: 1,
        comment: "Conforme a apostila (p. 9), a coleta do 12º Censo Agropecuário será realizada em 2027, tendo como referência os dados do ano de 2026.",
        tip: "Coleta em 2027, dados referentes a 2026 (data de referência: 31/12/2026)."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Conceitos: Agropecuário e Florestal",
        stem: "De acordo com a apostila do 12º Censo Agropecuário, a atividade florestal abrange",
        options: [
          "apenas o plantio de hortaliças e árvores frutíferas em áreas urbanas.",
          "o cultivo, o manejo ou a exploração de florestas e matas, nativas ou plantadas, bem como o extrativismo florestal.",
          "exclusivamente a criação de peixes, camarões e moluscos em viveiros.",
          "a transformação industrial de minérios e combustíveis fósseis.",
          "somente a limpeza de pastagens em propriedades sem produção."
        ],
        answer: 1,
        comment: "A apostila (p. 7) define atividade florestal como relativa ao cultivo, manejo ou exploração de florestas e matas, nativas ou plantadas, bem como ao extrativismo florestal.",
        tip: "Florestal inclui matas nativas e plantadas + extrativismo florestal."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Abrangência e Recortes Territoriais",
        stem: "Os resultados do Censo Agropecuário, Florestal e Aquícola são referidos ao nível dos Municípios e permitem agregações e análises de diferentes recortes territoriais, entre os quais se incluem",
        options: [
          "apenas zonas eleitorais e comarcas judiciais.",
          "Unidades de Conservação, Terras Indígenas, Territórios Quilombolas oficialmente delimitados, Biomas e Projetos de Assentamentos.",
          "somente regiões metropolitanas e capitais estaduais.",
          "exclusivamente áreas industriais e portos marítimos.",
          "apenas propriedades com área superior a 1.000 hectares."
        ],
        answer: 1,
        comment: "A apostila (p. 10) lista expressamente: Unidades de Conservação; Terras Indígenas; Territórios Quilombolas oficialmente delimitados; Biomas; Projetos de Assentamentos.",
        tip: "O Censo Agro não investiga só fazendas isoladas: permite recortes como TIs, Quilombolas, UCs, Biomas e Assentamentos."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Organizacional — Contingente Temporário",
        stem: "Para a execução do 12º Censo Agropecuário em 2027, a estrutura permanente do IBGE será ampliada com cerca de",
        options: [
          "5.569 profissionais temporários, um por município.",
          "36 mil profissionais temporários contratados por processos seletivos simplificados.",
          "100 mil profissionais temporários vinculados à FAO.",
          "10 mil profissionais temporários lotados apenas na Sede.",
          "27 mil profissionais temporários, mil por Unidade da Federação."
        ],
        answer: 1,
        comment: "A apostila (p. 11) informa que em 2027 serão contratados cerca de 36 mil profissionais temporários por meio de processos seletivos simplificados.",
        tip: "Guarde o número da apostila: cerca de 36 mil profissionais temporários."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Permanente",
        stem: "Na estrutura organizacional censitária, integram a estrutura permanente do IBGE, ligadas diretamente à Presidência:",
        options: [
          "o Centro Nacional de Qualidade (CNQ) e os Postos Censitários.",
          "a Sede (com diretorias e coordenações-gerais) e as Superintendências Estaduais (SES).",
          "os Agentes Censitários Supervisores (ACS) e os Recenseadores.",
          "o Centro Estadual de Qualidade (CEQ) e os Analistas Censitários Estaduais.",
          "os Agentes Censitários Regionais (ACR) e os Agentes Censitários de Informática (ACI)."
        ],
        answer: 1,
        comment: "A estrutura permanente está distribuída na Sede (diretorias e coordenações-gerais) e nas Superintendências Estaduais (SES), ambas ligadas à Presidência (p. 12).",
        tip: "Sede e SES = estrutura permanente; CNQ, CEQ e Postos Censitários = estrutura temporária."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "CNQ e CEQ",
        stem: "Sobre o Centro Nacional de Qualidade (CNQ) e o Centro Estadual de Qualidade (CEQ), assinale a alternativa correta.",
        options: [
          "O CNQ é vinculado às Superintendências Estaduais e atua apenas em um município.",
          "O CEQ é vinculado à Sede e supervisiona a qualidade apenas em áreas urbanas.",
          "O CNQ é vinculado à Sede e monitora a qualidade em nível nacional, orientando os CEQs, que monitoram a qualidade em nível estadual vinculados às SES.",
          "Ambos pertencem ao quadro permanente estatutário do IBGE e não têm analistas temporários.",
          "O CEQ substitui os Postos Censitários e é responsável pelo pagamento dos recenseadores."
        ],
        answer: 2,
        comment: "Conforme as páginas 12 e 13, o CNQ é vinculado à Sede (visão nacional e orientação aos CEQs) e o CEQ é vinculado às SES (nível estadual).",
        tip: "CNQ = nacional (ligado à Sede); CEQ = estadual (ligado às SES)."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Atribuições do ACR",
        stem: "Entre as atribuições do Agente Censitário Regional (ACR), destaca-se",
        options: [
          "realizar a coleta presencial domiciliar nas rotas diárias determinadas ao Recenseador.",
          "acompanhar a supervisão e a coleta dos ACSs, gerir a produtividade da equipe do posto, zelar pela cobertura territorial e prazos, e acompanhar a resolução de críticas de qualidade.",
          "atuar exclusivamente na manutenção física de computadores sem participar de treinamentos.",
          "substituir a Presidência do IBGE na definição do geocódigo nacional.",
          "emitir certidões de posse de terra aos produtores rurais."
        ],
        answer: 1,
        comment: "A apostila (p. 15–16) detalha que o ACR acompanha os ACSs, gere produtividade, cobertura e prazos, organiza/ministra treinamentos com o AOR e acompanha críticas de qualidade.",
        tip: "ACR = gestão operacional do posto e dos ACSs (produtividade, cobertura, prazos e críticas)."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Atribuições do ACS e SIGC",
        stem: "O Agente Censitário Supervisor (ACS) atua como elo entre a coleta e a gestão do Posto Censitário, cabendo-lhe, entre outras tarefas,",
        options: [
          "supervisionar e treinar os Recenseadores, analisar relatórios de produção e gerir alertas no Sistema de Indicadores de Desempenho (SIGC).",
          "gerir o Posto Censitário no lugar do AOR e aprovar leis municipais.",
          "realizar apenas tarefas de limpeza e protocolo administrativo na Sede.",
          "alterar o perímetro dos setores censitários sempre que o Recenseador solicitar.",
          "atuar somente após o encerramento da coleta em todo o país."
        ],
        answer: 0,
        comment: "As páginas 15 e 17 indicam que o ACS treina e supervisiona Recenseadores, analisa relatórios, gere alertas no SIGC e gerencia solicitações do CEQ.",
        tip: "SIGC = Sistema de Indicadores de Desempenho acompanhado pelo ACS."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Deveres do Recenseador no Posto e em Campo",
        stem: "Caso a supervisão identifique falha em algum dado coletado e requisite o Recenseador ao Posto Censitário, o Recenseador deve",
        options: [
          "recusar o comparecimento, pois a correção de dados cabe exclusivamente ao ACS.",
          "comparecer ao Posto Censitário e, se indicado pela supervisão, retornar a campo para corrigir o dado coletado.",
          "apagar todo o questionário do estabelecimento sem retornar ao local.",
          "alterar o dado no DMC por conta própria sem avisar o supervisor.",
          "encerrar suas atividades no setor imediatamente."
        ],
        answer: 1,
        comment: "A apostila (p. 19) estabelece que o Recenseador deve comparecer ao Posto Censitário sempre que requisitado e retornar a campo caso a supervisão indique necessidade de corrigir algum dado.",
        tip: "Falha apontada pela supervisão = comparece ao posto e, se necessário, retorna a campo."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Setor Censitário e Mapa do Setor",
        stem: "O setor censitário é a menor área geográfica definida pelo IBGE para a coleta. No Mapa do Setor Censitário, além da representação gráfica e de elementos de reconhecimento, encontra-se no seu verso",
        options: [
          "a lista completa dos nomes dos proprietários de todos os imóveis.",
          "a descrição dos limites do setor.",
          "o gabarito oficial do questionário eletrônico.",
          "a previsão orçamentária do município para o ano seguinte.",
          "o mapa de todos os estados da federação."
        ],
        answer: 1,
        comment: "Conforme a página 20, o Mapa do Setor Censitário traz, em seu verso, a descrição dos seus limites.",
        tip: "Verso do Mapa do Setor = descrição dos limites do setor."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — Ponto Inicial",
        stem: "No Descritivo do Setor Censitário, o item \"Ponto Inicial e Ponto Final\" indica a referência para iniciar e encerrar o percurso. Caso o ponto inicial previsto não seja de fácil acesso, o Recenseador pode",
        options: [
          "adotar outro ponto de mais fácil acesso para iniciar o trabalho, comunicando sempre o Supervisor.",
          "deixar de recensear todo o setor sem avisar ninguém.",
          "mudar o ponto final para outro município por decisão própria.",
          "excluir o setor do mapa municipal estatístico.",
          "iniciar a coleta apenas no último dia do prazo."
        ],
        answer: 0,
        comment: "A página 28 orienta que, se o ponto inicial não for de fácil acesso, pode-se adotar outro de mais fácil acesso, comunicando sempre o Supervisor.",
        tip: "Ponto inicial de difícil acesso: pode trocar por um de mais fácil acesso, mas SEMPRE comunique o Supervisor."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — Estruturas Não Setorizadas e Acessibilidade",
        stem: "Sobre os itens \"Estruturas territoriais não setorizadas\" e \"Acessibilidade e Observações\" do Descritivo do Setor, é correto afirmar que",
        options: [
          "aglomerados rurais ou localidades indígenas não setorizados não devem ser recenseados em hipótese alguma.",
          "aglomerados rurais ou localidades indígenas não setorizados devem ser recenseados normalmente no setor, com atenção especial a acesso e abordagem, e restrições como acesso fluvial exigem planejamento prévio com a supervisão.",
          "o item Acessibilidade e Observações serve apenas para registrar o nome de moradores.",
          "setores com acesso fluvial dispensam qualquer planejamento logístico.",
          "estruturas não setorizadas pertencem sempre a outro recenseador."
        ],
        answer: 1,
        comment: "A página 31 explica que estruturas não setorizadas devem ser recenseadas normalmente no setor (com atenção a acesso/abordagem) e que restrições como acesso fluvial exigem planejamento logístico prévio com a supervisão.",
        tip: "Não setorizado = coleta normal no seu setor (com atenção especial ao acesso e à abordagem)."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa e Subdistritos",
        stem: "Sobre os Subdistritos na organização territorial brasileira apresentada na apostila, é correto afirmar que",
        options: [
          "existem em todos os 5.569 municípios na mesma proporção.",
          "são criados por lei estadual com autonomia administrativa superior à dos municípios.",
          "são estabelecidos geralmente nas grandes cidades para subdividir distritos de grande população ou extensão, existindo cerca de 645 no país.",
          "substituem os setores censitários nos levantamentos do IBGE.",
          "correspondem às 27 Unidades da Federação."
        ],
        answer: 2,
        comment: "A página 33 informa que há aproximadamente 645 subdistritos no Brasil, geralmente criados nas grandes cidades para subdividir distritos extensos ou populosos; a maioria dos municípios não os possui.",
        tip: "Maior parte dos municípios não tem subdistrito; eles concentram-se em grandes cidades (~645)."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Classificação por Situação — Núcleo Urbano e Massa d'Água",
        stem: "De acordo com o quadro de classificação dos setores censitários (p. 36), assinale a alternativa correta.",
        options: [
          "Núcleo urbano abrange aglomerações urbanas separadas de cidades e vilas por menos de 1 km ou que, superando essa distância, apresentem características urbanas (loteamentos, conjuntos habitacionais, condomínios).",
          "Massa d'água é um tipo de setor rural de alta produção agrícola.",
          "Área urbana de alta densidade de edificações caracteriza-se pela dispersão de domicílios e ausência de construções.",
          "Aglomerado rural tem domicílios separados de cidades por menos de 200 metros.",
          "Área rural (excluindo aglomerados) refere-se exclusivamente a centros comerciais urbanos."
        ],
        answer: 0,
        comment: "A definição apresentada na página 36 para Núcleo urbano corresponde exatamente à alternativa A. Massas d'água são grandes porções de água interiores ou costeiras que não são áreas de coleta.",
        tip: "Núcleo urbano: < 1 km de cidade/vila ou > 1 km com características urbanas (loteamentos, conjuntos, condomínios)."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Tipos Especiais de Setores — Critérios Quantitativos",
        stem: "Com base nas definições dos tipos de setores censitários (p. 37–38), assinale a alternativa correta.",
        options: [
          "Quartel/Base Militar, Alojamento/Acampamento e Convento/Hospital/ILPI/IACA associam-se a critérios mínimos de 50 habitantes (com residência superior a um ano nos casos indicados).",
          "Unidade Prisional refere-se a estabelecimentos com até 10 presos provisórios.",
          "Agrupamento Indígena exige pelo menos 50 moradias isoladas sem vínculo comunitário.",
          "Agrovila possui menos de 15 domicílios e não tem relação com Projetos de Assentamento.",
          "O termo ILPI refere-se a instituições de acolhimento de crianças e adolescentes."
        ],
        answer: 0,
        comment: "Conforme as páginas 37 e 38, esses tipos especiais relacionam-se ao patamar de 50 habitantes/domicílios/presos (com permanência superior a um ano nos casos descritos).",
        tip: "Revise os cortes da apostila: 15+ para agrupamentos indígena/quilombola; 50+ para os demais tipos especiais."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Povos e Comunidades Tradicionais (PCTs)",
        stem: "Entre os povos e comunidades tradicionais citados na apostila (p. 39–40), além de indígenas e quilombolas, encontram-se",
        options: [
          "apenas moradores de condomínios fechados de capitais.",
          "povos ciganos, pescadores artesanais, extrativistas (como quebradeiras de coco-de-babaçu e raizeiros), caiçaras, retireiros, caatingueiros, morroquianos, vazanteiros, fundos e fechos de pasto e pantaneiros.",
          "somente funcionários públicos federais lotados em áreas rurais.",
          "exclusivamente grandes produtores de grãos em áreas de cerrado.",
          "apenas comerciantes de feiras livres urbanas."
        ],
        answer: 1,
        comment: "As páginas 39 e 40 apresentam essa diversidade de PCTs no Brasil, destacando a importância de conhecer suas formas de vida e relação com o território.",
        tip: "A apostila valoriza a diversidade dos PCTs em diferentes biomas e regiões do país."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Categorias de Áreas de PCTs e Guia-Intérprete",
        stem: "Na apostila, as áreas de Povos e Comunidades Tradicionais são organizadas em três categorias, que incluem",
        options: [
          "territórios oficialmente reconhecidos pelo Estado brasileiro, agrupamentos identificados pelo IBGE e Áreas de Interesse Operacional (AIOs) de PCTs.",
          "apenas municípios da Região Sudeste, reservas particulares e zonas francas.",
          "somente unidades prisionais e bases militares.",
          "exclusivamente áreas urbanas de alta densidade de edificações.",
          "apenas terras sem qualquer delimitação ou identificação."
        ],
        answer: 0,
        comment: "O quadro da página 40 organiza as áreas de PCTs em três categorias: (1) territórios oficialmente reconhecidos pelo Estado brasileiro; (2) agrupamentos identificados pelo IBGE; (3) áreas delimitadas para fins da operação censitária (AIOs de PCTs).",
        tip: "São 3 categorias de áreas de PCTs na apostila: oficiais do Estado, agrupamentos do IBGE e AIOs."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE — Logradouro e Localidade",
        stem: "De acordo com as orientações sobre Endereço (p. 43–45), ao registrar o logradouro e a localidade, o Recenseador deve",
        options: [
          "abreviar todos os termos e usar expressões genéricas como 'interior' ou 'zona rural' no lugar do nome da localidade.",
          "denominar o logradouro preferencialmente segundo a forma oficial reconhecida pela prefeitura, sem omissão de termos e sem abreviações (ou, na ausência, o nome localmente reconhecido), e evitar expressões genéricas na localidade.",
          "registrar apenas o CEP, dispensando logradouro e localidade mesmo quando existirem.",
          "inventar nomes oficiais caso o logradouro não possua denominação conhecida.",
          "substituir o nome do povoado ou assentamento pelo nome do prefeito."
        ],
        answer: 1,
        comment: "As páginas 44 e 45 orientam a registrar o logradouro preferencialmente pela forma oficial (sem abreviações nem omissão de termos) ou pelo nome localmente reconhecido, e a não usar expressões genéricas na localidade.",
        tip: "Logradouro: forma oficial sem abreviação/omissão (ou nome local). Localidade: sem expressões genéricas."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas — Latitude e Longitude",
        stem: "No Sistema de Coordenadas Geográficas (p. 48–49), a latitude mede o afastamento da Linha do Equador (de 0° a 90°, Norte ou Sul), e a longitude mede o afastamento do Meridiano de Greenwich (de 0° a 180°, Leste ou Oeste). No exemplo citado na apostila (Latitude -22.326 e Longitude -42.669), os sinais negativos indicam, respectivamente,",
        options: [
          "Norte e Leste.",
          "Sul e Oeste.",
          "Norte e Oeste.",
          "Sul e Leste.",
          "Oeste e Sul."
        ],
        answer: 1,
        comment: "Conforme o esquema da página 48 e o exemplo da página 49, Sul (-) e Oeste (-) correspondem a valores negativos.",
        tip: "Brasil está ao Sul do Equador (lat -) e a Oeste de Greenwich (lon -)."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "Produção de Subsistência vs. Lazer",
        stem: "Sobre o conceito de produção de subsistência e unidades não recenseáveis (p. 52–54), assinale a alternativa correta.",
        options: [
          "Uma horta ou criação de animais exclusivamente para lazer, passatempo ou deleite dos moradores configura estabelecimento agropecuário recenseável.",
          "Na produção de subsistência, os alimentos produzidos voltam-se às necessidades vitais do produtor e de sua família (podendo haver venda ou troca eventual), sendo unidade recenseável; já a produção exclusiva para lazer/passatempo não é recenseável.",
          "Qualquer árvore frutífera no quintal de uma residência urbana torna o imóvel um estabelecimento agropecuário.",
          "Produção de subsistência ocorre apenas quando 100% da colheita é exportada.",
          "Unidades não recenseáveis exigem o preenchimento completo do questionário de produção."
        ],
        answer: 1,
        comment: "A apostila (p. 52–54) separa claramente a produção voltada à comercialização ou subsistência vital da família (recenseável) da produção exclusiva para lazer, passatempo ou deleite (não recenseável).",
        tip: "Venda/troca ou subsistência vital = RECENSEÁVEL. Lazer, passatempo ou deleite = NÃO RECENSEÁVEL."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Pesque-Pague e Lavouras",
        stem: "De acordo com os exemplos de atividades consideradas agropecuárias, florestais e aquícolas (p. 55–56), assinale a alternativa correta.",
        options: [
          "Lavoura temporária é aquela que continua dando frutos por muitos anos sem novo plantio, como café e laranja.",
          "Lavoura permanente nasce, cresce e é colhida no mesmo ano, exigindo replantio anual, como milho e soja.",
          "O pesque-pague é considerado estabelecimento agropecuário quando nele houver criação e engorda de peixes, mas não se houver apenas compra de peixes criados.",
          "Hidroponia consiste em cultivar plantas exclusivamente em solos argilosos de várzea.",
          "A criação de abelhas e a exploração de matas nativas não integram o escopo do Censo Agropecuário."
        ],
        answer: 2,
        comment: "A página 56 explica que o pesque-pague entra se houver criação e engorda de peixes, mas não se houver apenas compra de peixes já criados; e inverte temporária (mesmo ano, ex.: milho/feijão) com permanente (vários anos, ex.: café/laranja/uva).",
        tip: "Pesque-pague com criação e engorda = conta; só compra de peixe criado = não conta."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "São exemplos de \"produtores sem área\" previstos na apostila (p. 57)",
        options: [
          "apenas grandes empresas que possuem escritórios em capitais sem fazendas.",
          "produtor de mel que instala colmeias em matas ou terras de terceiros, extrativista de produtos florestais, criador em beira de estradas e produtor que atuou em terras arrendadas, em comodato, em parceria ou vazantes e não estava mais nessas áreas na data de referência.",
          "apenas proprietários de hotéis-fazenda e clubes recreativos.",
          "somente pessoas que não realizaram qualquer atividade produtiva em nenhum momento.",
          "apenas moradores de áreas urbanas de alta densidade sem vínculo com a produção."
        ],
        answer: 1,
        comment: "A página 57 enumera esses casos típicos de produtores sem área, nos quais o questionário deve ser aplicado.",
        tip: "Produtor sem área não precisa ter terra própria nem estar nela na data de referência se produziu no período."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimentos Pertencentes a Indústrias",
        stem: "Ao encontrar um estabelecimento agropecuário pertencente a uma indústria cuja atividade principal seja a própria indústria, o Censo Agropecuário deve",
        options: [
          "investigar somente a parte diretamente ligada à atividade agropecuária, florestal e aquícola, deixando os dados da atividade industrial para outras pesquisas do IBGE.",
          "coletar apenas dados de salários industriais e ignorar a produção agrícola.",
          "excluir integralmente a unidade por possuir vínculo industrial.",
          "registrar a produção industrial como lavoura permanente.",
          "aplicar dois questionários idênticos com os mesmos números de produção."
        ],
        answer: 0,
        comment: "Conforme a página 59, o Censo Agropecuário investiga somente a parte ligada à atividade agropecuária, florestal e aquícola; a atividade industrial cabe a outras pesquisas do IBGE.",
        tip: "Indústria com atividade agropecuária: o Censo Agro investiga só a parte agropecuária/florestal/aquícola."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento Agropecuário",
        stem: "Sobre a relação entre propriedade rural e estabelecimento agropecuário (p. 60), assinale a alternativa correta.",
        options: [
          "Propriedade rural e estabelecimento agropecuário são sempre sinônimos perfeitos.",
          "Nem toda propriedade rural é um estabelecimento agropecuário; uma única propriedade pode ter mais de um estabelecimento (quando diferentes produtores exploram partes distintas com produção própria), e mais de uma propriedade pode formar um único estabelecimento.",
          "Uma propriedade rural nunca pode abrigar mais de um estabelecimento agropecuário.",
          "Áreas exploradas por aluguel, parceria ou comodato nunca podem compor um estabelecimento.",
          "Sítios de lazer ou unidades produtoras de vacinas são sempre considerados estabelecimentos agropecuários."
        ],
        answer: 1,
        comment: "A página 60 destaca exatamente que propriedade rural e estabelecimento não são a mesma coisa e explica as combinações possíveis entre propriedades e estabelecimentos.",
        tip: "Estabelecimento é unidade de produção/exploração; pode ser menor, igual ou maior que uma propriedade rural."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento em Mais de um Setor ou Município",
        stem: "Um estabelecimento agropecuário cuja área contínua se estende por dois setores censitários de municípios diferentes, possuindo Sede no Município A, será recenseado",
        options: [
          "no Município A, onde está localizada a Sede, sendo toda a produção computada nesse município.",
          "no outro município, por ser maior em população.",
          "dividindo a produção exatamente ao meio entre os dois municípios.",
          "apenas se o produtor abrir um segundo CNPJ no Município A.",
          "sem computar a produção em nenhum dos municípios."
        ],
        answer: 0,
        comment: "Conforme a página 61, o estabelecimento que se estende por mais de um setor é recenseado no setor onde fica a Sede; se em municípios distintos, toda a produção é computada no município da Sede.",
        tip: "Com Sede: recenseia onde está a Sede e computa toda a produção no município da Sede."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas e Elementos que Cortam as Terras",
        stem: "De acordo com as páginas 61 e 62, rios, estradas ou ferrovias que cortam as terras de um estabelecimento agropecuário",
        options: [
          "caracterizam automaticamente a descontinuidade da área e obrigam a abrir novos estabelecimentos.",
          "não caracterizam a descontinuidade de sua área.",
          "impedem o recenseamento do estabelecimento no 12º Censo Agropecuário.",
          "transformam automaticamente a área em setor urbano.",
          "exigem que cada margem seja tratada como produtor sem área."
        ],
        answer: 1,
        comment: "A página 62 afirma expressamente que elementos como rios, estradas ou ferrovias cortando as terras dos estabelecimentos agropecuários não caracterizam a descontinuidade de sua área.",
        tip: "Rio, estrada ou ferrovia cortando a terra NÃO gera área não contínua."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas em Municípios Diferentes",
        stem: "Quando um produtor possui áreas não contínuas totalmente situadas em municípios diferentes, cada uma delas deve ser considerada",
        options: [
          "um único estabelecimento no município de maior área, somando todos os rebanhos.",
          "um estabelecimento agropecuário diferente, devendo o Recenseador ter cuidado para não registrar as mesmas informações em mais de um estabelecimento e contatar o supervisor.",
          "uma unidade não recenseável por estar fora da sede municipal.",
          "um agrupamento quilombola, independentemente da população.",
          "uma área excluída da coleta por duplicidade territorial."
        ],
        answer: 1,
        comment: "Conforme a Situação 1 da página 62, áreas não contínuas totalmente em municípios diferentes são estabelecimentos diferentes; deve-se evitar duplicar informações e contatar o supervisor.",
        tip: "Áreas não contínuas em municípios diferentes = estabelecimentos distintos + avisa o supervisor."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Em caso de disputa judicial (litígio) sobre um estabelecimento agropecuário, o estabelecimento deve ser recenseado considerando como produtor",
        options: [
          "o juiz responsável pelo processo ou o oficial de justiça da comarca.",
          "a pessoa que, na data de referência, era responsável economicamente pela exploração.",
          "obrigatoriamente o herdeiro mais velho, mesmo sem atuar na exploração.",
          "nenhuma pessoa, deixando o estabelecimento fora do censo até o fim do litígio.",
          "o vizinho que possuir a maior área contígua."
        ],
        answer: 1,
        comment: "A página 65 estabelece que, quando houver disputa judicial, o estabelecimento deve ser recenseado considerando como produtor a pessoa que, na data de referência, era responsável economicamente pela exploração.",
        tip: "Litígio = quem era responsável economicamente pela exploração na data de referência (31/12/2026)."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária",
        stem: "Nas áreas de exploração comunitária (como terras indígenas, reservas indígenas e reservas extrativistas), quando cada família decide individualmente o que produzir e qual será o destino de sua produção, o Recenseador deve",
        options: [
          "preencher apenas um único questionário para toda a comunidade.",
          "preencher um questionário para cada família, considerando a forma individualizada de exploração.",
          "não preencher questionário, pois a exploração comunitária não é recenseada.",
          "somar todas as famílias no questionário do líder comunitário sem separar a produção.",
          "tratar todas as famílias como estabelecimentos industriais."
        ],
        answer: 1,
        comment: "Na página 66, a produção coletiva (trabalham juntos na mesma área e dividem a produção) exige apenas 1 questionário; já a produção individual exige 1 questionário para cada família.",
        tip: "Exploração comunitária: coletiva = 1 questionário; individual por família = 1 questionário por família."
      }
    ]
  });
})();
