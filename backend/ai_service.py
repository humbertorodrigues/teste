import os
import json
import logging
from typing import Dict, Any, Optional
from emergentintegrations.llm.chat import LlmChat, UserMessage
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

class AIService:
    def __init__(self):
        self.api_key = os.environ.get('EMERGENT_LLM_KEY')
        if not self.api_key:
            raise ValueError("EMERGENT_LLM_KEY não encontrada nas variáveis de ambiente")
        
        # Usar Claude 3.7 Sonnet para melhor geração de conteúdo estruturado
        self.model_provider = "anthropic"
        self.model_name = "claude-3-7-sonnet-20250219"
        
    def _get_prd_prompt(self, produto: str, publico_alvo: str, objetivo: str) -> str:
        return f"""Você é um especialista em Product Management. Crie um PRD (Product Requirements Document) completo e detalhado baseado nas informações fornecidas.

INFORMAÇÕES DO PRODUTO:
- Produto/Feature: {produto}
- Público-Alvo: {publico_alvo}  
- Objetivo Principal: {objetivo}

Gere um PRD seguindo EXATAMENTE esta estrutura JSON (retorne APENAS o JSON, sem texto adicional):

{{
  "nome": "Nome do produto (extraia/gere um nome conciso baseado na descrição)",
  "tldr": "Resumo executivo de 2-3 frases - o que é, para quem é, por que é importante",
  "metas": {{
    "negocio": ["3-4 metas de negócio específicas e mensuráveis"],
    "usuario": ["3-4 metas do usuário - o que eles querem alcançar"],
    "nao_metas": ["3-4 itens que NÃO são objetivos deste produto"]
  }},
  "historiasUsuario": [
    {{
      "persona": "Nome - Tipo de usuário",
      "trabalho": "Como [persona], quero [ação/objetivo] para [benefício/razão]"
    }},
    {{
      "persona": "Nome - Tipo de usuário", 
      "trabalho": "Como [persona], quero [ação/objetivo] para [benefício/razão]"
    }},
    {{
      "persona": "Nome - Tipo de usuário",
      "trabalho": "Como [persona], quero [ação/objetivo] para [benefício/razão]"
    }}
  ],
  "requisitosFuncionais": {{
    "alta": ["4-5 requisitos críticos para MVP"],
    "media": ["3-4 requisitos importantes mas não bloqueantes"],
    "baixa": ["3-4 requisitos nice-to-have para versões futuras"]
  }},
  "experienciaUsuario": [
    {{
      "etapa": "Nome da etapa",
      "descricao": "Descrição detalhada do que acontece nesta etapa da jornada"
    }},
    {{
      "etapa": "Nome da etapa",
      "descricao": "Descrição detalhada do que acontece nesta etapa da jornada"
    }},
    {{
      "etapa": "Nome da etapa", 
      "descricao": "Descrição detalhada do que acontece nesta etapa da jornada"
    }},
    {{
      "etapa": "Nome da etapa",
      "descricao": "Descrição detalhada do que acontece nesta etapa da jornada"
    }}
  ],
  "narrativa": "Uma história detalhada de 'um dia na vida' de um usuário típico usando o produto - deve ser envolvente e específica, mostrando como o produto se encaixa naturalmente no dia-a-dia",
  "metricas": [
    "Métrica específica com meta (ex: Taxa de conversão > 15%)",
    "Métrica específica com meta",
    "Métrica específica com meta", 
    "Métrica específica com meta",
    "Métrica específica com meta"
  ],
  "marcos": [
    {{
      "fase": "MVP (Prazo estimado)",
      "entregas": "Principais entregas e funcionalidades desta fase"
    }},
    {{
      "fase": "Beta (Prazo estimado)",
      "entregas": "Principais entregas e funcionalidades desta fase"
    }},
    {{
      "fase": "V1 (Prazo estimado)",
      "entregas": "Principais entregas e funcionalidades desta fase"  
    }},
    {{
      "fase": "V2+ (Prazo estimado)",
      "entregas": "Principais entregas e funcionalidades desta fase"
    }}
  ]
}}

INSTRUÇÕES IMPORTANTES:
1. Retorne APENAS o JSON válido, sem explicações ou texto adicional
2. Use dados realistas e específicos baseados no contexto fornecido
3. Seja detalhado e profissional - este PRD será usado por uma equipe real
4. Todas as metas e métricas devem ser específicas e mensuráveis
5. A narrativa deve ser rica em detalhes e mostrar valor real
6. Requisitos devem ser técnicos e implementáveis
7. Use o contexto do público-alvo para personalizar personas e jornadas"""

    async def generate_prd(self, produto: str, publico_alvo: str, objetivo: str) -> Dict[str, Any]:
        """
        Gera um PRD usando IA baseado nas entradas do usuário
        
        Args:
            produto: Descrição do produto/feature
            publico_alvo: Público-alvo detalhado
            objetivo: Objetivo principal
            
        Returns:
            Dict contendo o PRD estruturado
            
        Raises:
            Exception: Se houver erro na geração ou parsing do JSON
        """
        try:
            logger.info(f"Gerando PRD para produto: {produto[:50]}...")
            
            # Inicializar o chat
            chat = LlmChat(
                api_key=self.api_key,
                session_id=f"prd_generation_{produto[:20]}",
                system_message="Você é um especialista em Product Management com 10+ anos de experiência criando PRDs para produtos de sucesso."
            ).with_model(self.model_provider, self.model_name)
            
            # Criar mensagem do usuário
            prompt = self._get_prd_prompt(produto, publico_alvo, objetivo)
            user_message = UserMessage(text=prompt)
            
            # Enviar mensagem e obter resposta
            logger.info("Enviando prompt para IA...")
            response = await chat.send_message(user_message)
            
            logger.info(f"Resposta da IA recebida: {len(response)} caracteres")
            
            # Parse da resposta JSON
            try:
                # Limpar resposta removendo markdown ou texto extra
                clean_response = response.strip()
                if clean_response.startswith('```json'):
                    clean_response = clean_response.replace('```json', '').replace('```', '').strip()
                elif clean_response.startswith('```'):
                    clean_response = clean_response.replace('```', '').strip()
                
                prd_data = json.loads(clean_response)
                logger.info("PRD gerado e parseado com sucesso")
                return prd_data
                
            except json.JSONDecodeError as e:
                logger.error(f"Erro ao fazer parse do JSON: {e}")
                logger.error(f"Resposta da IA: {response[:500]}...")
                raise Exception(f"Erro ao processar resposta da IA: JSON inválido - {str(e)}")
                
        except Exception as e:
            logger.error(f"Erro ao gerar PRD: {str(e)}")
            raise Exception(f"Erro ao gerar PRD: {str(e)}")

# Instância global do serviço
ai_service = AIService()