/**
 * AProve — Simulado 21 Completo (29/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S21 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Despesas operacionais por posto em reais">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Despesas de Material por Posto (R$)</text>
        <line x1="58" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="58" y1="35" x2="58" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="50" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="50" y="112" text-anchor="end" font-size="11" fill="#64748B">300</text>
        <text x="50" y="52" text-anchor="end" font-size="11" fill="#64748B">600</text>
        <rect x="88" y="68" width="52" height="100" rx="4" fill="#1D5FD1"/><text x="114" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">500</text><text x="114" y="186" text-anchor="middle" font-size="11" fill="#334155">Posto 1</text>
        <rect x="178" y="98" width="52" height="70" rx="4" fill="#0F2D52"/><text x="204" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">350</text><text x="204" y="186" text-anchor="middle" font-size="11" fill="#334155">Posto 2</text>
        <rect x="268" y="58" width="52" height="110" rx="4" fill="#1D5FD1"/><text x="294" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">550</text><text x="294" y="186" text-anchor="middle" font-size="11" fill="#334155">Posto 3</text>
        <rect x="358" y="88" width="52" height="80" rx="4" fill="#10B981"/><text x="384" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">400</text><text x="384" y="186" text-anchor="middle" font-size="11" fill="#334155">Posto 4</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 21,
    title: "Simulado 21",
    date: "29/12/2026",
    focus: "Atribuições do AOR, ACA, ACI, ACR, ACS, SIGC e Problemas com Decimais",
    texts: {
      T1: {
        title: "Cada função no seu lugar para que o posto funcione em harmonia",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Um posto de coleta no interior funciona como uma pequena engrenagem em que cada peça tem papel definido. Enquanto quem está em campo percorre estradas e conversa com produtores, nos bastidores há profissionais cuidando da estrutura física, dos equipamentos eletrônicos, dos prazos e da qualidade das respostas.",
          "A gestão geral do posto cabe ao responsável operacional, que conta com apoio específico tanto nas rotinas administrativas quanto nas questões de tecnologia e configuração dos aparelhos. Já o acompanhamento direto das rotas, dos treinamentos e dos indicadores de desempenho fica sob encargo da coordenação regional e da supervisão.",
          "Quando surge qualquer alerta no sistema de acompanhamento — como uma entrevista incompleta ou uma dúvida sobre o limite de um setor —, a comunicação rápida entre supervisor e equipe de campo permite corrigir o problema antes que ele se acumule.",
          "Dessa forma, o trabalho integrado garante ritmo constante, apoio técnico permanente e segurança até o encerramento da operação."
        ]
      },
      T2: {
        title: "Números decimais e o cuidado com a vírgula nas contas diárias",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Preços em reais e centavos, distâncias em quilômetros e décimos, volumes em litros e capacidades em metros cúbicos fazem parte das contas diárias do trabalho e da vida doméstica.",
          "Na soma e na subtração de números decimais, alinhar vírgula debaixo de vírgula evita misturar décimos com centésimos ou unidades inteiras. Já na multiplicação e na divisão, contar corretamente as casas decimais assegura que o resultado mantenha a ordem de grandeza certa.",
          "Conferir sempre se o valor encontrado faz sentido na situação prática é um hábito simples que evita erros grosseiros."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o terceiro parágrafo do Texto I, a comunicação rápida entre supervisor e equipe de campo diante de um alerta no sistema permite",
        options: [
          "corrigir o problema antes que ele se acumule.",
          "dispensar o apoio tecnológico e administrativo no posto.",
          "substituir o acompanhamento dos indicadores de desempenho.",
          "encerrar a operação antes de concluir as entrevistas.",
          "eliminar a necessidade de treinamentos prévios."
        ],
        answer: 0,
        comment: "O terceiro parágrafo afirma literalmente que a comunicação rápida permite corrigir o problema antes que ele se acumule.",
        tip: "Localize no 3º parágrafo o benefício imediato da comunicação rápida."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de mencionar o papel da comunicação rápida diante de alertas no sistema (parágrafo 3), o autor",
        options: [
          "conclui que o trabalho integrado garante ritmo constante, apoio técnico permanente e segurança até o encerramento da operação.",
          "afirma que os aparelhos eletrônicos não precisam de configuração.",
          "critica a divisão de tarefas dentro dos postos de coleta.",
          "descreve o transporte fluvial em regiões isoladas.",
          "nega a importância da gestão administrativa."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto com essa síntese sobre o trabalho integrado.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No último parágrafo do Texto I, a expressão \"Dessa forma\" retoma",
        options: [
          "a atuação articulada das funções do posto e a comunicação ágil entre supervisão e campo descritas nos parágrafos anteriores.",
          "apenas a conversa com produtores nas estradas.",
          "o acúmulo de entrevistas incompletas.",
          "a falta de apoio tecnológico.",
          "o encerramento antecipado das visitas."
        ],
        answer: 0,
        comment: "'Dessa forma' sintetiza o funcionamento integrado explicado ao longo do texto.",
        tip: "'Dessa forma' introduz conclusão baseada no que foi exposto antes."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, em \"Quando surge qualquer alerta no sistema de acompanhamento..., a comunicação rápida...\", o vocábulo \"Quando\" expressa circunstância de",
        options: [
          "tempo / situação em que ocorre o fato.",
          "oposição.",
          "finalidade.",
          "consequência.",
          "comparação."
        ],
        answer: 0,
        comment: "'Quando' situa temporalmente o momento em que surge o alerta.",
        tip: "'Quando' = conjunção temporal."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, o substantivo \"encargo\" (em \"fica sob encargo da coordenação regional e da supervisão\") tem sentido equivalente a",
        options: [
          "responsabilidade / incumbência.",
          "dispensa.",
          "proibição.",
          "omissão.",
          "atraso."
        ],
        answer: 0,
        comment: "'Sob encargo de' significa sob responsabilidade ou incumbência de alguém.",
        tip: "Encargo = incumbência, tarefa, responsabilidade."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "O suporte técnico dá apoio contínuo à equipe de campo.",
          "Os agentes foram à pé até a sede do posto.",
          "Não houve falha atribuída à nenhuma supervisão.",
          "O aparelho foi entregue à ele no início do turno.",
          "A reunião começa à partir das oito horas."
        ],
        answer: 0,
        comment: "'Dá apoio... à equipe' reúne preposição 'a' + artigo feminino 'a' ('a equipe'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'dá apoio ao grupo' → no feminino, 'à equipe'."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "A gestão geral do posto, cabe ao responsável operacional.",
          "Nos bastidores, há profissionais cuidando da estrutura física e dos equipamentos.",
          "O acompanhamento direto das rotas, fica sob encargo da supervisão.",
          "A comunicação rápida entre supervisor e equipe, evita o acúmulo de falhas.",
          "O trabalho integrado no posto, garante ritmo constante."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola o adjunto adverbial de lugar deslocado ('Nos bastidores'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem profissionais cuidando da estrutura física e da tecnologia do posto.",
          "Fazem muitos meses que o posto foi instalado no município.",
          "Houveram alertas importantes no sistema durante a semana.",
          "Falta informações sobre a configuração dos aparelhos.",
          "Devem haver poucos ajustes pendentes no relatório."
        ],
        answer: 0,
        comment: "'Existem profissionais' concorda com o sujeito plural. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam informações'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, na soma e na subtração de números decimais, alinhar vírgula debaixo de vírgula serve para",
        options: [
          "evitar misturar décimos com centésimos ou unidades inteiras.",
          "dispensar a conferência da ordem de grandeza do resultado.",
          "transformar todas as divisões em multiplicações.",
          "eliminar os centavos nos cálculos financeiros.",
          "ignorar as casas decimais dos números."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma literalmente que alinhar vírgula debaixo de vírgula evita misturar décimos com centésimos ou unidades inteiras.",
        tip: "Localize no 2º parágrafo a finalidade do alinhamento das vírgulas."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "respeitar as regras de posição da vírgula e conferir a ordem de grandeza garante precisão nas operações com decimais.",
          "números decimais raramente aparecem em medidas práticas.",
          "na multiplicação de decimais não é necessário contar casas decimais.",
          "conferir se o resultado faz sentido é perda de tempo.",
          "décimos e centésimos ocupam a mesma posição numérica."
        ],
        answer: 0,
        comment: "Os três parágrafos convergem para o cuidado com a vírgula e a conferência prática dos resultados decimais.",
        tip: "Busque a síntese fiel aos três parágrafos do Texto II."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, em \"Já na multiplicação e na divisão, contar corretamente as casas decimais...\", o vocábulo \"Já\" estabelece",
        options: [
          "distinção / passagem para outro grupo de operações matemáticas.",
          "tempo passado.",
          "causa exclusiva.",
          "finalidade.",
          "condição negativa."
        ],
        answer: 0,
        comment: "'Já' marca a transição contrastiva entre soma/subtração e multiplicação/divisão.",
        tip: "'Já' no início da oração contrapõe casos distintos."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "décimos — vírgula — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "cálculo — dêem — saude"
        ],
        answer: 0,
        comment: "'Décimos' e 'vírgula' são proparoxítonas; 'possível' é paroxítona em 'l'. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('décimos', 'vírgula') são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A conferência começou _______ quinze minutos e o manual explica _______ das operações com decimais.\"",
        options: [
          "há — acerca",
          "a — há cerca",
          "há — à cerca",
          "a — acerca",
          "há cerca — a cerca"
        ],
        answer: 0,
        comment: "'Há quinze minutos' = tempo passado; 'acerca das operações' = sobre as operações.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "O cuidado com a vírgula evita erros grosseiros nas contas.",
          "Os agentes assistiram a aula sobre cálculos decimais.",
          "Eles obedeceram todas as etapas da conferência.",
          "O técnico preferiu estimar o valor do que fazer a conta exata.",
          "A equipe informou os colegas sobre o resultado final."
        ],
        answer: 0,
        comment: "'Cuidado com a vírgula' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No último parágrafo do Texto II, em \"evita erros grosseiros\", o vocábulo \"grosseiros\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Grosseiros' qualifica o substantivo 'erros', sendo um adjetivo.",
        tip: "Palavra que qualifica substantivo ('erros grosseiros') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Números Decimais — Operações",
        stem: "Em um dia de coleta, um veículo percorreu 14,75 km pela manhã, 23,8 km à tarde e 6,45 km no retorno ao posto. Qual foi a distância total percorrida nesse dia?",
        options: [
          "44,0 km.",
          "44,5 km.",
          "45,0 km.",
          "45,5 km.",
          "46,0 km."
        ],
        answer: 2,
        comment: "14,75 + 6,45 = 21,20; 21,20 + 23,80 = 45,00 km.",
        tip: "Agrupe 0,75 + 0,45 = 1,20; 1,20 + 0,80 = 2,00 → 14 + 23 + 6 + 2 = 45 km."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Números Decimais — Multiplicação",
        stem: "Um litro de combustível custa R$ 5,84. Quanto custarão 12,5 litros desse combustível?",
        options: [
          "R$ 71,50.",
          "R$ 72,00.",
          "R$ 72,50.",
          "R$ 73,00.",
          "R$ 73,50."
        ],
        answer: 3,
        comment: "5,84 × 12,5 = (5,84 × 100) / 8 = 584 / 8 = R$ 73,00.",
        tip: "Multiplicar por 12,5 é o mesmo que multiplicar por 100 e dividir por 8: 584 / 8 = 73."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Números Decimais — Divisão",
        stem: "Um rolo de 43,2 metros de cabo foi cortado em pedaços iguais de 1,8 metro cada. Quantos pedaços foram obtidos?",
        options: [
          "22.",
          "24.",
          "26.",
          "28.",
          "30."
        ],
        answer: 1,
        comment: "43,2 / 1,8 = 432 / 18 = 24 pedaços.",
        tip: "Multiplique ambos por 10 para eliminar a vírgula: 432 / 18 = 24."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "De um orçamento de R$ 2.400,00 para um posto censitário, 35% foram gastos com material de expediente. Quanto sobrou do orçamento?",
        options: [
          "R$ 840,00.",
          "R$ 1.460,00.",
          "R$ 1.560,00.",
          "R$ 1.640,00.",
          "R$ 1.760,00."
        ],
        answer: 2,
        comment: "Sobrou 65% de 2.400 = 0,65 × 2.400 = R$ 1.560,00.",
        tip: "35% de 2.400 = 840 → 2.400 - 840 = R$ 1.560,00."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De 450 relatórios, 2/5 foram validados pelo ACS e, do restante, 1/3 foi encaminhado ao CEQ. Quantos relatórios ainda restam?",
        options: [
          "120.",
          "150.",
          "180.",
          "210.",
          "270."
        ],
        answer: 2,
        comment: "ACS: 2/5 de 450 = 180 → restam 270. CEQ: 1/3 de 270 = 90 → restam 270 - 90 = 180.",
        tip: "450 - 180 = 270 restantes; sobram 2/3 de 270 = 180."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Um agente de informática configura 9 aparelhos DMC em 1 hora e 30 minutos. Mantendo o ritmo, quantos aparelhos configurará em 4 horas?",
        options: [
          "20.",
          "22.",
          "24.",
          "27.",
          "30."
        ],
        answer: 2,
        comment: "9 aparelhos em 90 min = 1 aparelho a cada 10 min. Em 4 horas (240 min): 240 / 10 = 24 aparelhos.",
        tip: "1 aparelho a cada 10 min × 240 min = 24 aparelhos."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O quádruplo de um número somado a 15 é igual a 99. Qual é esse número?",
        options: [
          "19.",
          "20.",
          "21.",
          "22.",
          "24."
        ],
        answer: 2,
        comment: "4x + 15 = 99 → 4x = 84 → x = 21.",
        tip: "99 - 15 = 84; 84 / 4 = 21."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma área de 7,5 km² corresponde, em hectares (1 km² = 100 ha), a",
        options: [
          "75 ha.",
          "750 ha.",
          "7.500 ha.",
          "75.000 ha.",
          "0,75 ha."
        ],
        answer: 1,
        comment: "7,5 × 100 = 750 ha.",
        tip: "Multiplique km² por 100."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Uma sala retangular do posto tem 12,5 m de comprimento e 6 m de largura. Sua área, em m², é",
        options: [
          "37 m².",
          "65 m².",
          "72 m².",
          "75 m².",
          "150 m²."
        ],
        answer: 3,
        comment: "12,5 × 6 = 25 × 3 = 75 m².",
        tip: "Dobre 12,5 (25) e divida 6 por 2 (3): 25 × 3 = 75 m²."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um tanque contém 9.800 litros de água. Em m³ (1 m³ = 1.000 L), esse volume é",
        options: [
          "0,98 m³.",
          "9,8 m³.",
          "98 m³.",
          "980 m³.",
          "9.800 m³."
        ],
        answer: 1,
        comment: "9.800 / 1.000 = 9,8 m³.",
        tip: "Divida litros por 1.000."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Média",
        stem: `Com base no gráfico de despesas de material por posto: ${SVG_BAR_S21} a média aritmética das despesas entre os quatro postos é`,
        options: [
          "R$ 425,00.",
          "R$ 440,00.",
          "R$ 450,00.",
          "R$ 460,00.",
          "R$ 475,00."
        ],
        answer: 2,
        comment: "(500 + 350 + 550 + 400) / 4 = 1.800 / 4 = R$ 450,00.",
        tip: "(350 + 550) + (500 + 400) = 900 + 900 = 1.800; 1.800 / 4 = 450."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Mediana",
        stem: "Os valores gastos em cinco compras foram: R$ 42,50; R$ 68,00; R$ 35,20; R$ 80,00; e R$ 51,40. A mediana desses cinco valores é",
        options: [
          "R$ 42,50.",
          "R$ 51,40.",
          "R$ 55,42.",
          "R$ 68,00.",
          "R$ 80,00."
        ],
        answer: 1,
        comment: "Ordem crescente: 35,20; 42,50; [51,40]; 68,00; 80,00 → Mediana = R$ 51,40.",
        tip: "Ordene os 5 valores e pegue o 3º (termo central): R$ 51,40."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:100.000, a distância entre dois postos mede 13,2 cm. Na realidade, essa distância é",
        options: [
          "1,32 km.",
          "6,6 km.",
          "13,2 km.",
          "26,4 km.",
          "132 km."
        ],
        answer: 2,
        comment: "Na escala 1:100.000, 1 cm = 1 km → 13,2 cm = 13,2 km.",
        tip: "1:100.000 → 1 cm = 1 km."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um cubo tem aresta de 2,5 cm. A soma das áreas de todas as suas seis faces é",
        options: [
          "15,625 cm².",
          "25 cm².",
          "30 cm².",
          "37,5 cm².",
          "62,5 cm²."
        ],
        answer: 3,
        comment: "Área de 1 face = 2,5 × 2,5 = 6,25 cm². Área das 6 faces = 6 × 6,25 = 37,5 cm².",
        tip: "6 × 6,25 = 37,5 cm²."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um posto com 72 profissionais, a razão entre supervisores (ACS) e recenseadores é de 1 para 8. Quantos são os recenseadores?",
        options: [
          "8.",
          "9.",
          "56.",
          "64.",
          "68."
        ],
        answer: 3,
        comment: "Total de partes = 1 + 8 = 9. Cada parte = 72 / 9 = 8. Recenseadores = 8 × 8 = 64.",
        tip: "72 / 9 = 8 por parte → 8 × 8 = 64."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Assistente Operacional Regional (AOR)",
        stem: "De acordo com as páginas 14 a 16 da apostila, nos Postos Censitários o Assistente Operacional Regional (AOR) é responsável por",
        options: [
          "gerir o Posto Censitário, zelar pelo cumprimento das normas operacionais, técnicas e administrativas e coordenar a equipe do posto (tendo o ACR subordinado a ele e o apoio de ACA e ACI).",
          "realizar a coleta domiciliar diária nas rotas dos setores rurais.",
          "atuar exclusivamente na Sede nacional em Brasília.",
          "substituir o guia-intérprete nas Terras Indígenas.",
          "definir o geocódigo dos estados brasileiros."
        ],
        answer: 0,
        comment: "Páginas 14 a 16.",
        tip: "AOR = gestor do Posto Censitário."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "ACA e ACI — Apoio no Posto",
        stem: "Nos Postos Censitários (p. 15), o Agente Censitário Administrativo (ACA) e o Agente Censitário de Informática (ACI) atuam apoiando diretamente o AOR, respectivamente, em",
        options: [
          "atividades administrativas e questões de tecnologia da informação (configuração e suporte dos DMCs/sistemas).",
          "entrevistas rurais e condução de barcos fluviais.",
          "supervisão de qualidade nacional e fiscalização de cartórios.",
          "elaboração de leis municipais e delimitação de distritos.",
          "criação de rebanhos e cultivo de lavouras."
        ],
        answer: 0,
        comment: "Página 15.",
        tip: "ACA = Administrativo | ACI = Informática."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Agente Censitário Regional (ACR)",
        stem: "Sobre as atribuições do Agente Censitário Regional (ACR) (p. 15–16), assinale a alternativa correta.",
        options: [
          "É subordinado ao AOR, acompanha o trabalho dos Agentes Censitários Supervisores (ACSs), gere produtividade, prazos e cobertura territorial do posto e acompanha a resolução de críticas de qualidade.",
          "É subordinado ao Recenseador em cada setor censitário.",
          "Atua apenas na manutenção de computadores sem relação com a coleta.",
          "Substitui a Presidência do IBGE.",
          "Não participa de treinamentos."
        ],
        answer: 0,
        comment: "Páginas 15 e 16.",
        tip: "ACR = entre o AOR e os ACSs; acompanha supervisão, produtividade, cobertura e prazos."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Agente Censitário Supervisor (ACS) e SIGC",
        stem: "De acordo com as páginas 15 e 17, cabe ao Agente Censitário Supervisor (ACS)",
        options: [
          "supervisionar, orientar e treinar os Recenseadores em campo, analisar relatórios de produção e acompanhar indicadores e alertas no SIGC.",
          "gerir o Posto Censitário no lugar do AOR.",
          "alterar os limites oficiais dos municípios.",
          "emitir títulos de posse de terra.",
          "trabalhar apenas após o encerramento da coleta."
        ],
        answer: 0,
        comment: "Páginas 15 e 17.",
        tip: "ACS = supervisor direto dos Recenseadores + gestor de alertas no SIGC."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "SIGC — Sistema de Indicadores de Desempenho",
        stem: "Na estrutura operacional do 12º Censo Agropecuário (p. 15 e 17), o SIGC é utilizado para",
        options: [
          "acompanhar indicadores de desempenho, alertas operacionais e o andamento da coleta de dados.",
          "substituir o mapa impresso do setor.",
          "calcular o valor do Pronaf para cada banco.",
          "emitir certidões de nascimento.",
          "registrar imóveis urbanos."
        ],
        answer: 0,
        comment: "Páginas 15 e 17.",
        tip: "SIGC = Sistema de Indicadores de Desempenho."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Atribuições e Deveres do Recenseador",
        stem: "Se a supervisão identificar inconsistência em algum dado coletado e convocar o Recenseador ao posto (p. 18–19), o Recenseador deve",
        options: [
          "comparecer ao Posto Censitário e, se orientado pela supervisão, retornar a campo para corrigir a informação junto ao informante.",
          "recusar o retorno a campo alegando que já transmitiu o questionário.",
          "alterar os números no DMC sem consultar o produtor nem o supervisor.",
          "apagar todo o cadastro do setor.",
          "transferir o setor para o ACI."
        ],
        answer: 0,
        comment: "Páginas 18 e 19.",
        tip: "Falha identificada pela supervisão = comparece ao posto e, se indicado, retorna a campo."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "CNQ e CEQ",
        stem: "O Centro Nacional de Qualidade (CNQ) e o Centro Estadual de Qualidade (CEQ) (p. 12–13) pertencem à estrutura temporária e atuam, respectivamente,",
        options: [
          "vinculado à Sede (monitoramento nacional) e vinculado às Superintendências Estaduais (monitoramento estadual).",
          "ambos vinculados às prefeituras municipais.",
          "ambos no quadro permanente estatutário.",
          "apenas na manutenção de veículos.",
          "apenas em áreas urbanas."
        ],
        answer: 0,
        comment: "Páginas 12 e 13.",
        tip: "CNQ = nacional (Sede) | CEQ = estadual (SES)."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Permanente vs. Temporária",
        stem: "Compõem a estrutura permanente do IBGE ligada à Presidência (p. 12):",
        options: [
          "a Sede (com diretorias como DGC e DPE/COAGRO) e as 27 Superintendências Estaduais (SES).",
          "o CNQ, o CEQ e os Postos Censitários.",
          "apenas os Recenseadores.",
          "os Agentes Censitários Supervisores.",
          "os guias-intérpretes."
        ],
        answer: 0,
        comment: "Página 12.",
        tip: "Permanente = Sede + 27 SES (+ 566 Agências)."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — MME, Mapa do Setor e DMC",
        stem: "Sobre os instrumentos de trabalho (p. 20–21), assinale a alternativa correta.",
        options: [
          "O MME fica fixado no posto para localizar o setor no município; o Mapa do Setor (com descrição dos limites no verso) e o Descritivo orientam dentro do setor; e o DMC traz a lista prévia e o questionário eletrônico.",
          "O DMC é um mapa em papel colado na parede.",
          "O MME mostra apenas uma única casa.",
          "A lista prévia não pode ser atualizada em campo.",
          "O verso do Mapa do Setor não contém descrição de limites."
        ],
        answer: 0,
        comment: "Páginas 20 e 21.",
        tip: "MME + Mapa do Setor + Descritivo + DMC."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor e Perímetro Inalterável",
        stem: "O Descritivo do Setor possui 5 partes, e o Recenseador jamais pode alterar o perímetro do setor (p. 28–30). Caso o Ponto Inicial não seja de fácil acesso, pode",
        options: [
          "adotar outro ponto de mais fácil acesso, comunicando sempre o Supervisor.",
          "alterar os limites externos do setor.",
          "abandonar o setor.",
          "invadir o setor vizinho.",
          "apagar o descritivo."
        ],
        answer: 0,
        comment: "Páginas 28 e 30.",
        tip: "Troca de ponto inicial = comunique sempre o Supervisor."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa",
        stem: "Segundo a apostila (p. 32–33), o Brasil possui 27 UFs, 5.569 municípios, 10.744 distritos e cerca de",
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
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo",
        stem: "A ordem dos elementos no geocódigo do setor censitário (p. 34) é",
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
        num: 43,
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
        num: 44,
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
        num: 45,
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
        num: 46,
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
        num: 47,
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
        num: 48,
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
        num: 49,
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
        num: 50,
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
        num: 51,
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
        num: 52,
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
        num: 53,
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
        num: 54,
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
        num: 55,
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
        num: 56,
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
        num: 59,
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
