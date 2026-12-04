/* ============================================================
   GREEN WORLD — Catálogo de produtos
   Transcrição do catálogo impresso (fotos enviadas pelo cliente).
   ------------------------------------------------------------
   COMO EDITAR:
   - price: null  -> mostra "Consultar preço" (preencha com número, ex.: 8500)
     e a moeda em CONFIG.currency no app.js.
   - badge: "bestseller" | "novo" | null
   - sensitive: true -> produto sensível (doença específica).
     Fica fora dos destaques e deve ser revisto antes de anunciar.
   - color: cor do frasco no desenho (qualquer cor CSS).
   ============================================================ */
window.PRODUCTS = [
  {
    id: "vitamina-d3",
    image: "images/ilustracao-vitamina-d3.jpg",
    illustrative: true,
    name: "Cápsula de Vitamina D3",
    form: "Cápsulas",
    category: "vitaminas",
    spec: "0,5 g × 60 cápsulas",
    ingredients: "Vitamina D3",
    overview: "Cada cápsula contém 5000 UI de vitamina D3. Ajuda a melhorar o nível de 25(OH)D, apoia a absorção de cálcio e a imunidade.",
    benefits: ["Ajuda na absorção de cálcio e fortalece os ossos", "Aumenta a imunidade"],
    usage: ["Para adultos", "Uma cápsula por dia"],
    badge: "bestseller",
    color: "#2b3a67",
    price: null
  },
  {
    id: "vitamina-e",
    image: "images/ilustracao-vitamina-e.jpg",
    illustrative: true,
    name: "Cápsula de Vitamina E",
    form: "Cápsulas",
    category: "vitaminas",
    spec: "500 mg × 100 cápsulas",
    ingredients: "Vitamina E",
    overview: "Suplementa a ingestão diária de vitamina E. Cada cápsula fornece 50 UI de vitamina E.",
    benefits: [
      "Poderoso antioxidante solúvel em gordura",
      "Mantém a função reprodutiva e o equilíbrio hormonal",
      "Alivia a síndrome pré-menstrual e a síndrome da menopausa",
      "Vital para a função imunológica adequada, reparo de ADN e processos metabólicos",
      "Essencial para uma pele saudável, membranas mucosas e visão adequada"
    ],
    usage: ["Para todas as faixas etárias, principalmente idosos", "1–2 cápsulas de cada vez, 1 vez por dia"],
    badge: "bestseller",
    color: "#b8542f",
    price: null
  },
  {
    id: "wake-jqq",
    image: "images/ilustracao-wake-jqq.jpg",
    illustrative: true,
    name: "Wake JQQ Bebida Fresca",
    form: "Bebida sólida",
    category: "figado",
    spec: "3 g × 6 saquetas (ou 3 g × 4 saquetas)",
    ingredients: "Pó de uva, pó de oligopeptídeo de milho, radix et rizoma glycyrrhizae, sêmen hoveniae, radix puerariae lobatae, rizoma curcumae longae, fructus mori, fructus lycii, oligossacarídeo de quitosana, polissacarídeo de hyriopsis cumingii",
    overview: "Ajuda o metabolismo do álcool e minimiza os danos causados às células do fígado.",
    benefits: [
      "Ajuda o álcool a converter-se em acetato, aumentando a secreção de enzimas envolvidas nesse processo no fígado",
      "Suplementa as células do fígado com vitaminas necessárias para o metabolismo do álcool",
      "Rico em antioxidantes que neutralizam os radicais livres no fígado durante o metabolismo",
      "Reduz os danos às células do fígado causados pelo álcool e outras toxinas"
    ],
    usage: [
      "Para quem bebe excessivamente",
      "Para quem está sob medicação por tempo prolongado",
      "Para quem consome comidas não saudáveis com frequência ou vive em ambiente poluído",
      "Dissolva o pó de 1 saqueta em 400–500 ml de água à temperatura ambiente. Misture bem e beba"
    ],
    badge: null,
    color: "#1f7a3a",
    price: null
  },
  {
    id: "zinco",
    image: "images/ilustracao-zinco.jpg",
    illustrative: true,
    name: "Comprimidos de Zinco (Adultos)",
    form: "Comprimidos",
    category: "vitaminas",
    spec: "1000 mg × 60 comprimidos",
    ingredients: "Lactato de zinco",
    overview: "Suplementa a ingestão diária de zinco.",
    benefits: [
      "Previne a deficiência de zinco",
      "Elemento traço essencial envolvido em centenas de reações químicas no corpo — importante para a função imunológica, digestão, crescimento e desenvolvimento, saúde da pele e do cabelo",
      "Poderoso antioxidante"
    ],
    usage: [
      "Para adultos com ingestão diária insuficiente de zinco",
      "Para pessoas com problemas digestivos",
      "Para quem fuma e bebe excessivamente",
      "Para vegetarianos",
      "2 comprimidos por dia"
    ],
    badge: null,
    color: "#5b4a8a",
    price: null
  },
  {
    id: "vigpower",
    image: "images/ilustracao-vigpower.jpg",
    illustrative: true,
    name: "Cápsulas Vigpower",
    form: "Cápsulas",
    category: "homem",
    spec: "300 mg × 6 cápsulas",
    ingredients: "Cuscuta de semen, frutos lycii, pó de rizoma dioscoreae, radix rehmanniae praeparata, córtex moutan, radix astragália em pó, folium mori",
    overview: "Melhora a geração de esperma e aumenta a função sexual nos homens.",
    benefits: [
      "Conserva a energia vital e fortalece a sexualidade através do reabastecimento dos rins",
      "Melhora as disfunções sexuais nos homens"
    ],
    usage: [
      "Para homens que pretendem melhorar a sexualidade",
      "Para homens com disfunção sexual ou espermatorreia frequente",
      "1–2 cápsulas de cada vez, 30 minutos antes da relação sexual"
    ],
    badge: null,
    color: "#1d2b4f",
    price: null
  },
  {
    id: "vitamina-c",
    image: "images/ilustracao-vitamina-c.jpg",
    illustrative: true,
    name: "Comprimidos de Vitamina C",
    form: "Comprimidos",
    category: "vitaminas",
    spec: "700 mg × 60 comprimidos",
    ingredients: "Vitamina C",
    overview: "Suplementa a ingestão diária de vitamina C.",
    benefits: [
      "Suplementa vitamina C ao corpo humano e previne a sua deficiência",
      "Suporta o sistema imunológico",
      "Poderoso antioxidante solúvel em água",
      "Crítico na formação de colágeno para melhorar a firmeza da pele"
    ],
    usage: [
      "Para todas as faixas etárias",
      "Adultos: 2 comprimidos de cada vez, 1 vez por dia",
      "Crianças: 1 comprimido de cada vez, 1 vez por dia"
    ],
    badge: "bestseller",
    color: "#c0392b",
    price: null
  },
  {
    id: "pilulas-limpeza-utero",
    image: "images/ilustracao-pilulas-limpeza-utero.jpg",
    illustrative: true,
    name: "Pílulas de Limpeza de Útero",
    form: "Pílulas",
    category: "mulher",
    spec: "1 g × 6 pílulas / caixa",
    ingredients: "Fruto de Cnidii, Rizoma Smilacis Chines, Rizoma Chuanxiong, Erva Leonuri, Raiz de Stemona Radix, Radix Angelicae Sinensis, Erva Menthae, Nanopartículas de Platina",
    overview: "Ajuda com doenças ginecológicas em mulheres.",
    benefits: ["Previne e melhora as doenças do sistema reprodutor feminino, como inflamação do endométrio, erosão cervical, inflamação pélvica e anexite"],
    usage: [
      "Mulheres com distúrbios ginecológicos",
      "Somente para uso externo",
      "Cada pílula pode ser usada por 3 dias no máximo; depois deve ser retirada e, após 24 horas, a próxima pílula pode ser usada"
    ],
    badge: null,
    color: "#a8325a",
    price: null
  },
  {
    id: "spirulina-plus",
    image: "images/ilustracao-spirulina-plus.jpg",
    illustrative: true,
    name: "Cápsulas Spirulina Plus",
    form: "Cápsulas",
    category: "imunidade",
    spec: "500 mg × 60 cápsulas",
    ingredients: "Spirulina em pó, extrato de radix et rizoma ginseng rubra, carbonato de cálcio moído",
    overview: "Um suplemento com todos os nutrientes essenciais exigidos pelo corpo humano.",
    benefits: [
      "Ingestão equilibrada de nutrientes",
      "Protege a mucosa gástrica",
      "Ajusta o sistema imunológico",
      "Reduz os efeitos nocivos da radiação eletromagnética"
    ],
    usage: [
      "Para quem tem dieta desequilibrada",
      "Para quem tem distúrbios gastrointestinais",
      "Para quem está em tratamento oncológico, especialmente após radioterapia ou quimioterapia",
      "1–3 cápsulas de cada vez, 1–2 vezes por dia"
    ],
    badge: "bestseller",
    color: "#1e6b3a",
    price: null
  },
  {
    id: "super-coq10",
    image: "images/ilustracao-super-coq10.jpg",
    illustrative: true,
    name: "Cápsulas Super CoQ-10",
    form: "Cápsulas",
    category: "coracao",
    spec: "500 mg × 60 cápsulas",
    ingredients: "Extrato de radix et rizoma salviae miltiorrhizae, radix astragália extra, coenzima Q10, pólen pini",
    overview: "Ajuda com doenças cardiovasculares e hipertensão.",
    benefits: [
      "Previne e alivia doenças coronárias",
      "Poderoso antioxidante que previne e melhora doenças cardiovasculares degenerativas",
      "Reforça a imunidade"
    ],
    usage: [
      "Para adultos que precisam de cuidados especiais com o coração",
      "Para adultos com insuficiência cardíaca congestiva, angina de peito ou doenças pulmonares obstrutivas crônicas",
      "Para pessoas com fadiga crônica",
      "2 cápsulas de cada vez, 1 vez por dia"
    ],
    badge: null,
    color: "#b8542f",
    price: null
  },
  {
    id: "emagrecimento",
    image: "images/ilustracao-emagrecimento.jpg",
    illustrative: true,
    name: "Cápsula de Emagrecimento",
    form: "Cápsulas",
    category: "peso",
    spec: "500 mg × 60 cápsulas",
    ingredients: "Extrato de Café Verde, Extrato de Feijão Branco, Extrato de Agaricus Bisporus, Extrato de Sêmen Cassie, Extrato de Folium Nelumbinis, Extrato de Amoreira, Extrato de Fructus Crataegi, Extrato de Citrus Aurantium, Radix Puerariae Lobatae em Pó",
    overview: "Ajuda na queima e quebra de gordura, ajudando assim na perda de peso.",
    benefits: ["Acelera a taxa de metabolismo e a quebra de gordura", "Diminui a ingestão de calorias suprimindo o apetite"],
    usage: [
      "Para quem está em programa de controlo de peso",
      "Para quem tem lipídios elevados no sangue",
      "Para quem tem obesidade",
      "2 cápsulas de cada vez, uma vez por dia. Tome 30 minutos após o café da manhã"
    ],
    badge: "bestseller",
    color: "#3d7a2e",
    price: null
  },
  {
    id: "soy-power",
    image: "images/ilustracao-soy-power.jpg",
    illustrative: true,
    name: "Soy Power — Cápsula de Poder da Soja",
    form: "Cápsulas",
    category: "mulher",
    spec: "300 mg × 90 cápsulas",
    ingredients: "Isoflavona de Soja, Pó de Feijão Preto, Esporo de Ganoderma Lucidum quebrado com Sporoderm, Extrato de Radix Angelica Dahuricae",
    overview: "Previne a disfunção ovariana, osteoporose e hiperplasia mamária, e retarda o envelhecimento.",
    benefits: [
      "Previne e melhora a disfunção do ovário",
      "Melhora a Síndrome Pré-menstrual (PMS)",
      "Previne e alivia a síndrome pré ou pós-menopausa",
      "Previne e melhora doenças relacionadas à menopausa, como osteoporose e aumento do risco de doenças cardiovasculares"
    ],
    usage: [
      "Para mulheres com insônia, sonhos e mudanças de humor",
      "Para mulheres com diminuição de estrogénio e aquelas em pré ou pós-menopausa",
      "Para prevenir infertilidade, hiperplasia mamária, câncer de mama ou osteoporose",
      "Para mulheres que querem melhorar a pele ou a qualidade de vida sexual",
      "1–2 cápsulas de cada vez, 1–2 vezes ao dia"
    ],
    badge: null,
    color: "#c46a8a",
    price: null
  },
  {
    id: "prostata",
    image: "images/ilustracao-prostata.jpg",
    illustrative: true,
    name: "Cápsulas dos Cuidados da Próstata",
    form: "Cápsulas",
    category: "homem",
    spec: "500 mg × 60 cápsulas",
    ingredients: "Extrato de herba plantaginis, extrato de radix hermanniae, extrato de rizoma anemarrhenae, extrato de radix paeoniae rubra, extrato de cortex phellodendri chinensis, extrato de frutos ligustri lucidi, extrato de herba ecliptae",
    overview: "Fortalece o rim, promove condições físicas, previne e alivia doenças da próstata.",
    benefits: [
      "Restringe o crescimento de microorganismos patogênicos na próstata",
      "Previne e melhora os distúrbios da próstata",
      "Alivia os sinais e sintomas do distúrbio da próstata"
    ],
    usage: [
      "Para homens de meia-idade ou idosos",
      "Para homens com sintomas de doenças da próstata, como micção frequente, urgente, difícil ou dolorosa",
      "2 cápsulas de cada vez, 2 vezes por dia"
    ],
    badge: null,
    color: "#24402c",
    price: null
  },
  {
    id: "proteina-po",
    image: "images/proteina-po.jpg",
    name: "Proteína em Pó",
    form: "Pó",
    category: "peso",
    spec: "500 g / garrafa",
    ingredients: "Isolado de proteína de soja, pó de proteína de amendoim, lecitina de soja",
    overview: "Fornece a necessidade diária de proteínas.",
    benefits: [
      "Fornece nove aminoácidos essenciais ao corpo humano",
      "Livre de colesterol, hormônios e anticorpos geralmente encontrados em proteínas animais",
      "Alta solubilidade e absorbalidade"
    ],
    usage: [
      "Para quem requer ingestão suficiente de proteínas, como crianças, adolescentes, mulheres grávidas e idosos",
      "Para quem está fisicamente incapacitado ou em convalescença",
      "1–2 colheres de sopa de cada vez, 1–2 vezes por dia"
    ],
    badge: null,
    color: "#7a6a3f",
    price: null
  },
  {
    id: "geleia-real",
    image: "images/ilustracao-geleia-real.jpg",
    illustrative: true,
    name: "Cápsulas de Geléia Real",
    form: "Cápsulas",
    category: "imunidade",
    spec: "600 mg × 30 cápsulas",
    ingredients: "Pó liofilizado de geleia real, cera flava",
    overview: "Regula o sistema endócrino, melhora a imunidade e atrasa o envelhecimento.",
    benefits: [
      "Melhora a fertilidade feminina",
      "Fortalece a imunidade",
      "Melhora a resistência à insulina",
      "Estimula a produção de colágeno e melhora a firmeza, maciez, brilho e elasticidade da pele"
    ],
    usage: [
      "Para quem é fisicamente fraco, com imunidade comprometida",
      "Para mulheres com estrogénio reduzido e aquelas na pré ou pós-menopausa",
      "Para quem tem nível elevado de açúcar no sangue",
      "Para mulheres que desejam uma pele firme e saudável",
      "1–2 cápsulas de cada vez, 2 vezes por dia"
    ],
    badge: null,
    color: "#b8542f",
    price: null
  },
  {
    id: "selenio",
    image: "images/ilustracao-selenio.jpg",
    illustrative: true,
    name: "Cápsulas Se (Adultos)",
    form: "Comprimidos",
    category: "vitaminas",
    spec: "700 mg × 30 comprimidos",
    ingredients: "Selénio orgânico",
    overview: "Fornece a necessidade diária de selénio e previne doenças causadas pela sua deficiência.",
    benefits: [
      "Suplementa o corpo com selénio e melhora a sua deficiência",
      "Previne distúrbios por deficiência de selénio",
      "Apoia o sistema imunológico"
    ],
    usage: [
      "Para adultos, principalmente quem vive em área onde o solo é carente de selénio",
      "1–2 comprimidos de cada vez, 1–2 vezes por dia"
    ],
    badge: null,
    color: "#2f4f3e",
    price: null
  },
  {
    id: "polen-pinheiro",
    image: "images/ilustracao-polen-pinheiro.jpg",
    illustrative: true,
    name: "Comprimidos Mastigáveis de Pólen de Pinheiro",
    form: "Comprimidos",
    category: "imunidade",
    spec: "0,5 g × 90 comprimidos",
    ingredients: "Pólen de Pinheiro",
    overview: "Um potenciador imunológico e também uma fonte vegetal de proteína, minerais e nutrientes bioativos.",
    benefits: [
      "Potenciador imunológico",
      "Fonte de proteína de qualidade, vitaminas, minerais e antioxidantes",
      "Equilibra o excesso de hormônios femininos"
    ],
    usage: [
      "Para quem tem ingestão insuficiente de proteínas, vitaminas e minerais",
      "Para quem está em programa de controlo de peso",
      "Para quem tem imunidade comprometida ou fadiga crônica",
      "Para distúrbios ligados ao desequilíbrio hormonal, como distúrbios da mama ou da próstata",
      "3–6 cápsulas de cada vez, 3 vezes por dia"
    ],
    badge: null,
    color: "#c9a227",
    price: null
  },
  {
    id: "propolis-plus",
    image: "images/ilustracao-propolis-plus.jpg",
    illustrative: true,
    name: "Cápsulas Própolis Plus",
    form: "Cápsulas",
    category: "imunidade",
    spec: "500 mg × 60 cápsulas",
    ingredients: "Própolis",
    overview: "Ajusta a imunidade e inibe o crescimento bacteriano com as suas propriedades antimicrobianas.",
    benefits: ["Produto natural antifúngico e antivírus", "Aumenta a imunidade"],
    usage: [
      "Para pessoas com imunidade comprometida, fisicamente fracas ou propensas a resfriados ou gripes",
      "Para quem tem infecções crônicas (bacteriana, fúngica ou viral)",
      "1–2 cápsulas de cada vez, 1–2 vezes por dia"
    ],
    badge: null,
    color: "#8a5a2b",
    price: null
  },
  {
    id: "malapower",
    image: "images/ilustracao-malapower.jpg",
    illustrative: true,
    name: "Cápsulas Malapower",
    form: "Cápsulas",
    category: "outros",
    spec: "500 mg × 16 cápsulas",
    ingredients: "Extrato de lophatherum gracile, extrato de radix astragali, radix et rizoma glycyrrhizae",
    overview: "Inibe o crescimento do plasmódio e alivia os sintomas da malária.",
    benefits: [
      "Inibe o crescimento do plasmódio",
      "Alivia os sintomas da malária como febre, dores de cabeça, dor corporal, náusea, anemia, fadiga e insônia"
    ],
    usage: ["Para quem tem malária", "Para prevenção da malária", "2 cápsulas de cada vez, 1–2 vezes ao dia"],
    badge: null,
    sensitive: true,
    color: "#2b3a67",
    price: null
  },
  {
    id: "multivitaminicos",
    image: "images/ilustracao-multivitaminicos.jpg",
    illustrative: true,
    name: "Comprimidos Multivitamínicos",
    form: "Comprimidos",
    category: "vitaminas",
    spec: "1000 mg × 100 cápsulas",
    ingredients: "Vitaminas A, B1, B2, B6, B12, C, D, E, ácido fólico, niacina, carbonato de cálcio moído, estearato de magnésio",
    overview: "Suplementa a ingestão diária de vitaminas essenciais.",
    benefits: [
      "Suplementa o corpo com vitaminas solúveis em gordura (A, D, E e K) e vitaminas solúveis em água (complexo B e C)",
      "Previne e melhora a deficiência de vitaminas"
    ],
    usage: ["Para adultos", "1–2 comprimidos por dia"],
    badge: "bestseller",
    color: "#b8542f",
    price: null
  },
  {
    id: "nmn-longevidade",
    image: "images/ilustracao-nmn-longevidade.jpg",
    illustrative: true,
    name: "Cápsulas de Longevidade NMN",
    form: "Cápsulas",
    category: "imunidade",
    spec: "500 mg × 30 cápsulas × 2 garrafas",
    ingredients: "Extrato de Abacate, Extrato de Brócolis, Extrato de Pepino, Extrato de Mirtilo, Extrato de Levedura",
    overview: "Extratos NMN enriquecidos de abacate, brócolis e pepino que podem complementar diretamente a energia celular, fortalecer a função celular, reparar o ADN e células danificadas, ativar as sirtuínas e melhorar o sistema imunológico.",
    benefits: [
      "Repara genes e células danificadas",
      "Fortalece o sistema imunológico",
      "Ativa 7 proteínas de longevidade e atrasa efetivamente o envelhecimento"
    ],
    usage: [
      "Apenas para adultos — não pode ser consumido por crianças, mulheres grávidas e lactantes",
      "Quem tem câncer deve consultar um médico antes de usar",
      "1–2 cápsulas de cada vez, duas vezes ao dia. Tome após as refeições"
    ],
    badge: "novo",
    color: "#c9a227",
    price: null
  },
  {
    id: "parasitas",
    image: "images/ilustracao-parasitas.jpg",
    illustrative: true,
    name: "Cápsulas para Parasitas",
    form: "Cápsulas",
    category: "outros",
    spec: "500 mg × 30 cápsulas",
    ingredients: "Radix Astragali Extrato, Extrato de Gracile Lophatherum",
    overview: "Expulsa parasitas intestinais.",
    benefits: ["Expulsa e mata parasitas intestinais comuns", "Previne doenças parasitárias"],
    usage: [
      "Para crianças com desnutrição, crescimento retardado, falta de apetite e dor pré-umbilical",
      "Para adultos cuja comida ou água esteja infestada por parasitas, como vermes redondos, vermes de gancho, vermes de chicote, vermes e amebas",
      "2–3 cápsulas de cada vez, duas vezes ao dia. Tome antes das refeições"
    ],
    badge: null,
    sensitive: true,
    color: "#a83232",
    price: null
  },
  {
    id: "rins-homem",
    image: "images/ilustracao-rins-homem.jpg",
    illustrative: true,
    name: "Cápsulas de Tonificação de Rins (Homem)",
    form: "Cápsulas",
    category: "homem",
    spec: "500 mg × 100 cápsulas",
    ingredients: "Rizoma Dioscórea, frutos lycii, radix et rizoma ginseng, córtex cinnamomi, sêmen euryales, concha ostreae, flos chrysanthemi",
    overview: "Restaura e aumenta a desintoxicação e outras funções do rim.",
    benefits: [
      "Melhora a fadiga renal, que se demonstra por dores nas pernas e lombar, insônia, esquecimento, apatia, diminuição da libido ou disfunção sexual",
      "Revigora as funções renais",
      "Melhora a impotência em homens"
    ],
    usage: [
      "Para homens de meia-idade ou idosos",
      "Para homens com dor nas pernas e lombar ou libido reduzida",
      "4 cápsulas de cada vez, 1–3 vezes por dia"
    ],
    badge: null,
    color: "#8a3324",
    price: null
  },
  {
    id: "rins-mulher",
    image: "images/ilustracao-rins-mulher.jpg",
    illustrative: true,
    name: "Cápsulas de Tonificação de Rins (Mulheres)",
    form: "Cápsulas",
    category: "mulher",
    spec: "500 mg × 100 cápsulas",
    ingredients: "Extrato de Frutos Ligustro Lucid, Extrato de Radix Angelicae Sinensis, Extrato de Bulbus Lilii, Extrato de Sêmen Persicae, Extrato de Frutos Mori, Extrato de Radix Codonopsis",
    overview: "Fortalece o rim e aumenta a imunidade.",
    benefits: [
      "Revigora a função renal",
      "Previne e alivia certas infecções crônicas femininas, como cistite ou uretrite",
      "Melhora a infertilidade em mulheres",
      "Regula o funcionamento dos ovários para equilibrar os hormônios femininos"
    ],
    usage: [
      "Para mulheres com menstruação irregular",
      "Para mulheres com relação sexual comprometida",
      "Para mulheres pré ou pós-menopausa",
      "Para mulheres com dor nas pernas e na cintura ou fadiga",
      "4 cápsulas de cada vez, 1–3 vezes por dia"
    ],
    badge: null,
    color: "#5b4a8a",
    price: null
  },
  {
    id: "lecitina",
    image: "images/ilustracao-lecitina.jpg",
    illustrative: true,
    name: "Cápsulas Lecitina",
    form: "Cápsulas",
    category: "coracao",
    spec: "1200 mg × 100 cápsulas",
    ingredients: "Lecitina",
    overview: "Melhora a inteligência, aumenta a memória, previne a demência sênil, nutre a pele e realça a beleza.",
    benefits: [
      "Constituinte essencial para as membranas celulares",
      "Fortalece o sistema nervoso e nutre o cérebro",
      "Reduz o nível de lipídios no sangue",
      "Protege o fígado e aumenta a função hepática"
    ],
    usage: [
      "Para quem tem pressão alta, lipídio elevado ou açúcar elevado no sangue",
      "Para quem pretende prevenir doenças cerebrais ou cardiovasculares",
      "Para quem pretende melhorar a memória ou prevenir qualquer tipo de demência",
      "Para quem bebe excessivamente ou tem disfunção hepática",
      "Para quem tem pele áspera, cloasma ou manchas de idade",
      "1–2 cápsulas por dia"
    ],
    badge: null,
    color: "#3d7a2e",
    price: null
  },
  {
    id: "livergen",
    image: "images/ilustracao-livergen.jpg",
    illustrative: true,
    name: "Cápsulas LiverGen",
    form: "Cápsulas",
    category: "figado",
    spec: "500 mg × 60 cápsulas",
    ingredients: "Extrato de flos crisântemo, extrato de herba taraxaci, extrato de frutos lycii, rizoma dioscórea, radix angelicae, extrato de dahuricae, extrato de cassiae de sêmen",
    overview: "Ajusta o metabolismo da gordura no fígado, reduz os danos às células do fígado causados por toxinas e previne a fibrose hepática e a cirrose.",
    benefits: [
      "Repara e estabiliza as células do fígado e a membrana",
      "Ajusta o metabolismo da gordura no fígado",
      "Auxilia na desintoxicação do fígado e reduz o dano causado por toxinas",
      "Melhora a regeneração das células do fígado"
    ],
    usage: [
      "Para quem tem doenças do fígado, como fígado gorduroso, hepatite crônica ou cirrose hepática",
      "Para quem tem doenças da vesícula biliar, como colecistite crônica e cálculo biliar",
      "Para quem bebe excessivamente",
      "Para quem dorme tarde regularmente",
      "2 cápsulas de cada vez, 2 vezes por dia"
    ],
    badge: null,
    color: "#24402c",
    price: null
  },
  {
    id: "glucoblock",
    image: "images/ilustracao-glucoblock.jpg",
    illustrative: true,
    name: "Cápsulas GlucoBlock",
    form: "Cápsulas",
    category: "peso",
    spec: "500 mg × 30 cápsulas",
    ingredients: "Pó de bálsamo de pêra, extrato de folium mori, extrato de radix astragali, extrato de folium ginkgo",
    overview: "Regula o nível de açúcar no sangue.",
    benefits: [
      "Melhora a secreção de insulina pelo pâncreas",
      "Reduz o nível de açúcar no sangue, aumentando a resposta dos receptores de insulina",
      "Regula a secreção e o metabolismo da glicose do corpo"
    ],
    usage: ["Para quem tem nível elevado de açúcar no sangue ou diabetes", "2 cápsulas de cada vez, 1 vez ao dia"],
    badge: null,
    color: "#2f4f3e",
    price: null
  },
  {
    id: "opc-uva",
    image: "images/ilustracao-opc-uva.jpg",
    illustrative: true,
    name: "Extrato de Sementes de Uva e Cápsula (OPC)",
    form: "Cápsulas",
    category: "imunidade",
    spec: "500 mg × 60 cápsulas",
    ingredients: "Extrato de uva, vitamina E, cenoura em pó",
    overview: "Uma poderosa mistura de antioxidantes que previne e reduz os danos causados por ataques de radicais livres.",
    benefits: [
      "Contém abundantes antioxidantes como polifenóis, proantocianidinas e estilbeno de oligômeros — OPC (Complexos Oligoméricos de Proantocianidinas)",
      "Neutraliza os radicais livres que causam estresse oxidativo e doenças relacionadas"
    ],
    usage: [
      "Para quem precisa de proteção antioxidante para retardar o envelhecimento",
      "Para quem precisa prevenir os danos da retina pelos raios ultravioleta em atividades prolongadas ao ar livre ou no trabalho",
      "2 cápsulas de cada vez, 1–2 vezes ao dia"
    ],
    badge: null,
    color: "#5b2a4a",
    price: null
  },
  {
    id: "hepatsure",
    image: "images/ilustracao-hepatsure.jpg",
    illustrative: true,
    name: "Cápsulas HepatSure",
    form: "Cápsulas",
    category: "figado",
    spec: "500 mg × 60 cápsulas",
    ingredients: "Sibilina, schisandra chinensis, extrato de radix et rizoma Salviae miltiorrhizae, extrato de radix et rizoma glycyrrhizae, extrato de radix bupleuri",
    overview: "Melhora as funções do fígado e ajuda na desintoxicação.",
    benefits: [
      "Repara células do fígado danificadas",
      "Ajusta o metabolismo da gordura do fígado",
      "Previne fibrose hepática e cirrose hepática",
      "Ajuda na desintoxicação"
    ],
    usage: [
      "Para quem tem doenças do fígado, como fígado gorduroso, colecistite crônica e cálculo biliar",
      "Para quem bebe excessivamente",
      "Para quem fica acordado até tarde regularmente",
      "2 cápsulas de cada vez, 2 vezes ao dia"
    ],
    badge: null,
    color: "#a83232",
    price: null
  },
  {
    id: "jinpure",
    image: "images/ilustracao-jinpure.jpg",
    illustrative: true,
    name: "Cápsula JinPure",
    form: "Cápsulas",
    category: "respiratorio",
    spec: "500 mg × 60 cápsulas",
    ingredients: "Extrato de Frutas Forsythiae, Extrato de Flor Lonicera, Extrato de Folha de Perilla, Extrato de Semente Amarga Armênia, Extrato de Semente de Ginkgo, Extrato de Fritillaria, Extrato de Erva Taraxaci, Extrato de Erva Houttuynia, Extrato de Erva Mosle, Raiz e Extrato de Rhizoma Rhodiolae Rhodicola, Ervas de Hortelã, Óleo de Ervas Moslae",
    overview: "Vários ingredientes naturais à base de plantas, com efeitos antipiréticos, antimicrobianos e desintoxicantes.",
    benefits: [
      "Melhora a ventilação pulmonar e a excreção de escarro",
      "Inibe a replicação viral e bacteriana no sistema respiratório superior",
      "Alivia os sinais e sintomas da gripe, incluindo febre, dores musculares, congestão nasal, coriza, tosse, dor de cabeça, garganta seca e dolorida"
    ],
    usage: [
      "Para adultos com sinais e sintomas de gripe ou resfriado",
      "Não recomendado para mulheres durante a gravidez ou lactação, ou crianças menores de 4 anos",
      "Tomar 3 vezes ao dia, 4 cápsulas por vez; reduza a dose para crianças"
    ],
    badge: null,
    color: "#1e6b3a",
    price: null
  },
  {
    id: "ginkgo-biloba",
    image: "images/ilustracao-ginkgo-biloba.jpg",
    illustrative: true,
    name: "Cápsulas Ginkgo Biloba",
    form: "Cápsulas",
    category: "coracao",
    spec: "500 mg × 60 cápsulas",
    ingredients: "Extrato de Ginkgo Biloba, pó de radiz astragali",
    overview: "Possui propriedades antimicrobianas, reduz lipídios, açúcar no sangue e pressão arterial, e previne a aterosclerose.",
    benefits: [
      "Elimina radicais livres e neutraliza danos de órgãos e tecidos relacionados com a idade",
      "Aumenta a oferta de oxigénio para o tecido cerebral, melhorando a memória",
      "Impede a degradação macular relacionada com a idade",
      "Impede ou elimina sintomas de claudicação intermitente"
    ],
    usage: [
      "Pessoas com perda de memória; pessoas com doença de Alzheimer e/ou demência",
      "Idosos que pretendem prevenir a degradação macular ou a degeneração do cérebro",
      "Pessoas com claudicação intermitente",
      "Adultos que pretendem melhorar a memória — 2 cápsulas de uma vez, 1 vez ao dia"
    ],
    badge: null,
    color: "#3d7a2e",
    price: null
  },
  {
    id: "ginseng-rhs",
    image: "images/ginseng-rhs.jpg",
    name: "Cápsulas Ginseng RHS",
    form: "Cápsulas",
    category: "energia",
    spec: "350 mg × 30 cápsulas",
    ingredients: "Radix et rhizoma ginseng rubra",
    overview: "Aumenta a resistência do corpo à fadiga, melhora a imunidade e combate o tumor ou câncer.",
    benefits: [
      "Remédio natural que pode ser usado em combinação com medicamentos anticâncer",
      "Aumenta a contagem de glóbulos brancos; altamente benéfico para pacientes que recebem quimioterapia ou radioterapia",
      "Promove a cicatrização de feridas e acelera a convalescença"
    ],
    usage: [
      "Para quem sofre de doenças respiratórias crônicas ou fadiga crônica",
      "Para quem tem imunidade comprometida",
      "1–2 cápsulas de cada vez, 1–3 vezes ao dia"
    ],
    badge: null,
    color: "#b8542f",
    price: null
  },
  {
    id: "saude-gastrica",
    image: "images/ilustracao-saude-gastrica.jpg",
    illustrative: true,
    name: "Comprimido de Saúde Gástrica",
    form: "Comprimidos",
    category: "digestao",
    spec: "800 mg × 30 comprimidos",
    ingredients: "Rizoma dioscoreae, extrato de frutos crataegi, extratos de frutos hordei germinantes, extrato de pericárpio citri reticular",
    overview: "Melhora as funções digestivas e gastrointestinais.",
    benefits: [
      "Melhora o peristaltismo gastrointestinal",
      "Melhora a secreção gástrica e a atividade da pepsina",
      "Aumenta a acidez total e a produção do suco gástrico",
      "Melhora a absorção de nutrientes no intestino delgado"
    ],
    usage: [
      "Para quem tem falta de apetite e dispepsia",
      "Para bebedores pesados ou quem usa medicamentos por um período longo",
      "Pessoas com distúrbios gástricos crônicos",
      "2 comprimidos de cada vez, duas vezes por dia. De preferência, mastigar os comprimidos"
    ],
    badge: null,
    color: "#a83232",
    price: null
  },
  {
    id: "cafe-ganoderma",
    image: "images/ilustracao-cafe-ganoderma.jpg",
    illustrative: true,
    name: "Café Ganoderma",
    form: "Bebida sólida",
    category: "energia",
    spec: "15 g × 12 saquetas",
    ingredients: "Pó de café instantâneo, Ganoderma",
    overview: "Refresca, recarrega e revitaliza.",
    benefits: ["Anti-fadiga", "O café ajuda a acelerar o metabolismo e a queimar calorias"],
    usage: [
      "Para quem tem falta de apetite e dispepsia",
      "Um substituto mais saudável ao café comum",
      "Para quem precisa se revitalizar e refrescar",
      "Para quem precisa controlar o peso",
      "Pessoas sofrendo de fadiga crônica"
    ],
    badge: null,
    color: "#6b4a2f",
    price: null
  },
  {
    id: "ganoderma-plus",
    image: "images/ilustracao-ganoderma-plus.jpg",
    illustrative: true,
    name: "Cápsulas Ganoderma Plus",
    form: "Cápsulas",
    category: "imunidade",
    spec: "300 mg × 60 cápsulas",
    ingredients: "Ganoderma quebrado por esporodem, lucid em spore, pó de micélio (cordyceps sinensis), extrato de radiz et rizoma ginseng rubra",
    overview: "Um regulador imunológico e intensificador do fígado.",
    benefits: [
      "Regula a imunidade",
      "Reduz os efeitos negativos da quimioterapia e radioterapia (vômitos, dor, células brancas de sangue, perda de cabelo, fadiga, etc.)",
      "Acelera a recuperação após quimioterapia e radioterapia",
      "Com propriedades hepatoprotetoras, reduz o SGOT e SGPT (enzimas hepáticas)"
    ],
    usage: [
      "Pessoas que acabaram de terminar quimioterapia e radioterapia",
      "Pessoas com doenças crônicas do fígado",
      "Pessoas com imunidade comprometida",
      "1–2 cápsulas de cada vez, 1–2 vezes por dia"
    ],
    badge: null,
    color: "#7a2e2e",
    price: null
  },
  {
    id: "oleo-alho",
    image: "images/oleo-alho.jpg",
    name: "Cápsulas de Óleo de Alho",
    form: "Cápsulas",
    category: "coracao",
    spec: "350 mg × 60 cápsulas",
    ingredients: "Óleo de Alho",
    overview: "Possui propriedades antimicrobianas, reduz lipídios, açúcar no sangue e pressão arterial, e previne a aterosclerose.",
    benefits: [
      "Ação antimicrobiana, inibindo o crescimento de bactérias patogênicas",
      "Antioxidante que neutraliza radicais livres",
      "Reduz o colesterol, LDL e triglicerídeos e aumenta o colesterol HDL, prevenindo doenças cardiovasculares e cerebrovasculares"
    ],
    usage: [
      "Pessoas com hipertensão",
      "Pessoas com doenças cardiovasculares e cerebrovasculares",
      "Pessoas com gastrite, diarreias ou infeção do trato digestivo",
      "Pessoas com doenças respiratórias crônicas, como bronquite crônica",
      "1–2 cápsulas de cada vez, 2 vezes por dia"
    ],
    badge: null,
    color: "#4a5d23",
    price: null
  },
  {
    id: "danshen-combo",
    image: "images/ilustracao-danshen-combo.jpg",
    illustrative: true,
    name: "Cápsulas Danshen Combo",
    form: "Cápsulas",
    category: "coracao",
    spec: "300 mg × 30 cápsulas",
    ingredients: "Extrato de radix et rizoma notoginseng, extrato de radiz rhizoma sálvia miltiorrhizae, extrato de rizoma chuanxiong, extrato de fios charthami",
    overview: "Previne trombose e danos no miocárdio. Pode ser usado para aterosclerose, angina peitoral ou atrofia no miocárdio.",
    benefits: [
      "Reduz a viscosidade sanguínea",
      "Reduz a agregação plaquetária e o risco de aterosclerose",
      "Dilata a artéria coronária e pode ser utilizado para o alívio da angina peitoral"
    ],
    usage: ["Adultos com doenças de coração, hipertensão e lipídios sanguíneos altos", "1–2 cápsulas, 1–2 vezes por dia"],
    badge: null,
    color: "#b8542f",
    price: null
  },
  {
    id: "oleo-peixe",
    image: "images/ilustracao-oleo-peixe.jpg",
    illustrative: true,
    name: "Cápsulas de Óleo de Peixe do Alto Mar",
    form: "Cápsulas",
    category: "coracao",
    spec: "100 mg × 100 cápsulas",
    ingredients: "Cápsula de Óleo de peixe de alto-mar",
    overview: "Fornece ácidos gordos essenciais e previne doenças cardiovasculares e cerebrais.",
    benefits: [
      "Fornece EPA e DHA, dois dos principais ácidos gordos Omega 3, ácidos gordos polinsaturados e Vitamina E",
      "Melhora as funções cerebrais",
      "Reduz a coagulação plaquetária e o risco de aterosclerose e ataque cardíaco"
    ],
    usage: [
      "Pessoas sofrendo de hipertensão, hiperlipidemia e hiperglicemia",
      "Pessoas com doenças cardiovasculares e cerebrais",
      "Pessoas com perdas de memória e demência sênil",
      "1–2 cápsulas por dia"
    ],
    badge: "bestseller",
    color: "#2b6a8a",
    price: null
  },
  {
    id: "detox-pad",
    image: "images/ilustracao-detox-pad.jpg",
    illustrative: true,
    name: "Penso de Desintoxicação (Detox Pad)",
    form: "Penso",
    category: "figado",
    spec: "10 peças / pacote",
    ingredients: "Vitamina C, extratos botânicos, quitosana, bambu natural, extratos de vinagre",
    overview: "Desintoxica bombeando patógenos como humidade e toxinas, expulsando-os do organismo através da acupuntura na sola.",
    benefits: ["Expele toxinas e fluidos corporais desperdiçados, humidade e patógenos", "Desintoxica o corpo"],
    usage: [
      "Para desintoxicação",
      "Adultos com artrites, alergia, dermatose ou hipertensão",
      "Para uso externo apenas: recomenda-se a aplicação apenas enquanto dorme"
    ],
    badge: null,
    color: "#1e6b3a",
    price: null
  },
  {
    id: "bebida-energetica",
    image: "images/ilustracao-bebida-energetica.jpg",
    illustrative: true,
    name: "Bebida Energética (Bebida Sólida)",
    form: "Bebida sólida",
    category: "energia",
    spec: "3,5 g × 6 saquetas",
    ingredients: "Pó de sumo de uva, dextrina resistente, taurina, aminoácido em pó de bicho-da-seda crisálida, proteína de soro de leite em pó, açaí em pó, radiz et rizomas ginseng (cultivo artificial), nicotinamida, vitamina B, ácido patogénico, vitamina B6, vitamina C, lactato de cálcio, fosfato de cálcio, gluconato de magnésio, sulfato de ferro, zinco lactato",
    overview: "Recompõe vitaminas e minerais, revitaliza as energias e apoia a renovação das células.",
    benefits: [
      "Suplementa minerais e vitaminas e mantém o equilíbrio eletrolítico",
      "Fonte de proteína de qualidade que apoia a renovação das células",
      "Melhora a imunidade",
      "Alivia a fadiga crônica"
    ],
    usage: [
      "Pessoas com insuficiente ingestão de proteínas, vitaminas e minerais na dieta",
      "Pessoas em programa de controlo de peso",
      "Pessoas com imunidade comprometida ou fadiga crônica",
      "Dissolva o pó de uma saqueta em 400–500 ml de água à temperatura ambiente. Misture e beba. Máximo de 8 saquetas por dia"
    ],
    badge: "novo",
    color: "#c9a227",
    price: null
  },
  {
    "id": "clear-cjj",
    "image": "images/ilustracao-clear-cjj.jpg",
    illustrative: true,
    "name": "Clear CJJ Bebida Fresca",
    "form": "Bebida sólida",
    "category": "digestao",
    "spec": "3,5 g × 6 ou 4 saquetas",
    "ingredients": "Pó de broto de cevada, peptídeo de albumina, ervas taraxaci e cirsii, alcaçuz e frutos",
    "overview": "Bebida sólida em saquetas.",
    "benefits": [],
    "usage": [
      "Consulte a embalagem para instruções de utilização."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "po-medula",
    "image": "images/ilustracao-po-medula.jpg",
    illustrative: true,
    "name": "Pó Composto de Medula",
    "form": "Pó",
    "category": "vitaminas",
    "spec": "15 g por saqueta",
    "ingredients": "Proteína de amendoim, milho, arroz, proteína de soja, cálcio, lecitina de soja, pó de medula e ginseng",
    "overview": "Pó composto com proteínas e minerais.",
    "benefits": [],
    "usage": [
      "Contém amendoim e soja. Consulte a embalagem para instruções de utilização."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "cordyceps-plus",
    "image": "images/ilustracao-cordyceps-plus.jpg",
    illustrative: true,
    "name": "Cápsulas Cordyceps Plus",
    "form": "Cápsulas",
    "category": "imunidade",
    "spec": "500 mg × 60 cápsulas",
    "ingredients": "Cordyceps sinensis mycelium e extrato de ginseng vermelho",
    "overview": "Suplemento em cápsulas com cordyceps e ginseng.",
    "benefits": [],
    "usage": [
      "Consulte a embalagem para instruções de utilização."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "calcio-composto",
    "image": "images/ilustracao-calcio-composto.jpg",
    illustrative: true,
    "name": "Pó de Nutriente de Cálcio Composto",
    "form": "Pó",
    "category": "vitaminas",
    "spec": "10 g × 10 saquetas",
    "ingredients": "Leite em pó desnatado, cálcio, peptídeos de colagénio de peixe, hialuronato de sódio e vitaminas",
    "overview": "Pó nutritivo com cálcio, vitaminas e colagénio de peixe.",
    "benefits": [],
    "usage": [
      "Contém leite e peixe. Consulte a embalagem para instruções de utilização."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "calcio-acucar",
    "image": "images/ilustracao-calcio-acucar.jpg",
    illustrative: true,
    "name": "Cálcio Composto com Suporte de Açúcar no Sangue",
    "form": "Pó",
    "category": "vitaminas",
    "spec": "10 g × 10 saquetas",
    "ingredients": "Leite em pó desnatado, cálcio, colagénio de peixe, hialuronato de sódio, vitaminas e abóbora em pó",
    "overview": "Pó nutritivo com cálcio, vitaminas e colagénio de peixe.",
    "benefits": [],
    "usage": [
      "Contém leite e peixe. Consulte um profissional de saúde se tiver diabetes; não substitui tratamento."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "calcio-criancas",
    "image": "images/ilustracao-calcio-criancas.jpg",
    illustrative: true,
    "name": "Cálcio Composto para Crianças",
    "form": "Pó",
    "category": "vitaminas",
    "spec": "10 g × 10 saquetas",
    "ingredients": "Leite em pó, cálcio, arroz, gema em pó, colagénio de peixe, vitaminas e minerais",
    "overview": "Pó nutritivo com cálcio e vitaminas para crianças.",
    "benefits": [],
    "usage": [
      "Contém leite, ovo e peixe. Consulte um profissional de saúde antes de usar em crianças."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "calcio-capsulas",
    "image": "images/ilustracao-calcio-capsulas.jpg",
    illustrative: true,
    "name": "Cálcio em Cápsulas",
    "form": "Cápsulas",
    "category": "vitaminas",
    "spec": "1000 mg × 100 cápsulas",
    "ingredients": "Carbonato de cálcio, vitamina D e óleo de soja",
    "overview": "Suplemento de cálcio e vitamina D em cápsulas.",
    "benefits": [],
    "usage": [
      "Contém soja. Consulte a embalagem para instruções de utilização."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "quitosana",
    "image": "images/ilustracao-quitosana.jpg",
    illustrative: true,
    "name": "Cápsula Quitosana",
    "form": "Cápsulas",
    "category": "peso",
    "spec": "400 mg × 60 cápsulas",
    "ingredients": "Quitosana",
    "overview": "Suplemento de quitosana em cápsulas.",
    "benefits": [],
    "usage": [
      "Consulte um profissional de saúde antes de usar, sobretudo se tomar medicamentos ou tiver alergias."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "a-power",
    "image": "images/ilustracao-a-power.jpg",
    illustrative: true,
    "name": "Cápsulas A-Power",
    "form": "Cápsulas",
    "category": "imunidade",
    "spec": "360 mg × 60 cápsulas",
    "ingredients": "Esporos de Ganoderma lucidum, astrágalo, madressilva japonesa e ginseng vermelho",
    "overview": "Suplemento em cápsulas com extratos de plantas e cogumelo.",
    "benefits": [],
    "usage": [
      "Consulte a embalagem e um profissional de saúde antes de usar."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "arthropower",
    "image": "images/ilustracao-arthropower.jpg",
    illustrative: true,
    "name": "Cápsulas Arthropower",
    "form": "Cápsulas",
    "category": "outros",
    "spec": "500 mg × 60 cápsulas",
    "ingredients": "Rhizoma drynariae, rhizoma atractylodis, carbonato de cálcio precipitado e extrato de astrágalo",
    "overview": "Suplemento em cápsulas com extratos de plantas e cálcio.",
    "benefits": [],
    "usage": [
      "Consulte a embalagem e um profissional de saúde antes de usar."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "adesivo-ossos",
    "image": "images/ilustracao-adesivo-ossos.jpg",
    illustrative: true,
    "name": "Adesivo para Cuidados dos Ossos",
    "form": "Adesivo",
    "category": "outros",
    "spec": "10 peças por saco",
    "ingredients": "Mistura de ingredientes botânicos; consulte a embalagem",
    "overview": "Adesivo de aplicação externa.",
    "benefits": [],
    "usage": [
      "Aplicar apenas em pele limpa e intacta; consulte a embalagem."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "beta-caroteno-licopeno",
    "image": "images/ilustracao-beta-caroteno-licopeno.jpg",
    illustrative: true,
    "name": "Cápsulas B-Caroteno & Licopeno",
    "form": "Cápsulas",
    "category": "vitaminas",
    "spec": "500 mg × 60 cápsulas",
    "ingredients": "Pó de cenoura, betacaroteno e licopeno",
    "overview": "Suplemento com betacaroteno e licopeno.",
    "benefits": [],
    "usage": [
      "Consulte a embalagem para instruções de utilização."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "aloe-vera",
    "image": "images/aloe-vera.jpg",
    "name": "Cápsulas Aloé Vera",
    "form": "Cápsulas",
    "category": "digestao",
    "spec": "500 mg × 60 cápsulas",
    "ingredients": "Pó de aloé vera, extrato de semente de uva e vitamina E",
    "overview": "Suplemento em cápsulas com aloé vera e vitamina E.",
    "benefits": [],
    "usage": [
      "Consulte a embalagem e um profissional de saúde antes de usar."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  },
  {
    "id": "ansiedade-estresse",
    "image": "images/ilustracao-ansiedade-estresse.jpg",
    illustrative: true,
    "name": "Cápsula para Alívio de Ansiedade e Estresse",
    "form": "Cápsulas",
    "category": "outros",
    "spec": "500 mg × 60 cápsulas",
    "ingredients": "GABA, extratos de ashwagandha, eleuterococo, semente de jujuba, jiaogulan, açafrão e vitamina B6",
    "overview": "Suplemento com ingredientes botânicos, GABA e vitamina B6.",
    "benefits": [],
    "usage": [
      "Consulte um profissional de saúde antes de usar, sobretudo se tomar medicamentos."
    ],
    "badge": null,
    "color": "#1e6b3a",
    "price": null
  }
];

window.CATEGORIES = [
  { id: "todos",        label: "Todos" },
  { id: "vitaminas",    label: "Vitaminas & Minerais" },
  { id: "imunidade",    label: "Imunidade & Antioxidantes" },
  { id: "coracao",      label: "Coração & Circulação" },
  { id: "figado",       label: "Fígado & Desintoxicação" },
  { id: "energia",      label: "Energia & Fadiga" },
  { id: "peso",         label: "Peso & Metabolismo" },
  { id: "mulher",       label: "Saúde da Mulher" },
  { id: "homem",        label: "Saúde do Homem" },
  { id: "digestao",     label: "Digestão & Gástrico" },
  { id: "respiratorio", label: "Respiratório & Gripe" },
  { id: "outros",       label: "Outros" }
];
