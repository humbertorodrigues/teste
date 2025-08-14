// Mock data para o gerador de PRD
export const mockPRD = {
  nome: "Sistema de Recomendações Inteligentes",
  tldr: "Um sistema de recomendações baseado em IA que analisa o comportamento do usuário e preferências para sugerir produtos relevantes, aumentando conversões em 35% e melhorando a experiência do cliente.",
  metas: {
    negocio: [
      "Aumentar taxa de conversão em 30-40%",
      "Reduzir taxa de abandono de carrinho em 25%",
      "Incrementar receita por usuário em 20%"
    ],
    usuario: [
      "Descobrir produtos relevantes rapidamente",
      "Receber sugestões personalizadas",
      "Economizar tempo na busca por produtos"
    ],
    nao_metas: [
      "Não é um sistema de busca tradicional",
      "Não substitui navegação por categorias",
      "Não funciona sem dados históricos do usuário"
    ]
  },
  historiasUsuario: [
    {
      persona: "Maria - Cliente Frequente",
      trabalho: "Como cliente que compra regularmente, quero receber recomendações baseadas em meu histórico para descobrir novos produtos que me interessem."
    },
    {
      persona: "João - Novo Cliente",
      trabalho: "Como novo cliente, quero ver produtos populares e bem avaliados para facilitar minha primeira compra."
    },
    {
      persona: "Ana - Comprador Indeciso",
      trabalho: "Como alguém que demora para decidir, quero ver produtos similares e alternativos para comparar antes de comprar."
    }
  ],
  requisitosFuncionais: {
    alta: [
      "Algoritmo de recomendação baseado em comportamento",
      "Integração com catálogo de produtos",
      "Tracking de interações do usuário",
      "API de recomendações em tempo real"
    ],
    media: [
      "Dashboard de métricas e performance",
      "Segmentação de usuários",
      "A/B testing para algoritmos",
      "Cache inteligente de recomendações"
    ],
    baixa: [
      "Recomendações por sazonalidade",
      "Integração com reviews de produtos",
      "Exportação de relatórios",
      "Configurações manuais de peso"
    ]
  },
  experienciaUsuario: [
    {
      etapa: "Primeira Visita",
      descricao: "Usuário vê produtos populares e trending na homepage"
    },
    {
      etapa: "Navegação",
      descricao: "Sistema trackeia cliques, tempo de permanência e produtos visualizados"
    },
    {
      etapa: "Produto Específico",
      descricao: "Mostra 'Produtos Similares' e 'Quem viu este item também viu'"
    },
    {
      etapa: "Carrinho",
      descricao: "Sugere complementos e up-sells baseados nos itens selecionados"
    },
    {
      etapa: "Pós-Compra",
      descricao: "Recomenda produtos relacionados para próximas compras"
    }
  ],
  narrativa: "Maria acorda e abre o app da loja. Imediatamente vê sugestões personalizadas baseadas em suas compras anteriores de produtos de beleza. Clica em um creme hidratante recomendado e vê sugestões de produtos complementares como tônico e sérum. Adiciona o creme ao carrinho e o sistema sugere um kit completo com desconto. Durante o checkout, recebe uma oferta de um produto premium que combina com seu perfil. Finaliza a compra satisfeita com as descobertas relevantes que fez.",
  metricas: [
    "Taxa de clique em recomendações (meta: >15%)",
    "Conversão de recomendações (meta: >8%)",
    "Receita gerada por recomendações (meta: 25% do total)",
    "Tempo de sessão médio (meta: +20%)",
    "NPS relacionado à descoberta de produtos (meta: >70)"
  ],
  marcos: [
    {
      fase: "MVP (Mês 1-2)",
      entregas: "Algoritmo básico, integração com catálogo, tracking inicial"
    },
    {
      fase: "Beta (Mês 3-4)",
      entregas: "Recomendações em tempo real, dashboard básico, testes A/B"
    },
    {
      fase: "V1 (Mês 5-6)",
      entregas: "Segmentação avançada, otimizações de performance, métricas completas"
    },
    {
      fase: "V2 (Mês 7-8)",
      entregas: "ML avançado, sazonalidade, integrações adicionais"
    }
  ]
};

export const defaultFormData = {
  produto: "",
  publicoAlvo: "",
  objetivo: ""
};