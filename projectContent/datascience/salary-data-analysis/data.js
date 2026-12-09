// Projeto de ciência de dados. Caminhos relativos à raiz do site.
export default {
  id: "analise-de-salarios",
  categories: ["data-science"],
  topics: ["data-analysis"],
  featured: false,
  cover: "projectContent/datascience/salary-data-analysis/salary_cover.svg",

  title: {
    pt: "Análise de salários e modelos de trabalho na área de dados",
    en: "Salary and Work Arrangement Analysis in the Data Industry",
    es: "Análisis de salarios y modalidades de trabajo en el sector de datos"
  },

  summary: {
    pt: "Dashboard interativo para explorar salários, níveis de senioridade e modalidades de trabalho na área de dados, com Python, Streamlit e Plotly.",
    en: "An interactive dashboard for exploring salaries, experience levels and work arrangements in the data industry using Python, Streamlit and Plotly.",
    es: "Dashboard interactivo para explorar salarios, niveles de experiencia y modalidades de trabajo en el sector de datos con Python, Streamlit y Plotly."
  },

  body: {
    pt: ["Projeto desenvolvido no contexto da Imersão Dados, abrangendo a limpeza e transformação de uma base de salários, a análise exploratória e a construção de um dashboard interativo. A aplicação permite investigar a distribuição de salários anuais em USD, comparar níveis de senioridade e tipos de contrato, explorar modalidades de trabalho e visualizar a distribuição geográfica da remuneração de cientistas de dados."],
    en: ["Developed in the context of the Data Immersion program, this project covers salary data cleaning and transformation, exploratory data analysis, and the development of an interactive dashboard. The application enables users to examine annual salary distributions in USD, compare experience levels and employment types, explore work arrangements, and visualize the geographical distribution of data scientist compensation."],
    es: ["Proyecto desarrollado en el contexto de la Inmersión de Datos, que abarca la limpieza y transformación de una base de salarios, el análisis exploratorio y la construcción de un dashboard interactivo. La aplicación permite examinar la distribución de salarios anuales en USD, comparar niveles de experiencia y tipos de contrato, explorar modalidades de trabajo y visualizar la distribución geográfica de la remuneración de científicos de datos."]
  },

  methods: {
    pt: [
      "Limpeza, tratamento de valores ausentes, padronização de categorias e conversão de tipos com Pandas.",
      "Análise exploratória com estatística descritiva, Matplotlib, Seaborn e Plotly.",
      "Conversão de códigos de países de ISO-2 para ISO-3 com pycountry para visualização geográfica.",
      "Desenvolvimento de dashboard em Streamlit com filtros reativos e visualizações interativas em Plotly."
    ],
    en: [
      "Data cleaning, missing value handling, category standardization and type conversion with Pandas.",
      "Exploratory data analysis using descriptive statistics, Matplotlib, Seaborn and Plotly.",
      "Conversion of ISO-2 country codes to ISO-3 with pycountry for geographical visualization.",
      "Streamlit dashboard development with reactive filters and interactive Plotly visualizations."
    ],
    es: [
      "Limpieza de datos, tratamiento de valores ausentes, estandarización de categorías y conversión de tipos con Pandas.",
      "Análisis exploratorio mediante estadística descriptiva, Matplotlib, Seaborn y Plotly.",
      "Conversión de códigos de países de ISO-2 a ISO-3 con pycountry para la visualización geográfica.",
      "Desarrollo de un dashboard en Streamlit con filtros reactivos y visualizaciones interactivas en Plotly."
    ]
  },

  results: {
    pt: [
      "Filtros por ano, senioridade e tipo de contrato.",
      "Quatro indicadores dinâmicos: salário médio, salário máximo, total de registros e cargo mais frequente.",
      "Comparação do salário médio e da variação percentual entre níveis consecutivos de senioridade, além de boxplots e histogramas salariais.",
      "Visualização da proporção de modalidades de trabalho e comparação dos salários médios por tipo de contrato.",
      "Mapa coroplético do salário médio de cientistas de dados por país de residência e tabela detalhada dos registros filtrados."
    ],
    en: [
      "Filters by year, experience level and employment type.",
      "Four dynamic indicators: average salary, maximum salary, total records and most frequent job title.",
      "Comparison of average salaries and percentage differences between consecutive experience levels, alongside salary box plots and histograms.",
      "Visualization of work arrangement proportions and comparison of average salaries by employment type.",
      "Choropleth map of average data scientist salaries by country of residence and a detailed table of filtered records."
    ],
    es: [
      "Filtros por año, nivel de experiencia y tipo de contrato.",
      "Cuatro indicadores dinámicos: salario medio, salario máximo, total de registros y puesto más frecuente.",
      "Comparación del salario medio y de la variación porcentual entre niveles consecutivos de experiencia, además de diagramas de caja e histogramas salariales.",
      "Visualización de la proporción de modalidades de trabajo y comparación de salarios medios por tipo de contrato.",
      "Mapa coroplético del salario medio de científicos de datos por país de residencia y tabla detallada de los registros filtrados."
    ]
  },

  tags: ["data-analysis", "data-cleaning", "eda", "data-visualization"],
  technologies: ["python", "pandas", "streamlit", "plotly", "matplotlib", "seaborn", "pycountry"],

  github: "https://github.com/AnnaVBB/Analise_de_salarios",
  demo: "https://imersaodedadossalarios.streamlit.app/",
  dataset: [
    {
      label: {
        pt: "Base de dados original (salários)",
        en: "Original salary dataset",
        es: "Base de datos original (salarios)"
      },
      url: "https://github.com/guilhermeonrails/data-jobs/blob/main/salaries.csv"
    },
    {
      label: {
        pt: "Base de dados tratada",
        en: "Processed dataset",
        es: "Base de datos procesada"
      },
      url: "https://github.com/AnnaVBB/Analise_de_salarios/blob/main/dados-imersao-final.csv"
    }
  ],

  // Caminhos relativos à raiz pública do portfólio.
  figures: [
    {
      "src": "projectContent/datascience/salary-data-analysis/dashboard_overview.png",
      "alt": {"pt": "Dashboard com filtros e quatro indicadores", "en": "Dashboard with filters and four indicators", "es": "Dashboard con filtros y cuatro indicadores"},
      "caption": {
        "pt": "Visão geral do dashboard com filtros, indicadores salariais e comparação por senioridade.",
        "en": "Dashboard overview with filters, salary indicators and comparisons by experience level.",
        "es": "Vista general del dashboard con filtros, indicadores salariales y comparación por nivel de experiencia."
      }
    },
    {
      "src": "projectContent/datascience/salary-data-analysis/salary_world_map.png",
      "alt": {"pt": "Mapa mundial de salários médios", "en": "World map of average salaries", "es": "Mapa mundial de salarios medios"},
      "caption": {
        "pt": "Mapa coroplético do salário médio de cientistas de dados por país.",
        "en": "Choropleth map of average data scientist salaries by country.",
        "es": "Mapa coroplético del salario medio de científicos de datos por país."
      }
    }
  ]
};
