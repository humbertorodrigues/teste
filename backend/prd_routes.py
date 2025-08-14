from fastapi import APIRouter, HTTPException, Depends
from typing import List, Optional
import logging
from bson import ObjectId
from datetime import datetime

from models import PRD, PRDInput, PRDResponse, PRDListResponse
from ai_service import ai_service
from database import db

logger = logging.getLogger(__name__)

prd_router = APIRouter(prefix="/api", tags=["PRD"])

def prd_helper(prd) -> dict:
    """Helper para converter documentos MongoDB em dicionários"""
    if prd is None:
        return None
    
    # Converter ObjectId para string se presente
    if "_id" in prd:
        prd["_id"] = str(prd["_id"])
    
    return prd

@prd_router.post("/generate-prd", response_model=PRDResponse)
async def generate_prd(input_data: PRDInput):
    """
    Gera um PRD usando IA baseado nas 3 perguntas do usuário
    """
    try:
        logger.info(f"Iniciando geração de PRD para produto: {input_data.produto[:50]}...")
        
        # Validar entrada
        if not input_data.produto.strip():
            raise HTTPException(status_code=400, detail="Descrição do produto é obrigatória")
        if not input_data.publicoAlvo.strip():
            raise HTTPException(status_code=400, detail="Público-alvo é obrigatório")
        if not input_data.objetivo.strip():
            raise HTTPException(status_code=400, detail="Objetivo é obrigatório")
        
        # Gerar PRD usando IA
        prd_data = await ai_service.generate_prd(
            produto=input_data.produto,
            publico_alvo=input_data.publicoAlvo,
            objetivo=input_data.objetivo
        )
        
        # Criar objeto PRD com dados da IA + inputs do usuário
        prd = PRD(
            nome=prd_data.get("nome", "Produto Sem Nome"),
            tldr=prd_data.get("tldr", ""),
            metas=prd_data.get("metas", {"negocio": [], "usuario": [], "nao_metas": []}),
            historiasUsuario=prd_data.get("historiasUsuario", []),
            requisitosFuncionais=prd_data.get("requisitosFuncionais", {"alta": [], "media": [], "baixa": []}),
            experienciaUsuario=prd_data.get("experienciaUsuario", []),
            narrativa=prd_data.get("narrativa", ""),
            metricas=prd_data.get("metricas", []),
            marcos=prd_data.get("marcos", []),
            userInputs=input_data
        )
        
        # Salvar no MongoDB
        prd_dict = prd.dict()
        result = await db.prds.insert_one(prd_dict)
        
        # Update the document with the MongoDB ObjectId as the main ID
        await db.prds.update_one(
            {"_id": result.inserted_id},
            {"$set": {"id": str(result.inserted_id)}}
        )
        
        # Update the PRD object with the correct ID
        prd.id = str(result.inserted_id)
        
        logger.info(f"PRD gerado e salvo com sucesso. ID: {prd.id}")
        
        return PRDResponse(
            success=True,
            data=prd,
            message="PRD gerado com sucesso"
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erro ao gerar PRD: {str(e)}")
        return PRDResponse(
            success=False,
            data=None,
            message="Erro interno do servidor",
            error=str(e)
        )

@prd_router.get("/prds", response_model=PRDListResponse)
async def list_prds(limit: int = 50, offset: int = 0):
    """
    Lista PRDs gerados com paginação
    """
    try:
        logger.info(f"Listando PRDs - limit: {limit}, offset: {offset}")
        
        # Buscar PRDs com paginação
        cursor = db.prds.find().sort("createdAt", -1).skip(offset).limit(limit)
        prds = await cursor.to_list(length=limit)
        
        # Contar total
        total = await db.prds.count_documents({})
        
        # Converter para objetos PRD
        prd_objects = []
        for prd_doc in prds:
            prd_doc = prd_helper(prd_doc)
            if prd_doc:
                # Garantir que userInputs existe
                if "userInputs" not in prd_doc:
                    prd_doc["userInputs"] = {
                        "produto": prd_doc.get("nome", ""),
                        "publicoAlvo": "Não especificado",
                        "objetivo": "Não especificado"
                    }
                prd_objects.append(PRD(**prd_doc))
        
        logger.info(f"Listados {len(prd_objects)} PRDs de {total} total")
        
        return PRDListResponse(
            success=True,
            data=prd_objects,
            total=total,
            message=f"Listados {len(prd_objects)} PRDs"
        )
        
    except Exception as e:
        logger.error(f"Erro ao listar PRDs: {str(e)}")
        return PRDListResponse(
            success=False,
            data=[],
            total=0,
            message="Erro ao listar PRDs"
        )

@prd_router.get("/prds/{prd_id}", response_model=PRDResponse)
async def get_prd(prd_id: str):
    """
    Busca um PRD específico por ID
    """
    try:
        logger.info(f"Buscando PRD com ID: {prd_id}")
        
        # Tentar buscar por ObjectId ou por string ID
        query = {}
        if len(prd_id) == 24:  # ObjectId format
            try:
                query = {"_id": ObjectId(prd_id)}
            except:
                query = {"id": prd_id}
        else:
            query = {"id": prd_id}
        
        prd_doc = await db.prds.find_one(query)
        
        if not prd_doc:
            raise HTTPException(status_code=404, detail="PRD não encontrado")
        
        prd_doc = prd_helper(prd_doc)
        
        # Garantir que userInputs existe
        if "userInputs" not in prd_doc:
            prd_doc["userInputs"] = {
                "produto": prd_doc.get("nome", ""),
                "publicoAlvo": "Não especificado",
                "objetivo": "Não especificado"
            }
        
        prd = PRD(**prd_doc)
        
        logger.info(f"PRD encontrado: {prd.nome}")
        
        return PRDResponse(
            success=True,
            data=prd,
            message="PRD encontrado"
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erro ao buscar PRD: {str(e)}")
        return PRDResponse(
            success=False,
            data=None,
            message="Erro ao buscar PRD",
            error=str(e)
        )

@prd_router.delete("/prds/{prd_id}")
async def delete_prd(prd_id: str):
    """
    Deleta um PRD específico
    """
    try:
        logger.info(f"Deletando PRD com ID: {prd_id}")
        
        # Tentar deletar por ObjectId ou por string ID
        query = {}
        if len(prd_id) == 24:  # ObjectId format
            try:
                query = {"_id": ObjectId(prd_id)}
            except:
                query = {"id": prd_id}
        else:
            query = {"id": prd_id}
        
        result = await db.prds.delete_one(query)
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="PRD não encontrado")
        
        logger.info(f"PRD deletado com sucesso")
        
        return {"success": True, "message": "PRD deletado com sucesso"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erro ao deletar PRD: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erro ao deletar PRD: {str(e)}")