import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { ArrowRight, FileText, Target, Users, Lightbulb, AlertCircle } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const defaultFormData = {
  produto: "",
  publicoAlvo: "",
  objetivo: ""
};

const PRDGenerator = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(defaultFormData);
  const [prd, setPrd] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    
    try {
      const response = await axios.post(`${API}/generate-prd`, {
        produto: formData.produto,
        publicoAlvo: formData.publicoAlvo,
        objetivo: formData.objetivo
      });

      if (response.data.success) {
        setPrd(response.data.data);
        setStep(2);
      } else {
        setError(response.data.error || 'Erro ao gerar PRD');
      }
    } catch (err) {
      console.error('Erro ao gerar PRD:', err);
      setError(
        err.response?.data?.detail || 
        err.response?.data?.error || 
        'Erro ao conectar com o servidor. Tente novamente.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNewPRD = () => {
    setStep(1);
    setFormData(defaultFormData);
    setPrd(null);
    setError(null);
  };

  if (step === 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-6">
                <FileText className="w-8 h-8 text-emerald-600" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Gerador de PRD
              </h1>
              <p className="text-lg text-gray-600">
                Responda 3 perguntas simples e receba um PRD completo gerado por IA
              </p>
            </div>

            {/* Form */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-emerald-700">
                  <Lightbulb className="w-5 h-5" />
                  Vamos começar!
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Pergunta 1 */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold text-gray-800 flex items-center gap-2">
                    <Target className="w-4 h-4 text-emerald-600" />
                    1. Qual produto ou feature você quer documentar?
                  </Label>
                  <Textarea
                    placeholder="Ex: Sistema de recomendações para e-commerce, App de delivery, Feature de chat em tempo real..."
                    value={formData.produto}
                    onChange={(e) => handleInputChange('produto', e.target.value)}
                    className="min-h-[100px] border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500"
                  />
                </div>

                {/* Pergunta 2 */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold text-gray-800 flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-600" />
                    2. Quem é o público-alvo?
                  </Label>
                  <Textarea
                    placeholder="Ex: Consumidores finais de 25-45 anos, Empresas B2B de médio porte, Desenvolvedores que usam APIs..."
                    value={formData.publicoAlvo}
                    onChange={(e) => handleInputChange('publicoAlvo', e.target.value)}
                    className="min-h-[100px] border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500"
                  />
                </div>

                {/* Pergunta 3 */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold text-gray-800 flex items-center gap-2">
                    <Target className="w-4 h-4 text-emerald-600" />
                    3. Qual é o objetivo principal?
                  </Label>
                  <Textarea
                    placeholder="Ex: Aumentar conversões em 30%, Melhorar experiência do usuário, Reduzir tempo de resposta..."
                    value={formData.objetivo}
                    onChange={(e) => handleInputChange('objetivo', e.target.value)}
                    className="min-h-[100px] border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500"
                  />
                </div>

                {/* Error Display */}
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-red-800">Erro ao gerar PRD</h4>
                      <p className="text-red-700 text-sm mt-1">{error}</p>
                    </div>
                  </div>
                )}

                {/* Button */}
                <Button
                  onClick={handleGenerate}
                  disabled={!formData.produto || !formData.publicoAlvo || !formData.objetivo || isGenerating}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-6 text-lg font-semibold transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isGenerating ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Gerando PRD com IA...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      Gerar PRD Completo
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">PRD Gerado</h1>
            <p className="text-gray-600 mt-1">Seu Product Requirements Document está pronto!</p>
          </div>
          <Button
            onClick={handleNewPRD}
            variant="outline"
            className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
          >
            Novo PRD
          </Button>
        </div>

        {/* PRD Content */}
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Title */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-t-lg">
              <CardTitle className="text-2xl">One-pager: {prd?.nome}</CardTitle>
            </CardHeader>
          </Card>

          {/* TL;DR */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-emerald-700">1. TL;DR</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">{prd?.tldr}</p>
            </CardContent>
          </Card>

          {/* Metas */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-emerald-700">2. Metas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Metas de Negócio</h4>
                <ul className="space-y-2">
                  {prd?.metas.negocio.map((meta, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{meta}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Metas do Usuário</h4>
                <ul className="space-y-2">
                  {prd?.metas.usuario.map((meta, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{meta}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Não Metas</h4>
                <ul className="space-y-2">
                  {prd?.metas.nao_metas.map((meta, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{meta}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Histórias de Usuário */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-emerald-700">3. Histórias de Usuário</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {prd?.historiasUsuario.map((historia, index) => (
                <div key={index} className="p-4 bg-emerald-50 rounded-lg border-l-4 border-emerald-500">
                  <h4 className="font-semibold text-emerald-800 mb-2">{historia.persona}</h4>
                  <p className="text-gray-700 italic">"{historia.trabalho}"</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Requisitos Funcionais */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-emerald-700">4. Requisitos Funcionais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold text-red-600 mb-3 flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  Alta Prioridade
                </h4>
                <ul className="space-y-2 ml-5">
                  {prd?.requisitosFuncionais.alta.map((req, index) => (
                    <li key={index} className="text-gray-700">• {req}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-yellow-600 mb-3 flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  Média Prioridade
                </h4>
                <ul className="space-y-2 ml-5">
                  {prd?.requisitosFuncionais.media.map((req, index) => (
                    <li key={index} className="text-gray-700">• {req}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  Baixa Prioridade
                </h4>
                <ul className="space-y-2 ml-5">
                  {prd?.requisitosFuncionais.baixa.map((req, index) => (
                    <li key={index} className="text-gray-700">• {req}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Experiência do Usuário */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-emerald-700">5. Experiência do Usuário</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {prd?.experienciaUsuario.map((etapa, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-semibold">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">{etapa.etapa}</h4>
                      <p className="text-gray-700">{etapa.descricao}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Narrativa */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-emerald-700">6. Narrativa: Um dia na vida</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed italic text-lg">{prd?.narrativa}</p>
            </CardContent>
          </Card>

          {/* Métricas */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-emerald-700">7. Métricas de Sucesso</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {prd?.metricas.map((metrica, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 font-medium">{metrica}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Marcos */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-emerald-700">8. Marcos e Sequenciamento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {prd?.marcos.map((marco, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">{marco.fase}</h4>
                    <p className="text-gray-700">{marco.entregas}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PRDGenerator;