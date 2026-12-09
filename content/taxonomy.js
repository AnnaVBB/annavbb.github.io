
const tri = (pt, en, es) => ({ pt, en, es });

// ======================================================
// CATEGORIAS PRINCIPAIS E TÓPICOS
// ======================================================

export const categories = [
  {
    id: 'neuroscience',
    label: tri('Neurociência', 'Neuroscience', 'Neurociencia'),
    image: 'assets/neuro.svg',
    number: '01',
    topics: [
      'computational-neuro',
      'neurodegeneration',
      'neurodevelopment',
      'theory'
    ]
  },
  {
    id: 'bioinformatics',
    label: tri('Bioinformática', 'Bioinformatics', 'Bioinformática'),
    image: 'assets/bio.svg',
    number: '02',
    topics: [
      'genomics',
      'pharmacogenomics',
      'transcriptomics',
      'epigenomics',
      'proteomics',
      'metabolomics',
      'microbiome',
      'deconvolution',
      'advanced'
    ]
  },
  {
    id: 'data-science',
    label: tri('Ciência de dados', 'Data science', 'Ciencia de datos'),
    image: 'assets/data.svg',
    number: '03',
    topics: [
      'databases',
      'data-analysis',
      'ml',
      'spark',
      'aws'
    ]
  },
  {
    id: 'ai',
    label: tri('Inteligência artificial', 'Artificial intelligence', 'Inteligencia artificial'),
    image: 'assets/ai.svg',
    number: '04',
    topics: [
      'rag',
      'llms',
      'ml',
      'llamaindex',
      'nlp',
      'neural-networks',
      'aws'
    ]
  },
];

// ======================================================
// DICIONÁRIO CENTRAL DE TRADUÇÕES
// ======================================================

export const labels = {
  ...Object.fromEntries(
    categories.map(c => [c.id, c.label])
  ),

  // ====================================================
  // NEUROCIÊNCIA
  // ====================================================

  'computational-neuro': tri(
    'Neurociência computacional',
    'Computational neuroscience',
    'Neurociencia computacional'
  ),

  'neurodegeneration': tri(
    'Doenças neurodegenerativas',
    'Neurodegenerative diseases',
    'Enfermedades neurodegenerativas'
  ),

  'neurodevelopment': tri(
    'Neurodesenvolvimento',
    'Neurodevelopment',
    'Neurodesarrollo'
  ),

  theory: tri(
    'Conteúdos teóricos',
    'Theory',
    'Contenidos teóricos'
  ),

  // Doenças e condições neurológicas
  alzheimer: tri('Alzheimer', 'Alzheimer’s', 'Alzheimer'),
  parkinson: tri('Parkinson', 'Parkinson’s', 'Parkinson'),
  huntington: tri('Huntington', 'Huntington’s', 'Huntington'),
  bbsoas: tri('BBSOAS', 'BBSOAS', 'BBSOAS'),
  nr2f1: tri('NR2F1', 'NR2F1', 'NR2F1'),

  // ====================================================
  // BIOINFORMÁTICA E ÔMICAS
  // ====================================================

  genomics: tri('Genômica', 'Genomics', 'Genómica'),

  pharmacogenomics: tri(
    'Farmacogenômica',
    'Pharmacogenomics',
    'Farmacogenómica'
  ),

  transcriptomics: tri(
    'Transcriptômica',
    'Transcriptomics',
    'Transcriptómica'
  ),

  epigenomics: tri('Epigenômica', 'Epigenomics', 'Epigenómica'),
  proteomics: tri('Proteômica', 'Proteomics', 'Proteómica'),
  metabolomics: tri('Metabolômica', 'Metabolomics', 'Metabolómica'),

  microbiome: tri(
    'Microbioma e metagenômica',
    'Microbiome and metagenomics',
    'Microbioma y metagenómica'
  ),

  advanced: tri(
    'Técnicas avançadas',
    'Advanced techniques',
    'Técnicas avanzadas'
  ),

  'computational-biology': tri(
    'Biologia computacional',
    'Computational biology',
    'Biología computacional'
  ),

  'structural-biology': tri(
    'Biologia estrutural',
    'Structural biology',
    'Biología estructural'
  ),

  interactomics: tri(
    'Interatômica',
    'Interactomics',
    'Interactómica'
  ),

  // ====================================================
  // MÉTODOS DE BIOINFORMÁTICA
  // ====================================================

  'rna-seq': tri('RNA-seq', 'RNA-seq', 'RNA-seq'),
  mirna: tri('miRNAs', 'miRNAs', 'miRNAs'),
  'single-cell': tri('Single-cell', 'Single-cell', 'Single-cell'),

  methylation: tri('Metilação', 'Methylation', 'Metilación'),
  'copy-number': tri('Copy number', 'Copy number', 'Copy number'),

  deconvolution: tri(
    'Deconvolução',
    'Deconvolution',
    'Deconvolución'
  ),

  'differential-expression': tri(
    'Expressão diferencial',
    'Differential expression',
    'Expresión diferencial'
  ),

  'functional-enrichment': tri(
    'Enriquecimento funcional',
    'Functional enrichment',
    'Enriquecimiento funcional'
  ),

  // ====================================================
  // FERRAMENTAS DE BIOINFORMÁTICA
  // ====================================================

  deseq2: tri('DESeq2', 'DESeq2', 'DESeq2'),
  salmon: tri('Salmon', 'Salmon', 'Salmon'),
  fastqc: tri('FastQC', 'FastQC', 'FastQC'),
  multiqc: tri('MultiQC', 'MultiQC', 'MultiQC'),
  fastp: tri('fastp', 'fastp', 'fastp'),
  tximport: tri('tximport', 'tximport', 'tximport'),
  'sra-tools': tri('SRA Tools', 'SRA Tools', 'SRA Tools'),
  gsea: tri('GSEA', 'GSEA', 'GSEA'),

  // Algoritmos de deconvolução celular

  music2: tri('MuSiC2', 'MuSiC2', 'MuSiC2'),
  bisquerna: tri('BisqueRNA', 'BisqueRNA', 'BisqueRNA'),
  dtangle: tri('dtangle', 'dtangle', 'dtangle'),

  // ====================================================
  // CIÊNCIA DE DADOS
  // ====================================================

  'data-analysis': tri(
    'Análise de dados',
    'Data analysis',
    'Análisis de datos'
  ),

  'data-cleaning': tri(
    'Limpeza de dados',
    'Data cleaning',
    'Limpieza de datos'
  ),

  eda: tri(
    'Análise exploratória',
    'Exploratory data analysis',
    'Análisis exploratorio'
  ),

  'data-visualization': tri(
    'Visualização de dados',
    'Data visualization',
    'Visualización de datos'
  ),

  // Análise salarial

  'salary-analysis': tri(
    'Análise salarial',
    'Salary analysis',
    'Análisis salarial'
  ),

  'work-arrangements': tri(
    'Modelos de trabalho',
    'Work arrangements',
    'Modalidades de trabajo'
  ),

  // Análise de negócios — Serenatto SQL

  'business-analytics': tri(
    'Análise de negócios',
    'Business analytics',
    'Análisis de negocios'
  ),

  'sales-analysis': tri(
    'Análise de vendas',
    'Sales analysis',
    'Análisis de ventas'
  ),

  'customer-analysis': tri(
    'Análise de clientes',
    'Customer analysis',
    'Análisis de clientes'
  ),

  // ====================================================
  // BANCOS DE DADOS
  // ====================================================

  databases: tri(
    'Bancos de dados',
    'Databases',
    'Bases de datos'
  ),

  'relational-databases': tri(
    'Bancos de dados relacionais',
    'Relational databases',
    'Bases de datos relacionales'
  ),

  'data-modeling': tri(
    'Modelagem de dados',
    'Data modeling',
    'Modelado de datos'
  ),

  sql: tri('SQL', 'SQL', 'SQL'),
  mysql: tri('MySQL', 'MySQL', 'MySQL'),
  sqlite: tri('SQLite', 'SQLite', 'SQLite'),

  // ====================================================
  // BIBLIOTECAS E FERRAMENTAS DE CIÊNCIA DE DADOS
  // ====================================================

  pandas: tri('Pandas', 'Pandas', 'Pandas'),
  streamlit: tri('Streamlit', 'Streamlit', 'Streamlit'),
  plotly: tri('Plotly', 'Plotly', 'Plotly'),
  matplotlib: tri('Matplotlib', 'Matplotlib', 'Matplotlib'),
  seaborn: tri('Seaborn', 'Seaborn', 'Seaborn'),
  pycountry: tri('pycountry', 'pycountry', 'pycountry'),

  // ====================================================
  // INTELIGÊNCIA ARTIFICIAL
  // ====================================================

  ml: tri(
    'Machine learning',
    'Machine learning',
    'Machine learning'
  ),

  'neural-networks': tri(
    'Redes neurais',
    'Neural networks',
    'Redes neuronales'
  ),

  nlp: tri('NLP', 'NLP', 'PLN'),
  rag: tri('RAG', 'RAG', 'RAG'),
  llms: tri('LLMs', 'LLMs', 'LLMs'),
  llamaindex: tri('LlamaIndex', 'LlamaIndex', 'LlamaIndex'),

  // ====================================================
  // LINGUAGENS DE PROGRAMAÇÃO E COMPUTAÇÃO
  // ====================================================

  python: tri('Python', 'Python', 'Python'),
  r: tri('R', 'R', 'R'),
  bash: tri('Bash', 'Bash', 'Bash'),
  'html-css': tri('HTML/CSS', 'HTML/CSS', 'HTML/CSS'),

  // Versionamento e workflows

  git: tri('Git', 'Git', 'Git'),
  snakemake: tri('Snakemake', 'Snakemake', 'Snakemake'),

  // Big Data e computação em nuvem

  spark: tri('Spark', 'Spark', 'Spark'),
  aws: tri('AWS', 'AWS', 'AWS')
};
