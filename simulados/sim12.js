/**
 * AProve — Simulado 12 Completo (20/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_PIE_S12 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 440 190" width="100%" role="img" aria-label="Unidades visitadas no setor por situação">
        <text x="220" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Classificação das 100 Unidades Visitadas</text>
        <path d="M 110 105 L 110 45 A 60 60 0 1 1 52.94 123.54 Z" fill="#1D5FD1" />
        <path d="M 110 105 L 52.94 123.54 A 60 60 0 0 1 74.73 56.46 Z" fill="#0F2D52" />
        <path d="M 110 105 L 74.73 56.46 A 60 60 0 0 1 110 45 Z" fill="#F59E0B" />
        <rect x="200" y="54" width="14" height="14" rx="3" fill="#1D5FD1"/><text x="222" y="66" font-size="12" fill="#1E293B">Recenseáveis: 70% (70)</text>
        <rect x="200" y="84" width="14" height="14" rx="3" fill="#0F2D52"/><text x="222" y="96" font-size="12" fill="#1E293B">Lazer / Passatempo: 20% (20)</text>
        <rect x="200" y="114" width="14" height="14" rx="3" fill="#F59E0B"/><text x="222" y="126" font-size="12" fill="#1E293B">Excluídas (outros): 10% (10)</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 12,
    title: "Simulado 12",
    date: "20/12/2026",
    focus: "Simulação Oficial de Domingo: Atividades Excluídas, Pesque-Pague e Gráficos",
    texts: {
      T1: {
        title: "Nem tudo o que parece rural entra na mesma conta",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Ao percorrer uma estrada rural, o olhar desatento pode imaginar que toda propriedade cercada de árvores ou tanques de água faz parte da produção agropecuária. Na prática, porém, o campo abriga realidades muito diferentes entre si, que exigem critérios claros de separação.",
          "Um sítio utilizado apenas para descanso nos fins de semana, com algumas árvores frutíferas e animais de estimação, tem finalidade recreativa. Da mesma forma, instituições como hospitais, escolas profissionalizantes, conventos, hotéis-fazenda e estações experimentais possuem objetivos próprios e ficam fora do levantamento agropecuário.",
          "Por outro lado, atividades como o cultivo de hortaliças sem solo (hidroponia) mesmo dentro da cidade, a criação de abelhas para produção de mel ou um pesque-pague onde há criação e engorda de peixes integram plenamente a investigação.",
          "Aplicar essas distinções com segurança evita misturar lazer com produção e garante que as estatísticas retratem fielmente quem realmente cultiva, cria ou extrai recursos no país."
        ]
      },
      T2: {
        title: "Ler gráficos e tabelas com atenção aos detalhes",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Gráficos de barras e de setores são recursos visuais criados para resumir grandes quantidades de números de maneira rápida e organizada. Em segundos, permitem comparar categorias, identificar a maior parcela e perceber diferenças entre grupos.",
          "Ainda assim, a leitura apressada de um gráfico pode induzir a erro. É indispensável conferir o título, observar se os valores estão expressos em quantidades absolutas ou em porcentagens e verificar exatamente quais categorias estão sendo comparadas na pergunta.",
          "Quando se lê cada rótulo com calma antes de iniciar qualquer conta, a interpretação visual torna-se uma aliada segura."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o terceiro parágrafo do Texto I, inclui-se na investigação agropecuária",
        options: [
          "o cultivo de hortaliças sem solo (hidroponia) mesmo dentro da cidade, a criação de abelhas e o pesque-pague com criação e engorda de peixes.",
          "um sítio utilizado apenas para descanso nos fins de semana com animais de estimação.",
          "hotéis-fazenda e estações experimentais.",
          "hospitais, conventos e escolas profissionalizantes.",
          "qualquer propriedade cercada de árvores com finalidade exclusivamente recreativa."
        ],
        answer: 0,
        comment: "O terceiro parágrafo lista exatamente essas três atividades incluídas na investigação.",
        tip: "Localize no 3º parágrafo os três exemplos positivos citados pelo autor."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de apresentar atividades que integram plenamente a investigação agropecuária (parágrafo 3), o autor",
        options: [
          "conclui que aplicar essas distinções evita misturar lazer com produção e assegura estatísticas fiéis.",
          "afirma que áreas urbanas nunca possuem atividade agrícola.",
          "critica a criação de abelhas e o cultivo em hidroponia.",
          "descreve o funcionamento interno de hospitais e conventos.",
          "defende que todas as propriedades de fim de semana entrem na pesquisa."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto destacando a importância de não misturar lazer com produção.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No último parágrafo do Texto I, em \"Aplicar essas distinções com segurança evita misturar lazer com produção\", a expressão \"essas distinções\" retoma",
        options: [
          "os critérios de separação entre atividades excluídas/recreativas e atividades produtivas apresentados nos parágrafos anteriores.",
          "apenas os tanques de água vistos da estrada.",
          "os fins de semana de descanso.",
          "as cercas das propriedades rurais.",
          "os hotéis-fazenda e conventos."
        ],
        answer: 0,
        comment: "'Essas distinções' sintetiza as diferenças explicadas nos parágrafos 2 e 3.",
        tip: "'Essas distinções' retoma o conjunto de diferenciações exposto antes."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No primeiro parágrafo do Texto I, em \"Na prática, porém, o campo abriga realidades muito diferentes entre si\", o conectivo \"porém\" indica",
        options: [
          "oposição / contraste.",
          "adição.",
          "conclusão.",
          "causa.",
          "tempo."
        ],
        answer: 0,
        comment: "'Porém' contrapõe a impressão superficial ('olhar desatento') à realidade complexa do campo.",
        tip: "'Porém' = conjunção adversativa."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, o adjetivo \"recreativa\" (em \"tem finalidade recreativa\") tem sentido equivalente a",
        options: [
          "de lazer / passatempo.",
          "industrial.",
          "exportadora.",
          "obrigatória.",
          "experimental."
        ],
        answer: 0,
        comment: "Finalidade recreativa = voltada ao descanso, lazer e passatempo.",
        tip: "Recreativa = lazer, divertimento, passatempo."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "As atividades recreativas ficam à margem do levantamento agropecuário.",
          "O técnico foi à pé até o tanque de criação de peixes.",
          "Não houve referência à nenhuma instituição hospitalar.",
          "O formulário foi entregue à ele no posto.",
          "A entrevista começa à partir das oito horas."
        ],
        answer: 0,
        comment: "'À margem de' é locução prepositiva feminina com crase obrigatória. Não há crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Locuções prepositivas femininas ('à margem de', 'à beira de', 'à frente de') levam acento grave."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "O cultivo de hortaliças sem solo, integra a investigação.",
          "Ao percorrer uma estrada rural, o olhar desatento pode se enganar.",
          "Os hotéis-fazenda e estações experimentais, ficam fora da coleta.",
          "A criação de abelhas para mel, faz parte do levantamento.",
          "As estatísticas oficiais, retratam fielmente a produção."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola a oração temporal anteposta ('Ao percorrer uma estrada rural'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não use vírgula única entre sujeito e verbo."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem atividades produtivas mesmo dentro do perímetro urbano.",
          "Fazem muitos anos que aquele pesque-pague funciona ali.",
          "Houveram dúvidas sobre a inclusão de um hotel-fazenda.",
          "Falta critérios claros naquela observação superficial.",
          "Devem haver poucas estações experimentais na região."
        ],
        answer: 0,
        comment: "'Existem atividades produtivas' concorda com o sujeito plural. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam critérios'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, antes de fazer cálculos sobre um gráfico, é indispensável",
        options: [
          "conferir o título, observar se os valores são absolutos ou percentuais e verificar quais categorias são comparadas na pergunta.",
          "ignorar os rótulos e estimar os valores apenas pelo tamanho das cores.",
          "somar todas as porcentagens sem ler o enunciado.",
          "substituir o gráfico por um texto longo.",
          "descartar os valores expressos em quantidades absolutas."
        ],
        answer: 0,
        comment: "O segundo parágrafo enumera exatamente esses três cuidados de leitura de gráficos.",
        tip: "Busque a correspondência exata com o 2º parágrafo."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Ideia Central",
        textId: "T2",
        stem: "A ideia central do Texto II é que",
        options: [
          "a leitura atenta de títulos, unidades e rótulos torna os gráficos aliados seguros na interpretação de dados.",
          "gráficos de barras e de setores sempre induzem o leitor ao erro.",
          "números absolutos e porcentagens significam exatamente a mesma coisa.",
          "ler rótulos com calma atrasa a resolução de problemas.",
          "gráficos não servem para comparar grupos diferentes."
        ],
        answer: 0,
        comment: "Os três parágrafos mostram a utilidade dos gráficos e a importância da leitura atenta de seus elementos.",
        tip: "A síntese central une a utilidade dos gráficos com o cuidado na leitura."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Coesão e Articulação",
        textId: "T2",
        stem: "No segundo parágrafo do Texto II, a expressão inicial \"Ainda assim\" estabelece ideia de",
        options: [
          "ressalva / contraposição.",
          "causa.",
          "finalidade.",
          "conclusão.",
          "tempo passado."
        ],
        answer: 0,
        comment: "'Ainda assim' contrapõe a facilidade visual dos gráficos ao risco de erro por leitura apressada.",
        tip: "'Ainda assim' = ressalva."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "gráficos — título — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "rótulo — dêem — saude"
        ],
        answer: 0,
        comment: "'Gráficos' e 'título' são proparoxítonas; 'possível' é paroxítona em 'l'. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('gráficos', 'título') são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"O estudo começou _______ dez dias e trata _______ da leitura de gráficos.\"",
        options: [
          "há — acerca",
          "a — há cerca",
          "há — à cerca",
          "a — acerca",
          "há cerca — a cerca"
        ],
        answer: 0,
        comment: "'Há dez dias' = tempo passado; 'acerca da leitura' = sobre a leitura.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A atenção aos rótulos evita equívocos na interpretação.",
          "Os alunos assistiram a aula de estatística básica.",
          "Eles obedeceram todas as orientações da prova.",
          "O candidato preferiu chutar a resposta do que ler o gráfico.",
          "A equipe informou os participantes sobre o resultado."
        ],
        answer: 0,
        comment: "'Atenção aos rótulos' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos nomes e verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No primeiro parágrafo do Texto II, em \"recursos visuais criados para resumir grandes quantidades\", o vocábulo \"visuais\" classifica-se como",
        options: [
          "adjetivo.",
          "advérbio.",
          "substantivo.",
          "preposição.",
          "conjunção."
        ],
        answer: 0,
        comment: "'Visuais' qualifica o substantivo 'recursos', sendo um adjetivo.",
        tip: "Palavra que qualifica substantivo ('recursos visuais') = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Gráficos de Setores / Porcentagem",
        stem: `Com base no gráfico de classificação das 100 unidades visitadas: ${SVG_PIE_S12} a diferença entre o número de unidades recenseáveis e o total de unidades não recenseáveis (lazer + excluídas) é`,
        options: [
          "30 unidades.",
          "40 unidades.",
          "50 unidades.",
          "60 unidades.",
          "70 unidades."
        ],
        answer: 1,
        comment: "Recenseáveis = 70; Não recenseáveis = 20 + 10 = 30. Diferença: 70 - 30 = 40 unidades.",
        tip: "70 - (20 + 10) = 70 - 30 = 40."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "Em um pesque-pague com 400 peixes em tanques de engorda, 35% são tilápias, 45% são tambaquis e os demais são pacus. Quantos pacus há nesses tanques?",
        options: [
          "60.",
          "70.",
          "80.",
          "90.",
          "100."
        ],
        answer: 2,
        comment: "100% - (35% + 45%) = 20%. 20% de 400 = 0,20 × 400 = 80 pacus.",
        tip: "35% + 45% = 80% → sobram 20% de 400 = 80."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Um tanque de hidroponia consome 45 litros de solução nutritiva em 3 dias. Mantendo o consumo diário, quantos litros consumirá em 11 dias?",
        options: [
          "135 litros.",
          "150 litros.",
          "165 litros.",
          "180 litros.",
          "195 litros."
        ],
        answer: 2,
        comment: "45 / 3 = 15 litros/dia → 11 × 15 = 165 litros.",
        tip: "15 L por dia × 11 dias = 165 L."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De 480 kg de mel colhidos, 3/8 foram vendidos em potes pequenos e, do que sobrou, 2/5 foram vendidos em baldes. Quantos quilogramas restaram?",
        options: [
          "120 kg.",
          "150 kg.",
          "180 kg.",
          "200 kg.",
          "240 kg."
        ],
        answer: 2,
        comment: "Potes: 3/8 de 480 = 180 kg → sobram 300 kg. Baldes: 2/5 de 300 = 120 kg → restam 300 - 120 = 180 kg.",
        tip: "480 - 180 = 300 kg restantes; sobram 3/5 de 300 = 180 kg."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "A metade de um número somada a 17 é igual a 41. Qual é esse número?",
        options: [
          "36.",
          "42.",
          "48.",
          "54.",
          "58."
        ],
        answer: 2,
        comment: "x/2 + 17 = 41 → x/2 = 24 → x = 48.",
        tip: "41 - 17 = 24; 24 × 2 = 48."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Uma área de 5,6 km² corresponde, em hectares (1 km² = 100 ha), a",
        options: [
          "56 ha.",
          "560 ha.",
          "5.600 ha.",
          "56.000 ha.",
          "0,56 ha."
        ],
        answer: 1,
        comment: "5,6 × 100 = 560 ha.",
        tip: "Multiplique km² por 100 para achar hectares."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um viveiro escavado tem formato retangular de 28 m por 15 m. A área desse viveiro, em m², é",
        options: [
          "86 m².",
          "380 m².",
          "420 m².",
          "450 m².",
          "840 m²."
        ],
        answer: 2,
        comment: "28 × 15 = 14 × 30 = 420 m².",
        tip: "Metade de 28 (14) × dobro de 15 (30) = 420 m²."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um tanque de criação de peixes tem 10 m de comprimento, 4 m de largura e 1,5 m de profundidade. Quantos litros de água cabem nele (1 m³ = 1.000 L)?",
        options: [
          "40.000 litros.",
          "50.000 litros.",
          "60.000 litros.",
          "75.000 litros.",
          "80.000 litros."
        ],
        answer: 2,
        comment: "Volume = 10 × 4 × 1,5 = 60 m³ = 60.000 litros.",
        tip: "4 × 1,5 = 6; 6 × 10 = 60 m³ = 60.000 L."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um apicultor vendeu 16 potes de mel a R$ 28,00 cada. Quanto recebeu ao todo?",
        options: [
          "R$ 428,00.",
          "R$ 438,00.",
          "R$ 448,00.",
          "R$ 458,00.",
          "R$ 468,00."
        ],
        answer: 2,
        comment: "16 × 28 = 16 × (30 - 2) = 480 - 32 = R$ 448,00.",
        tip: "16 × 30 = 480; 480 - 32 = 448."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "As quantidades diárias de visitantes em um pesque-pague durante cinco dias foram: 30, 42, 26, 50 e 32. A média aritmética e a mediana desses valores são, respectivamente,",
        options: [
          "36 e 32.",
          "36 e 42.",
          "35 e 32.",
          "36 e 30.",
          "38 e 32."
        ],
        answer: 0,
        comment: "Soma = 30 + 42 + 26 + 50 + 32 = 180 → Média = 180 / 5 = 36. Ordem crescente: 26, 30, [32], 42, 50 → Mediana = 32.",
        tip: "Ordene: 26, 30, 32, 42, 50 → mediana = 32; média = 180 / 5 = 36."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em um mapa na escala 1:100.000, uma estrada rural mede 14 cm. Na realidade, essa estrada tem",
        options: [
          "1,4 km.",
          "7 km.",
          "14 km.",
          "28 km.",
          "140 km."
        ],
        answer: 2,
        comment: "Na escala 1:100.000, 1 cm = 1 km → 14 cm = 14 km.",
        tip: "1:100.000 → 1 cm no mapa = 1 km real."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Visualização Espacial",
        stem: "Um cubo tem área total das seis faces igual a 96 cm². Qual é a medida de cada aresta desse cubo?",
        options: [
          "2 cm.",
          "4 cm.",
          "6 cm.",
          "8 cm.",
          "16 cm."
        ],
        answer: 1,
        comment: "6 × a² = 96 → a² = 16 → a = 4 cm.",
        tip: "96 / 6 = 16 (área de 1 face) → √16 = 4 cm."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um tanque com 110 peixes, a razão entre tilápias e carpas é de 7 para 4. Quantas são as tilápias?",
        options: [
          "40.",
          "50.",
          "60.",
          "70.",
          "77."
        ],
        answer: 3,
        comment: "Total de partes = 7 + 4 = 11. Cada parte = 110 / 11 = 10. Tilápias = 7 × 10 = 70.",
        tip: "110 / 11 = 10 por parte → 7 × 10 = 70."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "MMC",
        stem: "Dois técnicos visitam uma propriedade periodicamente: um a cada 9 dias e outro a cada 12 dias. Se estiveram juntos hoje, daqui a quantos dias coincidirão novamente?",
        options: [
          "18 dias.",
          "24 dias.",
          "36 dias.",
          "48 dias.",
          "108 dias."
        ],
        answer: 2,
        comment: "MMC(9, 12) = 36 dias.",
        tip: "Múltiplos de 12: 12, 24, 36 (divisível por 9) → 36 dias."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Sistema do 1º Grau",
        stem: "Dois sacos de ração e três pacotes de sal mineral custam R$ 130,00. Um saco de ração e três pacotes de sal mineral custam R$ 85,00. Qual é o preço de um saco de ração?",
        options: [
          "R$ 35,00.",
          "R$ 40,00.",
          "R$ 45,00.",
          "R$ 50,00.",
          "R$ 55,00."
        ],
        answer: 2,
        comment: "(2r + 3s) - (r + 3s) = 130 - 85 → r = R$ 45,00.",
        tip: "A diferença de R$ 45,00 corresponde exatamente a 1 saco de ração."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Unidades Excluídas — Lista Oficial",
        stem: "De acordo com a página 54 da apostila, são excluídos da investigação do 12º Censo Agropecuário:",
        options: [
          "animais domésticos de estimação (cães, gatos, pássaros), animais de laboratório/vacinas, estações experimentais, hortos, hotéis-fazenda, conventos, hospitais, escolas profissionalizantes e prisões.",
          "sítios de subsistência familiar e assentamentos rurais.",
          "cultivo comercial de hortaliças em hidroponia.",
          "criação de abelhas para produção de mel.",
          "lavouras permanentes de café e laranja."
        ],
        answer: 0,
        comment: "Lista exata das exclusões apresentadas na página 54.",
        tip: "Memorize o bloco de exclusões da p. 54."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Pesque-Pague — Critério de Inclusão",
        stem: "Conforme a página 56, o pesque-pague é considerado estabelecimento agropecuário",
        options: [
          "se houver criação e engorda de peixes no local (mas não se houver apenas compra de peixes já criados).",
          "mesmo quando apenas compra peixes já criados sem criação nem engorda.",
          "nunca, pois é considerado hotel-fazenda.",
          "apenas se tiver mais de 500 hectares.",
          "somente em áreas urbanas."
        ],
        answer: 0,
        comment: "Pesque-pague entra se houver criação e engorda de peixes (p. 56).",
        tip: "Pesque-pague: criação + engorda = recenseia; só compra de peixe criado = não."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Hidroponia e Localização Urbana",
        stem: "Sobre o cultivo em hidroponia e a localização de estabelecimentos agropecuários (p. 55–56),",
        options: [
          "a hidroponia é recenseável, e um estabelecimento agropecuário pode estar situado tanto em área rural quanto em área urbana.",
          "a hidroponia é excluída por não usar solo.",
          "nenhum estabelecimento em área urbana pode ser recenseado.",
          "apenas grandes fazendas rurais são recenseadas.",
          "hidroponia só entra se tiver criação de gado junto."
        ],
        answer: 0,
        comment: "Hidroponia é citada expressamente na p. 56 e o conceito independe de estar em área rural ou urbana (p. 55).",
        tip: "Hidroponia = sim; área urbana = também pode ter estabelecimento agropecuário."
      },
      {
        num: 34,
        subject: "Conhecimentos Técnicos",
        topic: "Subsistência vs. Lazer",
        stem: "Uma casa rural tem um pequeno pomar e cria galinhas exclusivamente para lazer e passatempo da família, sem objetivo de subsistência vital nem de venda/troca (p. 53–54). Esse local",
        options: [
          "não é considerado estabelecimento agropecuário recenseável.",
          "deve ser recenseado como estabelecimento comercial.",
          "deve ser classificado como indústria.",
          "deve ser registrado como agrovila.",
          "entra como produtor sem área."
        ],
        answer: 0,
        comment: "Lazer, passatempo ou deleite não configuram estabelecimento agropecuário (p. 53–54).",
        tip: "Lazer / passatempo / deleite = NÃO recenseável."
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
        comment: "Data = 31/12/2026; Período = 01/01/2026 a 31/12/2026 (p. 51).",
        tip: "Data: 31/12/2026 | Período: 01/01/2026 a 31/12/2026."
      },
      {
        num: 36,
        subject: "Conhecimentos Técnicos",
        topic: "Produtores sem Área",
        stem: "Um criador que mantém animais em beira de estrada ou um apicultor que instala colmeias em matas de terceiros sem possuir terra própria (p. 57)",
        options: [
          "é recenseado como produtor sem área e responde ao questionário.",
          "é excluído do censo.",
          "é classificado como hotel-fazenda.",
          "é considerado massa d'água.",
          "não tem sua produção registrada."
        ],
        answer: 0,
        comment: "São exemplos clássicos de produtores sem área na página 57.",
        tip: "Produtor sem área responde ao questionário normalmente."
      },
      {
        num: 37,
        subject: "Conhecimentos Técnicos",
        topic: "Boitel e Indústrias",
        stem: "De acordo com a página 59, no confinamento de gado (boitel),",
        options: [
          "o boitel só é estabelecimento se tiver animais próprios ou outra atividade agropecuária, e os animais de terceiros são computados nos estabelecimentos de seus respectivos proprietários.",
          "todos os animais de terceiros são registrados como próprios do boitel.",
          "animais de terceiros não são computados em nenhum estabelecimento.",
          "o boitel é sempre excluído.",
          "o boitel é classificado como lavoura temporária."
        ],
        answer: 0,
        comment: "Regra exata da página 59.",
        tip: "Boitel: animais de terceiros vão para o dono."
      },
      {
        num: 38,
        subject: "Conhecimentos Técnicos",
        topic: "Propriedade Rural vs. Estabelecimento",
        stem: "Segundo a página 60, propriedade rural e estabelecimento agropecuário",
        options: [
          "não são a mesma coisa: uma propriedade pode abrigar mais de um estabelecimento (produtores distintos com produção própria) e mais de uma propriedade pode formar um único estabelecimento.",
          "são sempre sinônimos obrigatórios.",
          "nunca se relacionam.",
          "exigem escritura pública emitida em 2026.",
          "existem apenas fora de áreas urbanas."
        ],
        answer: 0,
        comment: "Página 60.",
        tip: "Propriedade ≠ Estabelecimento."
      },
      {
        num: 39,
        subject: "Conhecimentos Técnicos",
        topic: "Critério da Sede vs. Maior Parte das Terras",
        stem: "Um estabelecimento contínuo estende-se por dois municípios e NÃO possui Sede. Onde ele será recenseado (p. 61)?",
        options: [
          "No município onde está localizada a maior parte de suas terras.",
          "Em ambos os municípios simultaneamente.",
          "Em nenhum município.",
          "Na capital do estado.",
          "No município de menor população."
        ],
        answer: 0,
        comment: "Sem Sede, vale o município onde está a maior parte das terras (p. 61).",
        tip: "Com Sede → Sede | Sem Sede → Maior parte das terras."
      },
      {
        num: 40,
        subject: "Conhecimentos Técnicos",
        topic: "Áreas Não Contínuas",
        stem: "Rios, estradas ou ferrovias que cortam as terras de um estabelecimento (p. 62)",
        options: [
          "não caracterizam descontinuidade da área.",
          "dividem automaticamente o estabelecimento em dois.",
          "impedem o recenseamento.",
          "transformam a área em produtor sem área.",
          "obrigam a preencher dois questionários."
        ],
        answer: 0,
        comment: "Rios, estradas e ferrovias não geram descontinuidade (p. 62).",
        tip: "Rio/estrada/ferrovia não divide área contínua."
      },
      {
        num: 41,
        subject: "Conhecimentos Técnicos",
        topic: "Sucessão, Partilha e Litígio",
        stem: "Em caso de partilha com consenso entre os herdeiros (p. 65), o imóvel deve ser recenseado como",
        options: [
          "um único estabelecimento (com dados prestados por inventariante, representante legal ou condômino responsável).",
          "tantos estabelecimentos quantos forem os herdeiros.",
          "unidade não recenseável.",
          "produtor sem área.",
          "hotel-fazenda."
        ],
        answer: 0,
        comment: "Partilha com consenso = 1 estabelecimento (p. 65).",
        tip: "Consenso = 1 | Exploração separada por herdeiro = separados | Litígio = responsável econômico."
      },
      {
        num: 42,
        subject: "Conhecimentos Técnicos",
        topic: "Estabelecimento Sem Produção",
        stem: "Um estabelecimento sem produção em 2026 por ter apenas pés novos ou por perda climática (p. 65–66) deve",
        options: [
          "ser recenseado normalmente, registrando o motivo no campo Observações do DMC.",
          "ser excluído da lista prévia.",
          "ser registrado como lazer.",
          "ser ignorado.",
          "ter produção inventada."
        ],
        answer: 0,
        comment: "Recenseia-se e anota-se o motivo em Observações do DMC (p. 66).",
        tip: "Pés novos ou perda climática = recenseia + Observações no DMC."
      },
      {
        num: 43,
        subject: "Conhecimentos Técnicos",
        topic: "Exploração Comunitária",
        stem: "Na exploração comunitária (p. 66), quando cada família decide individualmente o que plantar e o destino de sua produção, preenche-se",
        options: [
          "um questionário para cada família.",
          "apenas um questionário para toda a comunidade.",
          "nenhum questionário.",
          "um questionário por hectare.",
          "dois questionários por morador."
        ],
        answer: 0,
        comment: "Produção individual por família = um questionário para cada família (p. 66).",
        tip: "Coletiva = 1 | Individual = 1 por família."
      },
      {
        num: 44,
        subject: "Conhecimentos Técnicos",
        topic: "Estrutura Censitária — Temporários",
        stem: "Pertencem à estrutura temporária do 12º Censo Agropecuário (p. 12–13):",
        options: [
          "CNQ, CEQ e Postos Censitários.",
          "Sede e Superintendências Estaduais (SES).",
          "Diretoria de Pesquisas (DPE) e DGC.",
          "Presidência do IBGE e Agências municipais.",
          "COAGRO e SES."
        ],
        answer: 0,
        comment: "CNQ, CEQ e Postos Censitários compõem a estrutura temporária (p. 12–13).",
        tip: "Temporários = CNQ + CEQ + Postos Censitários."
      },
      {
        num: 45,
        subject: "Conhecimentos Técnicos",
        topic: "Hierarquia no Posto Censitário",
        stem: "No Posto Censitário, o supervisor imediato do Recenseador em campo é o (p. 17)",
        options: [
          "Agente Censitário Supervisor (ACS).",
          "Assistente Operacional Regional (AOR).",
          "Agente Censitário de Informática (ACI).",
          "Agente Censitário Administrativo (ACA).",
          "Analista Nacional."
        ],
        answer: 0,
        comment: "O ACS supervisiona diretamente os Recenseadores (p. 17).",
        tip: "Recenseador → ACS → ACR → AOR."
      },
      {
        num: 46,
        subject: "Conhecimentos Técnicos",
        topic: "Descritivo do Setor — 5 Partes",
        stem: "As 5 partes do Descritivo do Setor Censitário (p. 28) são:",
        options: [
          "Ponto Inicial e Ponto Final; Limites; Setores a serem excluídos; Estruturas territoriais não setorizadas; e Acessibilidade e Observações.",
          "Mapa; Escala; Legenda; Norte; e Sul.",
          "UF; Município; Distrito; Subdistrito; e Setor.",
          "Logradouro; Localidade; CEP; Número; e Complemento.",
          "Latitude; Longitude; Altitude; Clima; e Solo."
        ],
        answer: 0,
        comment: "As 5 partes exatas da página 28.",
        tip: "5 partes do Descritivo (p. 28)."
      },
      {
        num: 47,
        subject: "Conhecimentos Técnicos",
        topic: "Limites — Perímetro Inalterável",
        stem: "Em hipótese alguma o Recenseador pode alterar o perímetro do setor censitário (p. 30). Se encontrar divergência no terreno, deve",
        options: [
          "comunicar imediatamente a supervisão.",
          "redesenhar o mapa por conta própria.",
          "invadir o setor vizinho.",
          "excluir o setor.",
          "apagar o DMC."
        ],
        answer: 0,
        comment: "Comunica-se imediatamente a supervisão (p. 30).",
        tip: "Perímetro inalterável + avisa supervisão."
      },
      {
        num: 48,
        subject: "Conhecimentos Técnicos",
        topic: "Divisão Político-Administrativa",
        stem: "Segundo a apostila (p. 32–33), os municípios são criados/alterados por __________, e os distritos são criados por __________.",
        options: [
          "lei estadual — legislação municipal.",
          "lei municipal — lei federal.",
          "decreto do IBGE — portaria do posto.",
          "lei federal — decreto estadual.",
          "acordo comunitário — lei estadual."
        ],
        answer: 0,
        comment: "Municípios = lei estadual; Distritos = legislação municipal (p. 32–33).",
        tip: "Município = lei estadual | Distrito = lei municipal."
      },
      {
        num: 49,
        subject: "Conhecimentos Técnicos",
        topic: "Geocódigo",
        stem: "No geocódigo do setor censitário (p. 34), a ordem dos blocos numéricos vai",
        options: [
          "do maior para o menor: Estado, Município, Distrito, Subdistrito e Setor.",
          "do menor para o maior: Setor, Subdistrito, Distrito, Município e Estado.",
          "aleatoriamente conforme o tamanho do município.",
          "apenas com Município e Setor.",
          "apenas com CEP e UF."
        ],
        answer: 0,
        comment: "UF → Município → Distrito → Subdistrito → Setor (p. 34).",
        tip: "Do maior para o menor: UF → Mun → Dist → Subdist → Setor."
      },
      {
        num: 50,
        subject: "Conhecimentos Técnicos",
        topic: "Situação e Tipos Especiais",
        stem: "No quadro de classificação por situação (p. 36), o aglomerado rural tem domicílios distantes entre si não mais que 50 metros e separados de cidades e vilas por",
        options: [
          "mais de 1 km.",
          "menos de 100 metros.",
          "menos de 500 metros.",
          "exatamente 50 metros.",
          "zero metro."
        ],
        answer: 0,
        comment: "<= 50 m entre casas e > 1 km da franja urbana (p. 36).",
        tip: "Aglomerado rural: <= 50 m e > 1 km."
      },
      {
        num: 51,
        subject: "Conhecimentos Técnicos",
        topic: "PCTs e AIOs",
        stem: "A consulta prévia às lideranças de Povos e Comunidades Tradicionais antes do trabalho de campo (p. 41–42) respalda-se na",
        options: [
          "Convenção nº 169 da OIT.",
          "Tabela de Conversão Agrária.",
          "Lei de Trânsito.",
          "Norma de Edificações.",
          "Portaria de Pesque-Pague."
        ],
        answer: 0,
        comment: "Convenção 169 da OIT (p. 41–42).",
        tip: "Consulta prévia = Convenção 169 da OIT."
      },
      {
        num: 52,
        subject: "Conhecimentos Técnicos",
        topic: "Endereço CNEFE — 7 Componentes",
        stem: "Qual componente NÃO pertence ao endereço no padrão CNEFE (p. 43)?",
        options: [
          "Nome completo do proprietário.",
          "Logradouro.",
          "Localidade.",
          "Ponto de referência.",
          "Coordenadas geográficas."
        ],
        answer: 0,
        comment: "Nome de pessoa é proibido pelo sigilo estatístico (p. 43 e 47).",
        tip: "Nunca coloque nome de pessoa no endereço."
      },
      {
        num: 53,
        subject: "Conhecimentos Técnicos",
        topic: "Coordenadas Geográficas",
        stem: "Em áreas rurais, a captura de coordenadas geográficas (p. 49–50) deve ser realizada manualmente, preferencialmente",
        options: [
          "na entrada da sede do estabelecimento.",
          "na praça central da capital.",
          "dentro do ônibus em movimento.",
          "no escritório da prefeitura.",
          "fora do município."
        ],
        answer: 0,
        comment: "Preferencialmente na entrada da sede do estabelecimento (p. 50).",
        tip: "Entrada da sede = local preferencial."
      },
      {
        num: 54,
        subject: "Conhecimentos Técnicos",
        topic: "CONCEITOS: Agropecuário, Florestal e Aquícola",
        stem: "A criação e multiplicação de plantas e animais cujo ciclo de vida natural ocorre total ou parcialmente em meio aquático (p. 7) denomina-se atividade",
        options: [
          "aquícola.",
          "florestal.",
          "industrial.",
          "urbana.",
          "extrativa mineral."
        ],
        answer: 0,
        comment: "Definição literal de atividade aquícola na página 7.",
        tip: "Meio aquático = atividade aquícola."
      },
      {
        num: 55,
        subject: "Conhecimentos Técnicos",
        topic: "Histórico dos Censos Agropecuários",
        stem: "O 12º Censo Agropecuário, Florestal e Aquícola terá coleta em __________, com referência ao ano de __________ (p. 9).",
        options: [
          "2027 — 2026.",
          "2026 — 2025.",
          "2027 — 2027.",
          "2028 — 2027.",
          "2026 — 2026."
        ],
        answer: 0,
        comment: "Coleta em 2027, referência 2026 (p. 9).",
        tip: "Coleta 2027 | Referência 2026."
      },
      {
        num: 56,
        subject: "Conhecimentos Técnicos",
        topic: "SIGC e Qualidade",
        stem: "O acompanhamento de indicadores e alertas de desempenho da coleta pelos supervisores é realizado no (p. 15 e 17)",
        options: [
          "SIGC.",
          "Pronaf.",
          "MME.",
          "CNEFE.",
          "ILPI."
        ],
        answer: 0,
        comment: "SIGC = Sistema de Indicadores de Desempenho (p. 15 e 17).",
        tip: "SIGC = indicadores e alertas."
      },
      {
        num: 57,
        subject: "Conhecimentos Técnicos",
        topic: "Verso do Mapa do Setor",
        stem: "No verso do Mapa do Setor Censitário (p. 20) encontra-se",
        options: [
          "a descrição dos limites do setor.",
          "a lista de eleitores.",
          "o gabarito da prova.",
          "o orçamento estadual.",
          "o mapa de outros países."
        ],
        answer: 0,
        comment: "Verso do Mapa do Setor = descrição dos limites do setor (p. 20).",
        tip: "Verso do Mapa = descrição dos limites."
      },
      {
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Estruturas Não Setorizadas",
        stem: "Aglomerados rurais ou localidades indígenas não setorizadas mencionados no Descritivo do Setor (p. 31)",
        options: [
          "devem ser recenseados normalmente dentro do setor, com atenção especial ao acesso e à abordagem.",
          "não devem ser recenseados.",
          "pertencem a outro município.",
          "são setores a serem excluídos.",
          "dispensam o DMC."
        ],
        answer: 0,
        comment: "Estruturas não setorizadas são recenseadas normalmente no setor (p. 31).",
        tip: "Não setorizado = coleta normalmente."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "ILPI e IACA",
        stem: "Nos tipos especiais de setores censitários (p. 37–38), ILPI e IACA referem-se, respectivamente, a instituições para",
        options: [
          "idosos e crianças/adolescentes.",
          "presos e militares.",
          "indígenas e quilombolas.",
          "agricultores e pescadores.",
          "estudantes e professores."
        ],
        answer: 0,
        comment: "ILPI = Idosos; IACA = Crianças e Adolescentes (p. 37–38).",
        tip: "ILPI = Idosos | IACA = Crianças/Adolescentes."
      },
      {
        num: 60,
        subject: "Conhecimentos Técnicos",
        topic: "Lavoura Temporária vs. Permanente",
        stem: "Culturas como milho, feijão, arroz e soja classificam-se como __________, enquanto café, laranja e uva classificam-se como __________ (p. 55–56).",
        options: [
          "lavoura temporária — lavoura permanente.",
          "lavoura permanente — lavoura temporária.",
          "hidroponia — aquicultura.",
          "extrativismo — boitel.",
          "subsistência — lazer."
        ],
        answer: 0,
        comment: "Milho/feijão/arroz/soja = temporária; café/laranja/uva = permanente (p. 55–56).",
        tip: "Temporária = replanta; Permanente = dura anos."
      }
    ]
  });
})();
