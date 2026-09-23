/** Tabela de prazos — Minuta SEI 74768927. */
export const PRAZOS = [
  { quem: "CNPAD", oque: "Comunicar formalmente à SCPAD a manifestação técnica do Arquivo Nacional disponibilizada no SOT", prazo: "10 dias", ref: "Art. 26, § 2º", tipo: "proc" },
  { quem: "PRF / CNPAD", oque: "Dar ciência ao Arquivo Nacional da publicação do ECED", prazo: "2 dias", ref: "Art. 25, XIX", tipo: "proc" },
  { quem: "Sociedade", oque: "Prazo para manifestação após publicação do ECED no DOU", prazo: "45 dias", ref: "Art. 36", tipo: "proc" },
  { quem: "SCPAD", oque: "Realizar levantamento dos conjuntos documentais em condições de destinação e informar a CNPAD", prazo: "Ao menos anual", ref: "Art. 35", tipo: "recor" },
  { quem: "CNPAD", oque: "Validade da Justificativa de Eliminação de Documentos aprovada", prazo: "2 anos, prorrogáveis por igual período", ref: "Art. 17, § 4º", tipo: "recor" },
  { quem: "Superintendências / Sede / UniPRF", oque: "Adequar as antigas SRPAD à denominação e estrutura de SCPAD", prazo: "60 dias da publicação", ref: "Art. 14, § 8º", tipo: "trans" },
  { quem: "PRF", oque: "Providências preparatórias previstas na minuta (modelos, fluxos, capacitação e implementação)", prazo: "A partir da publicação", ref: "Arts. 44 e 48, I", tipo: "trans" },
  { quem: "—", oque: "Entrada em vigor dos demais dispositivos", prazo: "60 dias da publicação", ref: "Art. 48, II", tipo: "trans" },
];

export const TIPO_CONFIG = {
  proc:  { label: "Procedimento de eliminação", bg: "bg-prf-100", border: "border-prf-700", dot: "bg-prf-700" },
  recor: { label: "Obrigações recorrentes", bg: "bg-ok-light", border: "border-ok", dot: "bg-ok" },
  trans: { label: "Transição e implementação", bg: "bg-warn-light", border: "border-warn", dot: "bg-warn" },
};

export const TIPO_ORDER = ["proc", "recor", "trans"];
