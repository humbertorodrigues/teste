from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from datetime import datetime
import uuid

class PRDInput(BaseModel):
    produto: str = Field(..., description="Descrição do produto ou feature")
    publicoAlvo: str = Field(..., description="Público-alvo detalhado")
    objetivo: str = Field(..., description="Objetivo principal do produto")

class Meta(BaseModel):
    negocio: List[str] = Field(default_factory=list, description="Metas de negócio")
    usuario: List[str] = Field(default_factory=list, description="Metas do usuário")
    nao_metas: List[str] = Field(default_factory=list, description="Não metas")

class HistoriaUsuario(BaseModel):
    persona: str = Field(..., description="Nome da persona")
    trabalho: str = Field(..., description="Trabalho a ser feito (job to be done)")

class RequisitosFuncionais(BaseModel):
    alta: List[str] = Field(default_factory=list, description="Requisitos de alta prioridade")
    media: List[str] = Field(default_factory=list, description="Requisitos de média prioridade")
    baixa: List[str] = Field(default_factory=list, description="Requisitos de baixa prioridade")

class EtapasExperiencia(BaseModel):
    etapa: str = Field(..., description="Nome da etapa")
    descricao: str = Field(..., description="Descrição da etapa")

class Marco(BaseModel):
    fase: str = Field(..., description="Nome da fase")
    entregas: str = Field(..., description="Entregas da fase")

class PRD(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nome: str = Field(..., description="Nome do produto extraído/gerado")
    tldr: str = Field(..., description="Resumo executivo")
    metas: Meta = Field(..., description="Metas estruturadas")
    historiasUsuario: List[HistoriaUsuario] = Field(..., description="Histórias de usuário")
    requisitosFuncionais: RequisitosFuncionais = Field(..., description="Requisitos funcionais por prioridade")
    experienciaUsuario: List[EtapasExperiencia] = Field(..., description="Jornada do usuário")
    narrativa: str = Field(..., description="Um dia na vida - narrativa")
    metricas: List[str] = Field(..., description="Métricas de sucesso")
    marcos: List[Marco] = Field(..., description="Marcos e sequenciamento")
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    userInputs: PRDInput = Field(..., description="Entradas originais do usuário")

    class Config:
        json_encoders = {
            datetime: lambda dt: dt.isoformat()
        }

class PRDResponse(BaseModel):
    success: bool = Field(True, description="Status da operação")
    data: Optional[PRD] = Field(None, description="Dados do PRD gerado")
    message: str = Field("PRD gerado com sucesso", description="Mensagem de resposta")
    error: Optional[str] = Field(None, description="Mensagem de erro, se houver")

class PRDListResponse(BaseModel):
    success: bool = Field(True, description="Status da operação")
    data: List[PRD] = Field(default_factory=list, description="Lista de PRDs")
    total: int = Field(0, description="Total de PRDs")
    message: str = Field("PRDs listados com sucesso", description="Mensagem de resposta")