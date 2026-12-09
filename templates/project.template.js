// Copie para projectContent/nome-do-projeto/data.js e ajuste os campos.
const tri=(pt,en,es)=>({pt,en,es});
export default {
  id:'novo-projeto', featured:false,
  cover:'assets/rna.svg',
  categories:['bioinformatics'], topics:['transcriptomics'],
  tags:['rna-seq'], technologies:[],
  github:'', demo:'', report:'', dataset:'',
  // report e dataset também aceitam [{label:tri('Nome','Name','Nombre'),url:'https://...'}].
  title:tri('Título do projeto','Project title','Título del proyecto'),
  summary:tri('Resumo curto.','Short summary.','Resumen breve.'),
  body:tri(['Contexto e objetivo.'],['Background and objective.'],['Contexto y objetivo.']),
  methods:tri(['Metodologia.'],['Methods.'],['Metodología.']),
  resultBlocks:[
    {type:'heading',text:tri('Primeiro resultado','First result','Primer resultado')},
    {type:'text',text:tri('Descreva o resultado.','Describe the result.','Describe el resultado.')},
    // Descomente e ajuste depois de adicionar uma imagem real à pasta:
    // {type:'figure',src:'projectContent/novo-projeto/grafico.png',
    //   alt:tri('Descrição','Description','Descripción'),
    //   caption:tri('Figura 1. Legenda.','Figure 1. Caption.','Figura 1. Leyenda.')},
    {type:'text',text:tri('Interpretação.','Interpretation.','Interpretación.')}
  ],
  conclusion:tri(['Conclusão.'],['Conclusion.'],['Conclusión.']),
  results:tri([],[],[]), figures:[]
};
