# Contratos de Integração - Gerador de PRD

## API Contracts

### POST /api/generate-prd
**Request:**
```json
{
  "produto": "string - Descrição do produto/feature",
  "publicoAlvo": "string - Público-alvo detalhado", 
  "objetivo": "string - Objetivo principal do produto"
}
```

**Response:**
```json
{
  "id": "string - UUID do PRD gerado",
  "nome": "string - Nome extraído/gerado para o produto",
  "tldr": "string - Resumo executivo",
  "metas": {
    "negocio": ["array de strings"],
    "usuario": ["array de strings"], 
    "nao_metas": ["array de strings"]
  },
  "historiasUsuario": [
    {
      "persona": "string",
      "trabalho": "string"
    }
  ],
  "requisitosFuncionais": {
    "alta": ["array de strings"],
    "media": ["array de strings"],
    "baixa": ["array de strings"]
  },
  "experienciaUsuario": [
    {
      "etapa": "string",
      "descricao": "string"
    }
  ],
  "narrativa": "string - História do dia na vida",
  "metricas": ["array de strings"],
  "marcos": [
    {
      "fase": "string",
      "entregas": "string"
    }
  ],
  "createdAt": "datetime",
  "userInputs": {
    "produto": "string",
    "publicoAlvo": "string", 
    "objetivo": "string"
  }
}
```

### GET /api/prds
**Response:** Array de PRDs gerados

### GET /api/prds/{id}
**Response:** PRD específico por ID

## Dados Mockados para Substituir

**Arquivo:** `/app/frontend/src/data/mock.js`
- `mockPRD` - será substituído por chamada real à API
- `defaultFormData` - continua sendo usado para estado inicial do form

## Implementação Backend

### Modelos MongoDB
- **PRD Document**: Armazenar PRDs gerados com estrutura completa
- **Session tracking**: Para histórico de gerações

### Integração IA
- **Provider**: Emergent LLM (chave universal)
- **Model**: claude-3-7-sonnet-20250219 (melhor para geração de conteúdo estruturado)
- **Prompt System**: Template detalhado para gerar PRDs seguindo exatamente a estrutura desejada

### Endpoints Backend
1. `POST /api/generate-prd` - Gera PRD usando IA
2. `GET /api/prds` - Lista PRDs salvos  
3. `GET /api/prds/{id}` - Busca PRD específico

## Integração Frontend-Backend

### Substituições no Frontend
1. Remover import de `mockPRD` em `PRDGenerator.jsx`
2. Substituir chamada mock por `axios.post('/api/generate-prd', formData)`
3. Adicionar tratamento de erro para falhas na API
4. Adicionar loading state real durante chamada da API

### Fluxo Completo
1. Usuário preenche 3 perguntas
2. Frontend envia dados para `POST /api/generate-prd`
3. Backend processa com IA (Claude via Emergent LLM)
4. IA retorna PRD estruturado
5. Backend salva no MongoDB
6. Frontend recebe e exibe PRD gerado
7. Usuário pode visualizar histórico em futuras melhorias

## Prompt Template para IA
Criar prompt detalhado que instrui a IA a gerar PRD seguindo exatamente:
- 8 seções obrigatórias
- Formato JSON estruturado  
- Conteúdo relevante baseado nas 3 entradas do usuário
- Tom profissional e detalhado