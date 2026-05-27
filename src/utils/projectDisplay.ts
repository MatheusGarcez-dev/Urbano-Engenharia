/** Título genérico para os projetos na UI (não expõe nome de arquivo). */
export function getProjectDisplayTitle(): string {
  return "Obra residencial";
}

/** Referência técnica — desativada enquanto não houver metadado próprio. */
export function getProjectReference(): string | null {
  return null;
}

export function getProjectHighlights(title: string): string[] {
  const base = [
    "Planejamento e execução com padrão Urbano de qualidade",
    "Acompanhamento técnico em todas as etapas da obra",
    "Acabamentos e entrega alinhados ao projeto aprovado",
  ];

  if (/casa\s+ouro|ouro/i.test(title)) {
    return [
      "Arquitetura contemporânea com linhas limpas e volumes marcantes",
      "Integração entre áreas sociais, piscina e paisagismo",
      ...base.slice(1),
    ];
  }

  if (/michelangelo/i.test(title)) {
    return [
      "Projeto residencial com atenção aos detalhes construtivos",
      "Soluções estruturais e de acabamento de alto padrão",
      ...base.slice(1),
    ];
  }

  return base;
}
