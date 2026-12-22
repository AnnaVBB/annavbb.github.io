const tri = (pt, en, es) => ({ pt, en, es });
const heading = (...texts) => ({ type: 'heading', text: tri(...texts) });
const text = (...texts) => ({ type: 'text', text: tri(...texts) });
const note = (...texts) => ({ type: 'note', text: tri(...texts) });

const figure = (file, alt, caption) => ({
  type: 'figure',
  src: 'projectContent/bioinformatics/rna-seq-deconvolution-ad-pd-hd/' + file,
  alt,
  caption
});

const linkItem = (pt, en, es, url) => ({
  label: tri(pt, en, es),
  url
});

export default {
  id: 'rna-seq-deconvolucao',
  featured: true,

  cover: 'projectContent/bioinformatics/rna-seq-deconvolution-ad-pd-hd/ad-pd-hd-cover.svg',

  categories: ['bioinformatics', 'neuroscience'],
  topics: ['transcriptomics', 'advanced'],
  tags: [
    'rna-seq',
    'deconvolution',
    'cell-deconvolution',
    'transcriptomics',
    'bulk-rna-seq',
    'bioinformatics',
    'neurodegeneration',
    'alzheimer',
    'parkinson',
    'huntington'
  ],

  technologies: [
    'r',
    'python',
    'deseq2',
    'MuSiC2',
    'BisqueRNA',
    'dtangle',
    'GSEA',
    'ORA',
    'ggplot2'
  ],

  github: 'https://github.com/AnnaVBB/AnnaVBB-rnaseq_deconvolution_AD_PD_HD',

  report: [
    linkItem(
      'Relatório científico',
      'Scientific report',
      'Informe científico',
      'assets/reports/deconvolution_ad_pd_hd.pdf'
      // se preferir, troque por um link https
    )
  ],

  dataset: [
    linkItem(
      'Dataset AD — GSE53697 (coorte inicial)',
      'AD dataset — GSE53697 (initial cohort)',
      'Conjunto de datos AD — GSE53697 (cohorte inicial)',
      'https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE53697'
    ),
    linkItem(
      'Dataset AD — GSE125583',
      'AD dataset — GSE125583',
      'Conjunto de datos AD — GSE125583',
      'https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE125583'
    ),
    linkItem(
      'Dataset PD — GSE68719',
      'PD dataset — GSE68719',
      'Conjunto de datos PD — GSE68719',
      'https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE68719'
    ),
    linkItem(
      'Dataset HD — GSE64810',
      'HD dataset — GSE64810',
      'Conjunto de datos HD — GSE64810',
      'https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE64810'
    ),
    linkItem(
      'Coorte AD de validação — ROSMAP',
      'AD validation cohort — ROSMAP',
      'Cohorte AD de validación — ROSMAP',
      'https://adknowledgeportal.synapse.org/Explore/Studies/DetailsPage/StudyData?Study=syn3219045&utm_source=chatgpt.com'
  
    )
  ],

  title: {
    pt: "Composição celular compartilhada e específica nas doenças de Alzheimer, Parkinson e Huntington: deconvolução transdiagnóstica de dados públicos de bulk RNA-seq",
    en: "Shared and disease-specific cellular composition in Alzheimer’s disease, Parkinson’s disease, and Huntington’s disease: transdiagnostic deconvolution of publicly available bulk RNA-seq data",
    es: "Composición celular compartida y específica en las enfermedades de Alzheimer, Parkinson y Huntington: deconvolución transdiagnóstica de datos públicos de bulk RNA-seq"
  },

  summary: {
    pt: 'Projeto transdiagnóstico com análise de bulk RNA-seq, expressão diferencial e deconvolução celular para investigar alterações compartilhadas e específicas na composição celular cortical associadas às doenças de Alzheimer, Parkinson e Huntington.',
    en: "A transdiagnostic project combining bulk RNA-seq analysis, differential gene expression, and cellular deconvolution to investigate shared and disease-specific changes in cortical cellular composition associated with Alzheimer’s disease, Parkinson’s disease, and Huntington’s disease.",
    es: "Proyecto transdiagnóstico que combina el análisis de bulk RNA-seq, la expresión génica diferencial y la deconvolución celular para investigar alteraciones compartidas y específicas en la composición celular cortical asociadas a las enfermedades de Alzheimer, Parkinson y Huntington."
  },

  body: {
    pt: [
      'Este projeto investigou padrões transcriptômicos e alterações na composição celular estimada em doenças neurodegenerativas, com foco em Alzheimer (AD), Parkinson (PD) e Huntington (HD).',
      'Foram integradas análises de expressão diferencial em bulk RNA-seq com métodos de deconvolução celular baseados em referência, buscando distinguir alterações regulatórias de mudanças composicionais no tecido.',
      'A proposta central foi comparar componentes compartilhados e específicos entre doenças, além de avaliar a concordância entre diferentes algoritmos de deconvolução.'
    ],
    en: [
      "This project investigated transcriptomic patterns and changes in estimated cellular composition in neurodegenerative diseases, focusing on Alzheimer’s disease (AD), Parkinson’s disease (PD), and Huntington’s disease (HD).",
      "Bulk RNA-seq differential expression analyses were integrated with reference-based cellular deconvolution methods to help distinguish changes in gene regulation from compositional changes in the tissue.",
      "The main objective was to compare shared and disease-specific components across the three diseases and to assess agreement among different deconvolution algorithms."
    ],
    es: [
      "Este proyecto investigó patrones transcriptómicos y alteraciones en la composición celular estimada en enfermedades neurodegenerativas, con especial atención a las enfermedades de Alzheimer (AD), Parkinson (PD) y Huntington (HD).",
      "Se integraron análisis de expresión diferencial de datos de bulk RNA-seq con métodos de deconvolución celular basados en una referencia, con el fin de distinguir los cambios en la regulación génica de los cambios en la composición del tejido.",
      "El objetivo principal fue comparar los componentes compartidos y específicos de cada enfermedad, además de evaluar la concordancia entre distintos algoritmos de deconvolución."
    ]
  },

  methods: {
    pt: [
      'Foram analisadas coortes de bulk RNA-seq disponibilizadas em repositórios de acesso público ou controlado: GSE53697, GSE125583 e ROSMAP para Alzheimer, GSE68719 para Parkinson e GSE64810 para Huntington.',
      'A expressão diferencial foi avaliada com DESeq2, seguida por análises de enriquecimento funcional (ORA e GSEA).',
      'A composição celular foi estimada com três algoritmos de deconvolução: MuSiC2, BisqueRNA e dtangle, utilizando uma referência em comum de single-nucleus RNA-seq (Mathys 2019).',
      'Os efeitos de caso versus controle foram posteriormente avaliados com modelos ajustados por coorte, e os resultados foram integrados em uma perspectiva transdiagnóstica.'
    ],
    en: [
      "Bulk RNA-seq cohorts available through public or controlled-access repositories were analyzed: GSE53697, GSE125583, and ROSMAP for Alzheimer’s disease; GSE68719 for Parkinson’s disease; and GSE64810 for Huntington’s disease.",
      "Differential gene expression was assessed using DESeq2, followed by functional enrichment analyses (ORA and GSEA).",
      "Cellular composition was estimated using three deconvolution algorithms—MuSiC2, BisqueRNA, and dtangle—with a common single-nucleus RNA-seq reference (Mathys et al., 2019).",
      "Case–control effects were subsequently evaluated using covariate-adjusted models fitted separately for each cohort, and the results were integrated within a transdiagnostic framework."
    ],
    es: [
      "Se analizaron cohortes de bulk RNA-seq disponibles en repositorios de acceso público o controlado: GSE53697, GSE125583 y ROSMAP para la enfermedad de Alzheimer; GSE68719 para la enfermedad de Parkinson; y GSE64810 para la enfermedad de Huntington.",
      "La expresión génica diferencial se evaluó mediante DESeq2, seguida de análisis de enriquecimiento funcional (ORA y GSEA).",
      "La composición celular se estimó mediante tres algoritmos de deconvolución —MuSiC2, BisqueRNA y dtangle—, utilizando una referencia común de RNA-seq de núcleos individuales (Mathys et al., 2019).",
      "Posteriormente, se evaluaron los efectos de casos frente a controles mediante modelos ajustados por covariables y estimados por separado para cada cohorte, y se integraron los resultados desde una perspectiva transdiagnóstica."
    ]
  },

  resultBlocks: [
    heading(
      'Visão geral dos achados',
      'Overview of findings',
      'Resumen de los hallazgos'
    ),

    text(
      "Na análise inicial, pelo critério principal, não foram identificados genes compartilhados entre AD, PD e HD, nem DEGs na coorte de AD (GSE53697). Ao utilizar o critério nominal, a fim de comparar com os resultados do artigo de Alharbi et al. (2025), encontramos oito genes compartilhados, dos quais seis correspondem aos dez relatados pelos autores.",
      "In the initial analysis, under the primary criterion, no genes were shared across AD, PD, and HD, and no DEGs were identified in the AD cohort (GSE53697). Using the nominal criterion to compare our findings with those of Alharbi et al. (2025), we identified eight shared genes, six of which overlapped with the ten reported by the authors.",
      "En el análisis inicial, según el criterio principal, no se identificaron genes compartidos entre AD, PD y HD ni DEGs en la cohorte de AD (GSE53697). Al aplicar el criterio nominal para comparar nuestros resultados con los de Alharbi et al. (2025), identificamos ocho genes compartidos, seis de los cuales coincidieron con los diez descritos por los autores."
    ),

    text(
      "Com a inclusão da coorte alternativa GSE125583 para Alzheimer, o número de genes compartilhados aumentou substancialmente.",
      "With the inclusion of the alternative Alzheimer’s disease cohort GSE125583, the number of shared genes increased substantially.",
      "Con la inclusión de la cohorte alternativa GSE125583 para la enfermedad de Alzheimer, el número de genes compartidos aumentó considerablemente."
    ),

    heading(
      'Genes diferencialmente expressos compartilhados',
      'Shared differentially expressed genes',
      'Genes diferencialmente expresados compartidos'
    ),

    text(
      'Os diagramas de Venn resumem a sobreposição entre os DEGs das três doenças sob diferentes critérios estatísticos. Esses resultados reforçam que a convergência transcriptômica depende fortemente do limiar estatístico e da coorte escolhida.',
      "The Venn diagrams summarize the overlap among DEGs across the three diseases under different statistical criteria. These findings underscore the strong dependence of transcriptomic convergence on the statistical threshold and the cohort selected.",
      "Los diagramas de Venn resumen el solapamiento de los DEGs entre las tres enfermedades según distintos criterios estadísticos. Estos resultados refuerzan que la convergencia transcriptómica depende en gran medida del umbral estadístico y de la cohorte seleccionada."
    ),

    figure(
      'diagramas_venn.png',
      tri(
        'Diagramas de Venn mostrando genes diferencialmente expressos compartilhados e exclusivos entre Alzheimer, Parkinson e Huntington.',
        "Venn diagrams showing shared and disease-specific differentially expressed genes across Alzheimer’s disease, Parkinson’s disease, and Huntington’s disease.",
        "Diagramas de Venn que muestran los genes diferencialmente expresados compartidos y exclusivos de las enfermedades de Alzheimer, Parkinson y Huntington."
      ),
      tri(
        'Diagramas de Venn dos DEGs sob critérios principal, estrito e nominal, comparando as interseções entre AD, PD e HD.',
        "Venn diagrams of DEGs under the primary, stringent, and nominal criteria, comparing intersections among AD, PD, and HD.",
        "Diagramas de Venn de los DEGs según los criterios principal, estricto y nominal, que comparan las intersecciones entre AD, PD y HD."
      )
    ),

    heading(
      'Composição celular estimada pelos algoritmos',
      "Cellular composition estimated by the deconvolution algorithms",
      "Composición celular estimada mediante los algoritmos de deconvolución"
    ),

    text(
      'As estimativas de composição celular variaram de forma importante entre MuSiC2, BisqueRNA e dtangle. As maiores diferenças envolveram principalmente neurônios excitatórios e oligodendrócitos. Enquanto BisqueRNA e dtangle produziram perfis mais próximos entre si para algumas coortes, o MuSiC2 apresentou comportamento distinto em populações específicas, incluindo estimativas próximas de zero para alguns tipos celulares em diferentes cenários.',
      "Estimates of cellular composition varied substantially among MuSiC2, BisqueRNA, and dtangle. The largest discrepancies primarily involved excitatory neurons and oligodendrocytes. Whereas BisqueRNA and dtangle yielded more similar profiles in some cohorts, MuSiC2 behaved differently for specific cell populations, including near-zero estimates for certain cell types across several scenarios.",
      "Las estimaciones de composición celular variaron considerablemente entre MuSiC2, BisqueRNA y dtangle. Las mayores discrepancias afectaron principalmente a las neuronas excitadoras y a los oligodendrocitos. Mientras que BisqueRNA y dtangle generaron perfiles más similares en algunas cohortes, MuSiC2 mostró un comportamiento diferente en poblaciones celulares específicas, incluidas estimaciones cercanas a cero para determinados tipos celulares en distintos escenarios."
    ),

    figure(
      'composicao_celular_algoritmos_coortes.png',
      tri(
        'Gráfico de barras empilhadas comparando a composição celular estimada em controles e casos por três algoritmos de deconvolução.',
        "Stacked bar chart comparing estimated cellular composition between controls and cases using three deconvolution algorithms.",
        "Gráfico de barras apiladas que compara la composición celular estimada entre controles y casos mediante tres algoritmos de deconvolución."
      ),
      tri(
        'Composição celular estimada nas coortes de Alzheimer (GSE125583 e ROSMAP), Parkinson e Huntington, comparando dtangle, MuSiC2 e BisqueRNA.',
        "Estimated cellular composition in cohorts of Alzheimer’s disease (GSE125583 and ROSMAP), Parkinson’s disease, and Huntington’s disease, comparing dtangle, MuSiC2, and BisqueRNA.",
        "Composición celular estimada en las cohortes de las enfermedades de Alzheimer (GSE125583 y ROSMAP), Parkinson y Huntington, comparando dtangle, MuSiC2 y BisqueRNA."
      )
    ),

    note(
      'Como as estimativas variaram bastante entre os métodos, o dtangle foi escolhido como referência principal para as análises inferenciais do projeto, por apresentar maior estabilidade.',
      "Given the substantial variability in estimates across methods, dtangle was selected as the primary method for the inferential analyses because it exhibited greater stability.",
      "Dada la considerable variabilidad de las estimaciones entre métodos, se seleccionó dtangle como método principal para los análisis inferenciales del proyecto por presentar una mayor estabilidad."
    ),

    heading(
      'Efeitos ajustados por tipo celular',
      'Adjusted effects by cell type',
      'Efectos ajustados por tipo celular'
    ),

    text(
      'Os modelos ajustados por coorte mostraram tendências consistentes de redução neuronal e aumento de componentes gliais e vasculares, embora a significância variasse entre doenças e algoritmos. No cenário principal com dtangle, destacaram-se sinais de redução em neurônios excitatórios e/ou inibitórios e aumento de astrócitos, micróglia, endotélio e pericitos em diferentes coortes.',
      "The cohort-specific adjusted models showed consistent trends toward lower neuronal contributions and higher glial and vascular contributions, although statistical significance varied across diseases and algorithms. In the primary dtangle-based scenario, notable patterns included lower estimated contributions from excitatory and/or inhibitory neurons and higher contributions from astrocytes, microglia, endothelial cells, and pericytes in different cohorts.",
      "Los modelos ajustados por cohorte mostraron tendencias consistentes hacia una menor contribución neuronal y una mayor contribución de los componentes gliales y vasculares, aunque la significación estadística varió entre enfermedades y algoritmos. En el escenario principal con dtangle, destacaron las señales de una menor contribución de las neuronas excitadoras y/o inhibidoras y de una mayor contribución de los astrocitos, la microglía, las células endoteliales y los pericitos en distintas cohortes."
    ),

    figure(
      'efeitos_ajustados_tipos.png',
      tri(
        'Efeitos ajustados de caso versus controle para os oito tipos celulares, separados por algoritmo e coorte.',
        "Adjusted case–control effects for the eight cell types, stratified by algorithm and cohort.",
        "Efectos ajustados de casos frente a controles para los ocho tipos celulares, estratificados por algoritmo y cohorte."
      ),
      tri(
        "O eixo X representa a diferença ajustada na contribuição relativa de cada tipo celular entre pacientes e controles, expressa em pontos percentuais (pp). A linha tracejada (vertical) indica ausência de diferença estimada. Valores negativos (esquerda) representam menor contribuição relativa do tipo celular nos pacientes e valores positivos (direita), maior. As linhas horizontais representam os intervalos de confiança de 95% (HC3) e os pontos coloridos a diferença ajustada estimada para cada tipo celular.",
        "The x-axis represents the adjusted difference in the relative contribution of each cell type between patients and controls, expressed in percentage points (pp). The vertical dashed line indicates no estimated difference. Negative values (left) indicate a lower relative contribution in patients, whereas positive values (right) indicate a higher contribution. Horizontal lines represent 95% confidence intervals based on HC3 robust standard errors, and colored points represent the estimated adjusted difference for each cell type.",
        "El eje X representa la diferencia ajustada en la contribución relativa de cada tipo celular entre pacientes y controles, expresada en puntos porcentuales (pp). La línea vertical discontinua indica ausencia de diferencia estimada. Los valores negativos (izquierda) indican una menor contribución relativa en los pacientes y los positivos (derecha), una mayor contribución. Las líneas horizontales representan los intervalos de confianza del 95 % basados en errores estándar robustos HC3, y los puntos de colores representan la diferencia ajustada estimada para cada tipo celular."
      )
    ),

    heading(
      'Agrupamentos celulares',
      "Cell-type groupings",
      "Agrupaciones celulares"
    ),

    text(
      'Além dos oito tipos celulares individualmente, também foram avaliados agrupamentos celulares mais amplos: neurônios (Ex + In), oligodendroglia (Oli + Opc) e componente vascular (End + Per). Essa síntese ajuda a visualizar tendências transdiagnósticas mais robustas. De forma geral, observou-se redução do agrupamento neuronal e aumento do componente vascular, com sensibilidade ao algoritmo e à coorte utilizada.',
      "In addition to the eight individual cell types, broader cell-type groupings were evaluated: neurons (Ex + In), oligodendroglia (Oli + Opc), and the vascular component (End + Per). This synthesis helps visualize more robust transdiagnostic trends. Overall, lower estimated neuronal contributions and higher vascular contributions were observed, with results sensitive to the algorithm and cohort selected.",
      "Además de los ocho tipos celulares analizados individualmente, se evaluaron agrupaciones celulares más amplias: neuronas (Ex + In), oligodendroglía (Oli + Opc) y componente vascular (End + Per). Esta síntesis ayuda a visualizar tendencias transdiagnósticas más robustas. En general, se observó una menor contribución neuronal estimada y una mayor contribución vascular, con resultados sensibles al algoritmo y a la cohorte utilizada."
    ),

    figure(
      'efeitos_ajustados_grupos.png',
      tri(
        'Forest plot com efeitos ajustados sobre agrupamentos celulares mais amplos: neurônios, oligodendroglia e componente vascular.',
        "Forest plot showing adjusted effects for broader cell-type groupings: neurons, oligodendroglia, and the vascular component.",
        "Gráfico de bosque (forest plot) con los efectos ajustados para agrupaciones celulares más amplias: neuronas, oligodendroglía y componente vascular."
      ),
      tri(
        'Agrupamentos celulares. Pontos: diferenças ajustadas entre pacientes e controles (pp); barras: IC95%; linha tracejada: ausência de diferença. Valores negativos indicam menor contribuição nos pacientes; positivos, maior contribuição. Modelos reajustados após o agrupamento.',
        "Cell-type groupings. Points: adjusted differences between patients and controls (pp); bars: 95% confidence intervals; dashed line: no difference. Negative values indicate a lower contribution in patients, and positive values indicate a higher contribution. Models were refitted after grouping the cell types.",
        "Agrupaciones celulares. Puntos: diferencias ajustadas entre pacientes y controles (pp); barras: intervalos de confianza del 95 %; línea discontinua: ausencia de diferencia. Los valores negativos indican una menor contribución en los pacientes; los positivos, una mayor contribución. Los modelos se volvieron a ajustar tras agrupar los tipos celulares."
      )
    )
  ],

  conclusion: {
    pt: [
      'Este trabalho identificou convergência transcriptômica parcial entre Alzheimer, Parkinson e Huntington, além de indícios de alterações celulares recorrentes, sobretudo em componentes neuronais e vasculares.',
      'Contudo, esses sinais não se mantiveram de forma universal entre coortes, algoritmos e critérios estatísticos.',
      'Assim, a principal contribuição do estudo foi integrar expressão diferencial, enriquecimento funcional e deconvolução celular para distinguir achados mais consistentes de resultados ainda exploratórios.'
    ],
    en: [
      'This study identified partial transcriptomic convergence across Alzheimer’s disease, Parkinson’s disease, and Huntington’s disease, along with evidence of recurrent cellular alterations, particularly in neuronal and vascular components.',
      'However, these signals were not consistently observed across all cohorts, algorithms, and statistical criteria.',
      'Thus, the main contribution of this study was to integrate differential gene expression, functional enrichment, and cellular deconvolution to distinguish more consistent findings from those that remain exploratory.'
    ],
    es: [
      'Este estudio identificó una convergencia transcriptómica parcial entre las enfermedades de Alzheimer, Parkinson y Huntington, además de indicios de alteraciones celulares recurrentes, especialmente en los componentes neuronales y vasculares.',
      'Sin embargo, estas señales no se mantuvieron de forma universal entre las cohortes, los algoritmos y los criterios estadísticos.',
      'Por tanto, la principal contribución del estudio fue integrar la expresión génica diferencial, el enriquecimiento funcional y la deconvolución celular para distinguir los hallazgos más consistentes de los resultados que aún son exploratorios.'
    ]
  },

  // Galeria complementar, exibida após a conclusão.
  figuresTitle: tri(
    'Análise de expressão diferencial — Volcano plots',
    'Differential expression analysis — Volcano plots',
    'Análisis de expresión diferencial — Gráficos de volcán'
  ),

  figuresIntro: tri(
    'O volcano plot mostra a relação entre a magnitude e a direção da alteração de expressão (log2FC, eixo X) e a significância estatística ajustada (−log10(padj), eixo Y). Cada ponto representa um gene: vermelho = expressão aumentada; azul = expressão reduzida; cinza = genes que não atendem aos critérios de expressão diferencial.',
    'A volcano plot shows the magnitude and direction of expression changes (log2FC, x-axis) and adjusted statistical significance (−log10(padj), y-axis). Each point represents a gene: red = increased expression; blue = decreased expression; gray = genes that do not meet the differential expression criteria.',
    'El gráfico de volcán muestra la magnitud y la dirección de los cambios de expresión (log2FC, eje X) y la significación estadística ajustada (−log10(padj), eje Y). Cada punto representa un gen: rojo = expresión aumentada; azul = expresión reducida; gris = genes que no cumplen los criterios de expresión diferencial.'
  ),

  figuresLayout: 'grid',
  figures: [
    figure(
      "volcano_plot_AD.png",
      tri(
        "Volcano plot do conjunto GSE53697 (Alzheimer).",
        "Volcano plot for the GSE53697 dataset (Alzheimer’s disease).",
        "Gráfico de volcán del conjunto de datos GSE53697 (enfermedad de Alzheimer)."
      ),
      tri(
        "Expressão gênica diferencial entre casos e controles — GSE53697 (Alzheimer).",
        "Differential gene expression between cases and controls — GSE53697 (Alzheimer’s disease).",
        "Expresión génica diferencial entre casos y controles — GSE53697 (enfermedad de Alzheimer)."
      )
    ),

    figure(
      "volcano_plot_PD.png",
      tri(
        "Volcano plot do conjunto GSE68719 (Parkinson).",
        "Volcano plot for the GSE68719 dataset (Parkinson’s disease).",
        "Gráfico de volcán del conjunto de datos GSE68719 (enfermedad de Parkinson)."
      ),
      tri(
        "Expressão gênica diferencial entre casos e controles — GSE68719 (Parkinson).",
        "Differential gene expression between cases and controls — GSE68719 (Parkinson’s disease).",
        "Expresión génica diferencial entre casos y controles — GSE68719 (enfermedad de Parkinson)."
      )
    ),

    figure(
      "volcano_plot_HD.png",
      tri(
        "Volcano plot do conjunto GSE64810 (Huntington).",
        "Volcano plot for the GSE64810 dataset (Huntington’s disease).",
        "Gráfico de volcán del conjunto de datos GSE64810 (enfermedad de Huntington)."
      ),
      tri(
        "Expressão gênica diferencial entre casos e controles — GSE64810 (Huntington).",
        "Differential gene expression between cases and controls — GSE64810 (Huntington’s disease).",
        "Expresión génica diferencial entre casos y controles — GSE64810 (enfermedad de Huntington)."
      )
    ),

    figure(
      "volcano_GSE125583.png",
      tri(
        "Volcano plot do conjunto GSE125583 (Alzheimer).",
        "Volcano plot for the GSE125583 dataset (Alzheimer’s disease).",
        "Gráfico de volcán del conjunto de datos GSE125583 (enfermedad de Alzheimer)."
      ),
      tri(
        "Expressão gênica diferencial entre casos e controles — GSE125583 (Alzheimer).",
        "Differential gene expression between cases and controls — GSE125583 (Alzheimer’s disease).",
        "Expresión génica diferencial entre casos y controles — GSE125583 (enfermedad de Alzheimer)."
      )
    ),

    figure(
      "volcano_ROSMAP.png",
      tri(
        "Volcano plot do conjunto ROSMAP (Alzheimer).",
        "Volcano plot for the ROSMAP dataset (Alzheimer’s disease).",
        "Gráfico de volcán del conjunto de datos ROSMAP (enfermedad de Alzheimer)."
      ),
      tri(
        "Expressão gênica diferencial entre casos e controles — ROSMAP (Alzheimer).",
        "Differential gene expression between cases and controls — ROSMAP (Alzheimer’s disease).",
        "Expresión génica diferencial entre casos y controles — ROSMAP (enfermedad de Alzheimer)."
      )
    )
  ],

  results: { pt: [], en: [], es: [] }
};
