/** Checklist da instrução da LED antes do encaminhamento à CNPAD. */
export const CHECKLIST = [
  {
    cat: "Processo e composição",
    items: [
      { id: "c1", t: "Processo administrativo específico autuado no SEI" },
      { id: "c2", t: "Portaria da SCPAD vigente, com Presidente e Presidente Substituto identificados" },
      { id: "c3", t: "Agentes públicos responsáveis pelos trabalhos identificados" }
    ]
  },
  {
    cat: "Classificação, avaliação e seleção",
    items: [
      { id: "c4", t: "Documentos classificados de acordo com o instrumento aplicável" },
      { id: "c5", t: "Tabela de temporalidade correta aplicada (meio: Portaria AN/MGI 174/2024; fim: Portaria AN 103/2018, ou atos substitutivos)" },
      { id: "c6", t: "Prazos de guarda integralmente cumpridos para os conjuntos propostos" },
      { id: "c7", t: "Destinação final compatível com eliminação para todos os registros propostos" },
      { id: "c8", t: "Vedações, impedimentos e ordens de preservação verificados" },
      { id: "c9", t: "Conjuntos de guarda permanente retirados da proposta de eliminação" }
    ]
  },
  {
    cat: "Inventário e documentação técnica",
    items: [
      { id: "c10", t: "Inventário produzido/validado e registrado em sistema institucional" },
      { id: "c11", t: "Unidades de arquivamento identificadas de modo suficiente para localização segura" },
      { id: "c12", t: "Código de classificação, descritor, datas-limite, quantificação e mensuração conferidos" },
      { id: "c13", t: "Documentação técnica da avaliação e seleção reunida e validada" },
      { id: "c14", t: "Quando aplicável, situação das contas/TCU instruída com documentação oficial e quadro correspondente" }
    ]
  },
  {
    cat: "Conteúdo mínimo do encaminhamento da SCPAD",
    items: [
      { id: "c15", t: "Identificação do acervo e das unidades detentoras" },
      { id: "c16", t: "Instrumentos aplicados, códigos de classificação e descritores informados" },
      { id: "c17", t: "Datas-limite, quantificação e mensuração informadas" },
      { id: "c18", t: "Marco e resultado da contagem dos prazos de guarda registrados" },
      { id: "c19", t: "Destinação proposta e impedimentos verificados registrados" },
      { id: "c20", t: "Agentes que participaram dos trabalhos identificados" },
      { id: "c21", t: "Encaminhamento subscrito pelos responsáveis exigidos no art. 14, § 10" }
    ]
  },
  {
    cat: "Pronto para a CNPAD",
    items: [
      { id: "c22", t: "Proposta da minuta da LED anexada" },
      { id: "c23", t: "Inventário anexado" },
      { id: "c24", t: "Documentação técnica da avaliação e seleção anexada" },
      { id: "c25", t: "Processo instruído para exame e consolidação da minuta pela CNPAD" }
    ]
  }
];
