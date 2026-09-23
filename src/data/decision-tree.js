/** Árvore de decisão: descarte de cópia digitalizada x elegibilidade para eliminação. */
export const DECISION_STEPS = [
  {
    id: "start",
    q: "O papel é uma CÓPIA SIMPLES ou CÓPIA AUTENTICADA ADMINISTRATIVAMENTE recebida para instrução de processo administrativo eletrônico?",
    yes: "check_digitalizacao",
    no: "check_arquivo"
  },
  {
    id: "check_digitalizacao",
    q: "A digitalização reproduz integralmente o documento, está legível e foi capturada no SEI ou em sistema institucional autorizado com os metadados necessários?",
    yes: "check_materialidade",
    no: "no_descarte_digitalizacao"
  },
  {
    id: "check_materialidade",
    q: "O suporte físico NÃO possui assinatura autógrafa original, elemento original, valor probatório, histórico ou arquivístico próprio que exija preservação?",
    yes: "check_duvida_preservacao",
    no: "no_descarte_materialidade"
  },
  {
    id: "check_duvida_preservacao",
    q: "Inexiste dúvida sobre autenticidade/integridade/valor probatório e inexiste ordem de preservação ou outra razão administrativa ou jurídica para manter o papel?",
    yes: "descarte_ok",
    no: "no_descarte_impedimento"
  },
  {
    id: "descarte_ok",
    result: true,
    type: "descarte",
    msg: "O DESCARTE do suporte físico é admitido, em princípio. Ele não exige LED, ECED, TED nem autorização do Arquivo Nacional. Registre o procedimento no processo e realize descaracterização irreversível, observando proteção de dados, sigilo e regras ambientais.",
    ref: "Arts. 7º a 11"
  },
  {
    id: "no_descarte_digitalizacao",
    result: false,
    msg: "NÃO descarte. A digitalização/captura ainda não atende aos requisitos necessários.",
    ref: "Art. 8º, I e II"
  },
  {
    id: "no_descarte_materialidade",
    result: false,
    msg: "NÃO descarte pelo rito simplificado. O suporte físico possui elemento ou valor que exige preservação ou tratamento pelo procedimento arquivístico adequado.",
    ref: "Art. 7º, § 6º; Art. 8º, III e IV"
  },
  {
    id: "no_descarte_impedimento",
    result: false,
    msg: "NÃO descarte enquanto houver dúvida, ordem de preservação ou outra razão administrativa/jurídica para manter o suporte físico.",
    ref: "Art. 8º, V e VI; Art. 10"
  },
  {
    id: "check_arquivo",
    q: "Trata-se de documento de arquivo em suporte físico que se pretende DESTINAR à eliminação após avaliação?",
    yes: "check_classificado",
    no: "fora_escopo"
  },
  {
    id: "fora_escopo",
    result: false,
    msg: "O caso não se enquadra neste assistente. Havendo dúvida sobre natureza, autenticidade, valor probatório, valor arquivístico, classificação ou destinação, suspenda o descarte/eliminação e consulte a instância competente.",
    ref: "Art. 5º"
  },
  {
    id: "check_classificado",
    q: "O documento está classificado de acordo com o Código de Classificação aplicável?",
    yes: "check_prazo",
    no: "nao_eliminar_class"
  },
  {
    id: "nao_eliminar_class",
    result: false,
    msg: "NÃO pode ser incluído em LED para eliminação enquanto não estiver classificado e avaliado de acordo com os instrumentos aplicáveis.",
    ref: "Art. 17, § 1º; Art. 39, III"
  },
  {
    id: "check_prazo",
    q: "O prazo de guarda previsto na tabela de temporalidade foi integralmente cumprido?",
    yes: "check_permanente",
    no: "nao_eliminar_prazo"
  },
  {
    id: "nao_eliminar_prazo",
    result: false,
    msg: "NÃO pode ser eliminado. O prazo de guarda ainda não foi integralmente cumprido.",
    ref: "Art. 24; Art. 39, II"
  },
  {
    id: "check_permanente",
    q: "A destinação final aplicável é ELIMINAÇÃO e não guarda permanente?",
    yes: "check_vedacao",
    no: "nao_eliminar_permanente"
  },
  {
    id: "nao_eliminar_permanente",
    result: false,
    msg: "NÃO pode ser eliminado. Documento de guarda permanente ou com valor secundário reconhecido deve ser preservado.",
    ref: "Arts. 19 e 23; Art. 39, I"
  },
  {
    id: "check_vedacao",
    q: "O documento está livre das vedações e ordens de preservação do art. 39, inclusive processos/auditorias/investigações em curso, pedido de acesso à informação, litígio, sigilo vigente e outras determinações de preservação?",
    yes: "pode_incluir_led",
    no: "nao_eliminar_vedacao"
  },
  {
    id: "nao_eliminar_vedacao",
    result: false,
    msg: "NÃO pode ser eliminado neste momento. Existe impedimento ou vedação ativa. Preserve o documento até a regularização da situação.",
    ref: "Arts. 18 e 39"
  },
  {
    id: "pode_incluir_led",
    result: true,
    type: "eliminacao",
    msg: "O documento/conjunto é ELEGÍVEL, em princípio, para inclusão em uma LED. Isso NÃO autoriza eliminação imediata: ainda é necessário cumprir todo o procedimento, incluindo análise prévia do Arquivo Nacional via SOT, amostragem e RAT, assinaturas, deliberação da CNPAD, aprovação do Diretor-Geral, autorização do Arquivo Nacional quando exigida, ECED, prazo de 45 dias, eliminação supervisionada e TED.",
    ref: "Arts. 24 a 37"
  }
];
