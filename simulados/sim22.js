/**
 * AProve — Simulado 22 Completo (30/12/2026)
 * IBGE Recenseador • 12º Censo Agropecuário, Florestal e Aquícola
 * Banca: Fundação Cesgranrio • Nível Fundamental
 * 60 questões inéditas e comentadas (15 LP + 15 MAT + 30 TEC)
 */
(function () {
  if (typeof window.registrarSimulado !== "function") return;

  const SVG_BAR_S22 = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 460 205" width="100%" role="img" aria-label="Elementos identificados na imagem de satélite por setor">
        <text x="230" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#0F2D52">Construções Identificadas na Imagem de Satélite</text>
        <line x1="54" y1="168" x2="430" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="54" y1="35" x2="54" y2="168" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="46" y="172" text-anchor="end" font-size="11" fill="#64748B">0</text>
        <text x="46" y="112" text-anchor="end" font-size="11" fill="#64748B">20</text>
        <text x="46" y="52" text-anchor="end" font-size="11" fill="#64748B">40</text>
        <rect x="86" y="78" width="52" height="90" rx="4" fill="#1D5FD1"/><text x="112" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">30</text><text x="112" y="186" text-anchor="middle" font-size="11" fill="#334155">Sedes</text>
        <rect x="176" y="108" width="52" height="60" rx="4" fill="#0F2D52"/><text x="202" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">20</text><text x="202" y="186" text-anchor="middle" font-size="11" fill="#334155">Galpões</text>
        <rect x="266" y="93" width="52" height="75" rx="4" fill="#1D5FD1"/><text x="292" y="87" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">25</text><text x="292" y="186" text-anchor="middle" font-size="11" fill="#334155">Tanques</text>
        <rect x="356" y="123" width="52" height="45" rx="4" fill="#10B981"/><text x="382" y="117" text-anchor="middle" font-size="11" font-weight="700" fill="#0F2D52">15</text><text x="382" y="186" text-anchor="middle" font-size="11" fill="#334155">Silos</text>
      </svg>
    </div>
  `;

  window.registrarSimulado({
    id: 22,
    title: "Simulado 22",
    date: "30/12/2026",
    focus: "Imagem de Satélite (FTLC), Legenda e Escala Gráfica + Conjunções",
    texts: {
      T1: {
        title: "Enxergar o terreno do alto antes de colocar o pé na estrada",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "As imagens captadas por satélites transformaram a maneira como se observa o espaço rural. Vistas do alto, estradas de terra aparecem como faixas claras sinuosas, açudes destacam-se como manchas escuras de contorno definido e galpões surgem como retângulos maiores ao lado das residências.",
          "Para interpretar corretamente essas imagens durante o trabalho de campo, o observador combina quatro pistas visuais: a forma dos objetos, o tamanho relativo entre eles, a localização próxima a vias ou rios e as cores da vegetação ou do solo.",
          "Contudo, a imagem de satélite é apenas uma fotografia captada em data anterior. Uma construção nova pode ter surgido depois do registro orbital, assim como uma copa de árvore densa pode encobrir uma casa pequena.",
          "Por isso, combinar a leitura da imagem com a verificação presencial no terreno garante que nenhuma unidade deixe de ser visitada."
        ]
      },
      T2: {
        title: "Conjunções: as pontes de sentido entre as orações",
        source: "Texto inédito elaborado no padrão Fundação Cesgranrio — AProve.",
        paragraphs: [
          "Quando unimos duas ideias em uma frase, a conjunção escolhida orienta o leitor sobre o tipo de relação existente entre elas. Trocar um conectivo por outro pode inverter completamente o sentido pretendido.",
          "Conectivos como 'embora' e 'ainda que' indicam concessão, admitindo um fato contrário sem impedir a conclusão principal. Já 'portanto' e 'logo' apontam consequência ou fechamento lógico, enquanto 'para que' expressa finalidade.",
          "Reconhecer o valor semântico dessas palavras é indispensável tanto para interpretar textos quanto para reescrever frases sem alterar seu sentido original."
        ]
      }
    },
    questions: [
      {
        num: 1,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T1",
        stem: "De acordo com o terceiro parágrafo do Texto I, a imagem de satélite não substitui a verificação presencial no terreno porque",
        options: [
          "foi captada em data anterior, podendo haver construções novas posteriores ou casas encobertas por copas de árvores.",
          "não permite distinguir estradas de terra nem açudes.",
          "mostra apenas áreas urbanas de alta densidade.",
          "apaga a localização de rios e vias principais.",
          "não apresenta diferenças de cor entre vegetação e solo."
        ],
        answer: 0,
        comment: "O terceiro parágrafo explica que construções novas podem surgir após o registro e copas de árvores podem encobrir casas pequenas.",
        tip: "Localize no 3º parágrafo as duas limitações da imagem orbital."
      },
      {
        num: 2,
        subject: "Língua Portuguesa",
        topic: "Ordem das Ideias",
        textId: "T1",
        stem: "De acordo com a ordem das ideias do Texto I, depois de apontar que uma construção nova pode surgir depois do registro orbital ou uma árvore encobrir uma casa (parágrafo 3), o autor",
        options: [
          "conclui que combinar a leitura da imagem com a verificação presencial garante que nenhuma unidade deixe de ser visitada.",
          "afirma que as imagens de satélite são inúteis no trabalho rural.",
          "critica o uso de mapas e fotografias aéreas.",
          "descreve a altura exata dos satélites em órbita.",
          "nega que galpões sejam maiores que residências."
        ],
        answer: 0,
        comment: "O quarto parágrafo encerra o texto apontando a complementaridade entre imagem e visita presencial.",
        tip: "Leia o 4º parágrafo logo após o 3º."
      },
      {
        num: 3,
        subject: "Língua Portuguesa",
        topic: "Coesão Referencial",
        textId: "T1",
        stem: "No segundo parágrafo do Texto I, em \"Para interpretar corretamente essas imagens\", a expressão \"essas imagens\" retoma",
        options: [
          "\"As imagens captadas por satélites\", mencionadas no início do primeiro parágrafo.",
          "apenas os açudes e as estradas de terra.",
          "as copas densas das árvores.",
          "as visitas presenciais no terreno.",
          "as residências pequenas."
        ],
        answer: 0,
        comment: "'Essas imagens' retoma o referente central do primeiro parágrafo.",
        tip: "'Essas' aponta para o sujeito do parágrafo anterior."
      },
      {
        num: 4,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T1",
        stem: "No terceiro parágrafo do Texto I, o vocábulo inicial \"Contudo\" estabelece ideia de",
        options: [
          "oposição / ressalva.",
          "causa.",
          "finalidade.",
          "conclusão.",
          "tempo passado."
        ],
        answer: 0,
        comment: "'Contudo' é conjunção adversativa, contrapondo a utilidade das pistas visuais às limitações temporais/visuais da foto orbital.",
        tip: "'Contudo' = mas, porém, todavia (adversativa)."
      },
      {
        num: 5,
        subject: "Língua Portuguesa",
        topic: "Sinônimos no Contexto",
        textId: "T1",
        stem: "No primeiro parágrafo do Texto I, o adjetivo \"sinuosas\" (em \"faixas claras sinuosas\") tem sentido equivalente a",
        options: [
          "cheias de curvas / tortuosas.",
          "totalmente retas.",
          "subterrâneas.",
          "invisíveis.",
          "inundadas."
        ],
        answer: 0,
        comment: "'Sinuosas' significa que fazem curvas ou voltas (como estradas acompanhando o relevo).",
        tip: "Sinuoso = com curvas (oposto de retilíneo)."
      },
      {
        num: 6,
        subject: "Língua Portuguesa",
        topic: "Conjunções e Reescrita",
        textId: "T2",
        stem: "Na frase \"Embora a imagem de satélite ajude muito, a visita presencial é indispensável\", o conectivo \"Embora\" pode ser substituído, sem alteração de sentido, por",
        options: [
          "Ainda que.",
          "Portanto.",
          "Porque.",
          "Para que.",
          "Logo."
        ],
        answer: 0,
        comment: "'Embora' e 'Ainda que' são conjunções concessivas intercambiáveis (mantendo o verbo no subjuntivo).",
        tip: "Concessivas equivalentes: embora, ainda que, mesmo que, posto que."
      },
      {
        num: 7,
        subject: "Língua Portuguesa",
        topic: "Conjunções",
        textId: "T2",
        stem: "De acordo com o segundo parágrafo do Texto II, os conectivos \"portanto\" e \"logo\" expressam relação semântica de",
        options: [
          "consequência / fechamento lógico (conclusão).",
          "concessão.",
          "finalidade.",
          "tempo passado.",
          "comparação de inferioridade."
        ],
        answer: 0,
        comment: "O segundo parágrafo afirma literalmente que 'portanto' e 'logo' apontam consequência ou fechamento lógico.",
        tip: "'Portanto', 'logo', 'assim' e 'por isso' = conclusão."
      },
      {
        num: 8,
        subject: "Língua Portuguesa",
        topic: "Crase",
        textId: "T1",
        stem: "Assinale a alternativa em que o acento grave indicativo de crase está empregado de acordo com a norma-padrão.",
        options: [
          "O observador alia a leitura da imagem à verificação presencial no campo.",
          "Os agentes caminharam à pé pela estrada sinuosa.",
          "Não houve dúvida quanto à nenhuma construção nova.",
          "O mapa foi entregue à ele no posto.",
          "A coleta começa à partir de segunda-feira."
        ],
        answer: 0,
        comment: "'Alia... à verificação' une preposição 'a' + artigo feminino 'a' ('a verificação'). Não ocorre crase antes de 'pé', 'nenhuma', pronome 'ele' nem em 'a partir de'.",
        tip: "Teste masculino: 'alia... ao exame presencial' → no feminino, 'à verificação presencial'."
      },
      {
        num: 9,
        subject: "Língua Portuguesa",
        topic: "Uso da Vírgula",
        textId: "T1",
        stem: "De acordo com a norma-padrão de pontuação, o emprego da vírgula está correto em:",
        options: [
          "As imagens captadas por satélites, transformaram a observação do campo.",
          "Vistas do alto, estradas de terra aparecem como faixas claras sinuosas.",
          "Os galpões rurais, surgem como retângulos maiores ao lado das casas.",
          "A verificação presencial no terreno, garante a cobertura completa.",
          "As quatro pistas visuais, orientam a leitura da imagem."
        ],
        answer: 1,
        comment: "Na alternativa B, a vírgula isola a oração reduzida de particípio anteposta ('Vistas do alto'). Nas demais, separa indevidamente sujeito de verbo.",
        tip: "Não separe sujeito e verbo com vírgula."
      },
      {
        num: 10,
        subject: "Língua Portuguesa",
        topic: "Concordância Verbal",
        textId: "T1",
        stem: "Assinale a alternativa em que a concordância verbal atende à norma-padrão.",
        options: [
          "Existem quatro pistas visuais que auxiliam na leitura da imagem orbital.",
          "Fazem muitos meses que aquela imagem de satélite foi registrada.",
          "Houveram dúvidas sobre uma construção encoberta por árvores.",
          "Falta referências claras naquele trecho da foto.",
          "Devem haver poucas casas novas nessa parcela."
        ],
        answer: 0,
        comment: "'Existem quatro pistas' concorda com o sujeito plural. 'Fazer' (tempo) e 'haver' (= existir, inclusive em 'devem haver' → 'deve haver') ficam no singular; em D, 'faltam referências'.",
        tip: "'Existir' concorda no plural; 'haver' impessoal fica no singular."
      },
      {
        num: 11,
        subject: "Língua Portuguesa",
        topic: "Compreensão de Texto",
        textId: "T2",
        stem: "Segundo o primeiro parágrafo do Texto II, trocar um conectivo por outro sem atenção pode",
        options: [
          "inverter completamente o sentido pretendido na frase.",
          "melhorar automaticamente a clareza de qualquer texto.",
          "eliminar a necessidade de ler os parágrafos seguintes.",
          "transformar todas as frases em perguntas diretas.",
          "dispensar o uso de verbos na oração."
        ],
        answer: 0,
        comment: "O primeiro parágrafo afirma literalmente que trocar um conectivo por outro pode inverter completamente o sentido pretendido.",
        tip: "Localize no 1º parágrafo o risco da troca inadequada de conectivos."
      },
      {
        num: 12,
        subject: "Língua Portuguesa",
        topic: "Acentuação Gráfica",
        textId: "T2",
        stem: "Assinale a alternativa em que todas as palavras estão acentuadas corretamente conforme a norma-padrão vigente.",
        options: [
          "semântico — lógico — possível",
          "número — vôo — prática",
          "média — idéia — técnico",
          "público — crêem — órgão",
          "satélite — dêem — saude"
        ],
        answer: 0,
        comment: "'Semântico' e 'lógico' são proparoxítonas; 'possível' é paroxítona em 'l'. Nas demais há acento abolido ('vôo', 'idéia', 'crêem', 'dêem') ou falta de acento ('saúde').",
        tip: "Proparoxítonas ('semântico', 'lógico') são sempre acentuadas."
      },
      {
        num: 13,
        subject: "Língua Portuguesa",
        topic: "Ortografia e Parônimos",
        textId: "T2",
        stem: "Assinale a alternativa que preenche corretamente as lacunas: \"A aula começou _______ vinte minutos e trata _______ conjunções subordinativas.\"",
        options: [
          "há — acerca das",
          "a — há cerca das",
          "há — à cerca das",
          "a — acerca das",
          "há cerca — a cerca das"
        ],
        answer: 0,
        comment: "'Há vinte minutos' = tempo passado; 'acerca das conjunções' = sobre as conjunções.",
        tip: "'Há' (tempo passado) + 'acerca de' (sobre)."
      },
      {
        num: 14,
        subject: "Língua Portuguesa",
        topic: "Regência Verbal e Nominal",
        textId: "T2",
        stem: "Está de acordo com a norma-padrão a frase:",
        options: [
          "A conjunção escolhida orienta o leitor na compreensão da frase.",
          "Os alunos assistiram a palestra sobre conectivos.",
          "Eles obedeceram todas as regras de reescrita.",
          "O candidato preferiu adivinhar a resposta do que reler o período.",
          "A equipe informou os colegas sobre o gabarito."
        ],
        answer: 0,
        comment: "'Orienta o leitor na compreensão' está correto. 'Assistir' (= comparecer) e 'obedecer' pedem 'a'; 'preferir' pede 'a' (sem 'do que'); 'informar' rege objeto direto (pessoa) e indireto ('sobre/de').",
        tip: "Verifique sempre a preposição exigida pelos verbos."
      },
      {
        num: 15,
        subject: "Língua Portuguesa",
        topic: "Classes de Palavras",
        textId: "T2",
        stem: "No último parágrafo do Texto II, em \"alterar seu sentido original\", os vocábulos \"seu\" e \"original\" classificam-se, respectivamente, como",
        options: [
          "pronome possessivo e adjetivo.",
          "artigo definido e advérbio.",
          "preposição e substantivo.",
          "conjunção e verbo.",
          "numeral e pronome."
        ],
        answer: 0,
        comment: "'Seu' é pronome possessivo e 'original' qualifica 'sentido', sendo um adjetivo.",
        tip: "'Seu' = pronome possessivo; 'original' = adjetivo."
      },
      {
        num: 16,
        subject: "Matemática",
        topic: "Escala Cartográfica",
        stem: "Em uma carta na escala 1:25.000, um galpão e a sede da fazenda estão separados por 8 cm no desenho. Qual é a distância real entre eles, em quilômetros?",
        options: [
          "0,2 km.",
          "2,0 km.",
          "4,0 km.",
          "8,0 km.",
          "20 km."
        ],
        answer: 1,
        comment: "8 × 25.000 = 200.000 cm = 2.000 m = 2,0 km.",
        tip: "Na escala 1:25.000, 4 cm = 1 km → 8 cm = 2 km."
      },
      {
        num: 17,
        subject: "Matemática",
        topic: "Escala Gráfica",
        stem: "Na escala gráfica de um mapa, um segmento de 2 cm representa 5 km na realidade. Se a distância entre duas estradas no mapa mede 7,4 cm, qual é a distância real correspondente?",
        options: [
          "14,8 km.",
          "16,5 km.",
          "18,5 km.",
          "21,0 km.",
          "37,0 km."
        ],
        answer: 2,
        comment: "2 cm = 5 km → 1 cm = 2,5 km. Para 7,4 cm: 7,4 × 2,5 = 18,5 km.",
        tip: "1 cm = 2,5 km → 7,4 × 2,5 = 18,5 km."
      },
      {
        num: 18,
        subject: "Matemática",
        topic: "Porcentagem",
        stem: "De 120 construções identificadas na imagem de satélite, 85% foram confirmadas em campo e as demais eram estruturas antigas já demolidas. Quantas já haviam sido demolidas?",
        options: [
          "12.",
          "15.",
          "18.",
          "20.",
          "24."
        ],
        answer: 2,
        comment: "15% de 120 = 12 + 6 = 18 construções demolidas.",
        tip: "10% de 120 = 12; 5% de 120 = 6 → 18."
      },
      {
        num: 19,
        subject: "Matemática",
        topic: "Frações Sucessivas",
        stem: "De 360 imagens orbitais analisadas, 1/4 era de área urbana e, do restante, 2/3 eram de lavouras. Quantas imagens eram de áreas florestais (o que sobrou)?",
        options: [
          "60.",
          "90.",
          "120.",
          "150.",
          "180."
        ],
        answer: 1,
        comment: "Urbana: 1/4 de 360 = 90 → restam 270. Lavouras: 2/3 de 270 = 180 → sobram 270 - 180 = 90.",
        tip: "360 - 90 = 270 restantes; sobra 1/3 de 270 = 90."
      },
      {
        num: 20,
        subject: "Matemática",
        topic: "Regra de Três Simples",
        stem: "Um técnico analisa 14 imagens de satélite em 2 horas. Mantendo o ritmo, quantas imagens analisará em 5 horas e 30 minutos?",
        options: [
          "35.",
          "37.",
          "38,5.",
          "42.",
          "49."
        ],
        answer: 2,
        comment: "14 / 2 = 7 por hora → 5,5 × 7 = 38,5 imagens.",
        tip: "7 por hora × 5,5 horas = 38,5."
      },
      {
        num: 21,
        subject: "Matemática",
        topic: "Equação do 1º Grau",
        stem: "O quíntuplo de um número diminuído de 13 é igual a 82. Qual é esse número?",
        options: [
          "15.",
          "17.",
          "19.",
          "21.",
          "23."
        ],
        answer: 2,
        comment: "5x - 13 = 82 → 5x = 95 → x = 19.",
        tip: "82 + 13 = 95; 95 / 5 = 19."
      },
      {
        num: 22,
        subject: "Matemática",
        topic: "Conversão de Medidas",
        stem: "Um açude identificado na imagem ocupa 35.000 m². Em hectares (1 ha = 10.000 m²), essa área equivale a",
        options: [
          "0,35 ha.",
          "3,5 ha.",
          "35 ha.",
          "350 ha.",
          "3.500 ha."
        ],
        answer: 1,
        comment: "35.000 / 10.000 = 3,5 ha.",
        tip: "Divida m² por 10.000."
      },
      {
        num: 23,
        subject: "Matemática",
        topic: "Área de Figuras Planas",
        stem: "Um galpão retangular mede 32 m de comprimento e 14 m de largura. Sua área, em m², é",
        options: [
          "92 m².",
          "224 m².",
          "428 m².",
          "448 m².",
          "896 m²."
        ],
        answer: 3,
        comment: "32 × 14 = 320 + 128 = 448 m².",
        tip: "32 × 10 = 320; 32 × 4 = 128 → 448 m²."
      },
      {
        num: 24,
        subject: "Matemática",
        topic: "Volume e Capacidade",
        stem: "Um silo cúbico tem aresta interna de 3 m. Sabendo que 1 m³ = 1.000 litros, sua capacidade total em litros é",
        options: [
          "9.000 litros.",
          "18.000 litros.",
          "27.000 litros.",
          "36.000 litros.",
          "54.000 litros."
        ],
        answer: 2,
        comment: "3³ = 27 m³ = 27.000 litros.",
        tip: "3 × 3 × 3 = 27 m³ = 27.000 L."
      },
      {
        num: 25,
        subject: "Matemática",
        topic: "Sistema Monetário",
        stem: "Um posto adquiriu 7 cartuchos de impressão a R$ 64,00 cada. Quanto gastou ao todo?",
        options: [
          "R$ 428,00.",
          "R$ 438,00.",
          "R$ 448,00.",
          "R$ 458,00.",
          "R$ 468,00."
        ],
        answer: 2,
        comment: "7 × 64 = 420 + 28 = R$ 448,00.",
        tip: "7 × 60 = 420; 7 × 4 = 28 → R$ 448,00."
      },
      {
        num: 26,
        subject: "Matemática",
        topic: "Gráficos e Totalização",
        stem: `Com base no gráfico de construções identificadas na imagem de satélite: ${SVG_BAR_S22} o total de construções identificadas é`,
        options: [
          "80.",
          "85.",
          "90.",
          "95.",
          "100."
        ],
        answer: 2,
        comment: "30 + 20 + 25 + 15 = 90 construções.",
        tip: "(30 + 20) + (25 + 15) = 50 + 40 = 90."
      },
      {
        num: 27,
        subject: "Matemática",
        topic: "Média e Mediana",
        stem: "As quantidades de açudes em cinco setores são: 8, 15, 6, 20 e 11. A média aritmética e a mediana dessas quantidades são, respectivamente,",
        options: [
          "12 e 11.",
          "12 e 15.",
          "11 e 12.",
          "13 e 11.",
          "12 e 8."
        ],
        answer: 0,
        comment: "Soma = 8 + 15 + 6 + 20 + 11 = 60 → Média = 60 / 5 = 12. Ordem crescente: 6, 8, [11], 15, 20 → Mediana = 11.",
        tip: "Ordene: 6, 8, 11, 15, 20 → mediana = 11; média = 60 / 5 = 12."
      },
      {
        num: 28,
        subject: "Matemática",
        topic: "Razão e Proporção",
        stem: "Em um setor com 105 construções, a razão entre residências e galpões é de 4 para 3. Quantos são os galpões?",
        options: [
          "30.",
          "35.",
          "45.",
          "60.",
          "75."
        ],
        answer: 2,
        comment: "Total de partes = 4 + 3 = 7. Cada parte = 105 / 7 = 15. Galpões = 3 × 15 = 45.",
        tip: "105 / 7 = 15 por parte → 3 × 15 = 45."
      },
      {
        num: 29,
        subject: "Matemática",
        topic: "MMC",
        stem: "Dois satélites passam sobre a mesma região: um a cada 6 dias e outro a cada 9 dias. Se passaram juntos hoje, daqui a quantos dias passarão juntos novamente?",
        options: [
          "12 dias.",
          "15 dias.",
          "18 dias.",
          "27 dias.",
          "54 dias."
        ],
        answer: 2,
        comment: "MMC(6, 9) = 18 dias.",
        tip: "Múltiplos de 9: 9, 18 (divisível por 6) → 18 dias."
      },
      {
        num: 30,
        subject: "Matemática",
        topic: "Sistema do 1º Grau",
        stem: "A soma de dois números é 104, e a diferença entre eles é 28. Qual é o maior número?",
        options: [
          "38.",
          "52.",
          "66.",
          "76.",
          "88."
        ],
        answer: 2,
        comment: "(104 + 28) / 2 = 132 / 2 = 66.",
        tip: "Maior = (Soma + Diferença) / 2 = 132 / 2 = 66."
      },
      {
        num: 31,
        subject: "Conhecimentos Técnicos",
        topic: "Navegação — Interpretação de Imagens de Satélite (FTLC)",
        stem: "De acordo com as páginas 26 e 27 da apostila, na interpretação de imagens de satélite ou orbitais durante a navegação em campo, os quatro critérios visuais (FTLC) observados pelo Recenseador são",
        options: [
          "Forma, Tamanho, Localização e Cores.",
          "Frequência, Temperatura, Latitude e Clima.",
          "Fronteira, Terreno, Longitude e Código.",
          "Família, Trabalho, Lavoura e Criação.",
          "Fundo, Topo, Lateral e Centro."
        ],
        answer: 0,
        comment: "Páginas 26 e 27.",
        tip: "FTLC = Forma, Tamanho, Localização e Cores."
      },
      {
        num: 32,
        subject: "Conhecimentos Técnicos",
        topic: "Navegação — Legenda e Escala do Mapa",
        stem: "Sobre os elementos do Mapa do Setor Censitário (p. 23–25), assinale a alternativa correta.",
        options: [
          "A legenda explica os símbolos e cores representados no mapa; a escala indica a relação proporcional entre o mapa e o terreno; e no verso encontra-se a descrição dos limites.",
          "A legenda traz o nome completo dos proprietários.",
          "A escala mede a temperatura média do município.",
          "O verso do mapa é totalmente em branco.",
          "O mapa dispensa verificação presencial em campo."
        ],
        answer: 0,
        comment: "Páginas 20 e 23 a 25.",
        tip: "Legenda (símbolos) + Escala (proporção) + Verso (descrição dos limites)."
      },
      {
        num: 33,
        subject: "Conhecimentos Técnicos",
        topic: "Instrumentos — MME e DMC",
        stem: "O Mapa Municipal Estatístico (MME) fica fixado no posto para localizar o setor no município, enquanto a lista prévia de endereços e o questionário eletrônico ficam no (p. 20–21)",
        options: [
          "DMC (Dispositivo Móvel de Coleta).",
          "cartório municipal.",
          "jornal local.",
          "verso do crachá.",
          "manual impresso."
        ],
        answer: 0,
        comment: "Páginas 20 e 21.",
        tip: "MME = posto/município | DMC = lista prévia + questionário."
      },
      {
        num: 34,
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
        comment: "Página 28.",
        tip: "5 partes do Descritivo (p. 28)."
      },
      {
        num: 35,
        subject: "Conhecimentos Técnicos",
        topic: "Limites e Linhas Secas",
        stem: "Sobre linhas secas e alteração de limites (p. 29–30), assinale a alternativa correta.",
        options: [
          "Linhas secas são retas imaginárias não materializadas no terreno, e o recenseador jamais pode alterar os limites do setor, devendo comunicar imediatamente a supervisão em caso de dúvida.",
          "Linhas secas são cercas de pedra.",
          "O recenseador pode alterar o perímetro do setor livremente.",
          "Rios e estradas nunca servem de limite.",
          "Dúvidas sobre limites são ignoradas."
        ],
        answer: 0,
        comment: "Páginas 29 e 30.",
        tip: "Linha seca = reta imaginária; perímetro é inalterável."
      },
      {
        num: 36,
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
        num: 37,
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
        num: 38,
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
        num: 39,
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
        num: 40,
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
        num: 41,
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
        num: 42,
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
        num: 43,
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
        num: 44,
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
        num: 45,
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
        num: 46,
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
        num: 47,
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
        num: 48,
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
        num: 49,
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
        num: 50,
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
        num: 51,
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
        num: 52,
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
        num: 53,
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
        num: 54,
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
        num: 55,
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
        num: 56,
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
        num: 57,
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
        num: 58,
        subject: "Conhecimentos Técnicos",
        topic: "Estruturas Não Setorizadas",
        stem: "Estruturas territoriais não setorizadas mencionadas no Descritivo do Setor (p. 31)",
        options: [
          "devem ser recenseadas normalmente dentro do setor, com atenção ao acesso e à abordagem.",
          "não devem ser recenseadas.",
          "pertencem a outro município.",
          "são setores a serem excluídos.",
          "dispensam o DMC."
        ],
        answer: 0,
        comment: "Página 31.",
        tip: "Não setorizado = coleta normalmente."
      },
      {
        num: 59,
        subject: "Conhecimentos Técnicos",
        topic: "Concepção e Impactos (FAO e Pronaf)",
        stem: "A concepção do 12º Censo Agropecuário segue recomendações da FAO e subsidia políticas voltadas aos agricultores familiares, como o (p. 10)",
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
