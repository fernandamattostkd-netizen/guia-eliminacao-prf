import { REGIONAIS } from "../data/regionais";
import heroArquivo from "../assets/hero-arquivo-prf.png";

const MENU_ITEMS = [
  { id: "faq", icon: "❓", label: "Perguntas Frequentes", desc: "Dúvidas sobre descarte, eliminação, SOT, RAT, LED, ECED e TED" },
  { id: "decide", icon: "✅", label: "Posso Eliminar Este Documento?", desc: "Assistente para diferenciar descarte de cópia e elegibilidade para eliminação" },
  { id: "calc", icon: "🔢", label: "Calculadora de Amostragem", desc: "Quantas unidades de arquivamento verificar na análise técnica" },
  { id: "sorteio", icon: "🎲", label: "Sorteio de Amostra", desc: "Seleção aleatória das unidades de arquivamento para verificação da CNPAD" },
  { id: "classificacao", icon: "🔎", label: "Assistente de Classificação", desc: "Busque o código correto pelo tipo de documento" },
  { id: "steps", icon: "📋", label: "Passo a Passo da Eliminação", desc: "As 23 etapas do procedimento completo" },
  { id: "checklist", icon: "☑️", label: "Checklist da Instrução da LED", desc: "Confira a documentação antes do encaminhamento à CNPAD" },
  { id: "prazos", icon: "⏰", label: "Tabela de Prazos", desc: "Prazos procedimentais, recorrentes e de transição" },
  { id: "glossario", icon: "🔤", label: "Glossário de Siglas", desc: "O que significa cada sigla usada no procedimento" },
];

export default function Home({ regional, setRegional, onNavigate }) {
  return (
    <>
      <section className="hero-banner" style={{ "--hero-image": `url(${heroArquivo})` }}>
        <div className="hero-banner__content">
          <p className="hero-banner__unit">PRF • DIGEDE</p>
          <span className="hero-banner__line" aria-hidden="true" />
          <h1>Guia de Avaliação e Destinação Documental da PRF</h1>
          <p className="hero-banner__subtitle">
            Apoio operacional para descarte de cópias digitalizadas, avaliação e destinação de documentos de arquivo.
          </p>
        </div>
      </section>

      <main className="max-w-3xl mx-auto px-4 pb-10 pt-5">
        <div className="bg-warn-light border-2 border-warn rounded-2xl p-4 mb-4 text-amber-900">
          <p className="font-semibold">⚠️ Minuta em elaboração</p>
          <p className="text-sm mt-1 leading-relaxed">
            Esta versão do guia está alinhada à Minuta SEI 74768927 e à Nota Técnica nº 13/2026 (SEI 75858034). Em caso de divergência, prevalece o ato normativo vigente.
          </p>
        </div>

        <section className="regional-card" aria-labelledby="regional-title">
          <h2 id="regional-title">Selecione sua regional</h2>
          <label htmlFor="regional-select">
            Escolha a SPRF
          </label>
          <select
            id="regional-select"
            value={regional}
            onChange={(e) => setRegional(e.target.value)}
            className="regional-card__select"
          >
            <option value="">Selecione uma regional...</option>
            {REGIONAIS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </section>

        <nav className="guide-actions" aria-label="Seções do guia">
          <a
            href="https://prf-guia-monitoramento.fernandamattos-tkd.chatgpt.site"
            target="_blank"
            rel="noopener noreferrer"
            className="action-card"
          >
            <span className="action-card__icon" aria-hidden="true">▦</span>
            <span className="action-card__content">
              <span className="action-card__title">Monitoramento regional</span>
              <span className="action-card__description">
                Visão consolidada, ranking e histórico · painel privado em nova aba
              </span>
            </span>
          </a>
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="action-card"
            >
              <span className="action-card__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="action-card__content">
                <span className="action-card__title">{item.label}</span>
                <span className="action-card__description">{item.desc}</span>
              </span>
              <span className="action-card__arrow" aria-hidden="true">›</span>
            </button>
          ))}
        </nav>

        <footer className="text-center text-sm text-gray-400 mt-6 leading-relaxed">
          Ferramenta de consulta elaborada pela DIGEDE/CGLOG/DIAD<br />
          Base de atualização: Processo SEI nº 08650.229294/2026-54 • v2.1-beta
        </footer>
      </main>
    </>
  );
}
