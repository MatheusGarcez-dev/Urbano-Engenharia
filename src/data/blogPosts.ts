export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  category: string;
  readTime: string;
  coverSrc: string;
  content: string[];
};

const blogCoverMap = import.meta.glob(
  "../../imagens-portfolio/obras-prontas-otimizado/**/*.{webp,WEBP}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
) as Record<string, string>;

const blogCovers = Object.values(blogCoverMap).sort();

function getCover(idx: number): string {
  if (blogCovers.length === 0) return "";
  return blogCovers[idx % blogCovers.length] ?? "";
}

type BlogPostInput = Omit<BlogPost, "coverSrc">;

const basePosts: BlogPostInput[] = [
  {
    slug: "padrao-urbano-de-qualidade",
    title: "O Padrão Urbano de Qualidade na prática",
    excerpt: "Como método, planejamento e controle técnico transformam a previsibilidade da obra.",
    date: "2026-05-01",
    category: "Gestão de obra",
    readTime: "4 min",
    content: [
      "O Padrão Urbano de Qualidade começa no planejamento detalhado e se mantém no dia a dia da obra.",
      "Com gestão técnica, cronogramas e transparência, reduzimos imprevistos e damos previsibilidade para a família.",
      "Ao final, a entrega é consequência de etapas bem conduzidas do início ao fim.",
    ],
  },
  {
    slug: "como-planejar-um-financiamento",
    title: "Como planejar um financiamento para construção",
    excerpt: "Entenda as etapas e organize informações para alinhar com a liberação do banco.",
    date: "2026-04-18",
    category: "Planejamento financeiro",
    readTime: "5 min",
    content: [
      "Financiamento funciona melhor quando a obra está bem planejada e com premissas claras.",
      "A Urbano orienta a estruturação do financiamento alinhada ao cronograma e aos documentos necessários.",
      "O objetivo é simplificar a jornada e manter o padrão de qualidade.",
    ],
  },
  {
    slug: "checklist-antes-de-comecar-a-obra",
    title: "Checklist essencial antes de iniciar a obra",
    excerpt: "Documentação, orçamento, cronograma e responsabilidades para começar com segurança.",
    date: "2026-04-02",
    category: "Planejamento",
    readTime: "6 min",
    content: [
      "Antes do primeiro dia de obra, o alinhamento entre projeto, orçamento e cronograma evita retrabalho e decisões emergenciais.",
      "Definir escopo, padrão de acabamento e marcos financeiros ajuda a manter previsibilidade durante a execução.",
      "Uma equipe técnica organizada reduz riscos e melhora a comunicação com todos os envolvidos.",
    ],
  },
  {
    slug: "como-evitar-atrasos-na-construcao",
    title: "Como reduzir atrasos na construção residencial",
    excerpt: "Boas práticas de gestão para proteger prazo sem comprometer qualidade.",
    date: "2026-03-19",
    category: "Cronograma",
    readTime: "5 min",
    content: [
      "Atrasos geralmente surgem por falta de planejamento detalhado, compras fora de sequência ou mudanças frequentes sem análise de impacto.",
      "Com cronograma realista, controle de suprimentos e acompanhamento técnico constante, o avanço da obra ganha ritmo e consistência.",
      "Quando há ajustes necessários, o ideal é replanejar rapidamente e comunicar os impactos com transparência.",
    ],
  },
  {
    slug: "acabamentos-o-que-impacta-no-custo",
    title: "Acabamentos: o que realmente impacta no custo final",
    excerpt: "Como escolher materiais com equilíbrio entre estética, durabilidade e orçamento.",
    date: "2026-03-04",
    category: "Acabamentos",
    readTime: "7 min",
    content: [
      "A fase de acabamentos concentra decisões que afetam custo, manutenção e percepção de qualidade do imóvel.",
      "Comparar materiais apenas por preço unitário pode gerar custos maiores no médio prazo, especialmente em áreas de uso intenso.",
      "A melhor decisão combina desempenho técnico, estilo do projeto e viabilidade financeira global da obra.",
    ],
  },
  {
    slug: "obra-alto-padrao-transparencia-com-cliente",
    title: "Transparência na obra de alto padrão: como funciona",
    excerpt: "Relatórios, marcos e comunicação clara para o cliente acompanhar tudo com confiança.",
    date: "2026-02-20",
    category: "Relacionamento",
    readTime: "4 min",
    content: [
      "Transparência é pilar central em obras de alto padrão, porque decisões precisam ser rápidas e bem fundamentadas.",
      "Relatórios de progresso, registros visuais e reuniões de alinhamento mantêm o cliente informado sobre prazo, custos e próximos passos.",
      "Com comunicação clara, a obra evolui com menos ruído e maior segurança para todas as partes.",
    ],
  },
  {
    slug: "fundacao-e-estrutura-pontos-de-atencao",
    title: "Fundação e estrutura: pontos críticos para uma obra segura",
    excerpt: "Entenda por que essa etapa define desempenho e vida útil da construção.",
    date: "2026-02-05",
    category: "Engenharia",
    readTime: "6 min",
    content: [
      "Fundação e estrutura são decisivas para segurança, estabilidade e desempenho de toda a residência.",
      "Investigar solo, definir soluções compatíveis e executar com rigor técnico reduz riscos futuros e custo de manutenção.",
      "Quando essa base é bem conduzida, as etapas seguintes ganham produtividade e qualidade de acabamento.",
    ],
  },
];

export const blogPosts: BlogPost[] = basePosts.map((post, idx) => ({
  ...post,
  coverSrc: getCover(idx),
}));

