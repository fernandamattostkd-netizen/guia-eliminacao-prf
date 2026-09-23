/** Perguntas Frequentes — Guia v2.1. */
export const FAQ = [
  {
    cat: "Conceitos Básicos",
    icon: "📖",
    desc: "Entenda os principais conceitos do procedimento",
    items: [
      { q: "Qual a diferença entre DESCARTE e ELIMINAÇÃO?", a: "DESCARTE é a destruição segura do suporte físico de cópia simples ou autenticada administrativamente, regularmente digitalizada e capturada em sistema institucional, nas hipóteses dos arts. 7º a 11. Não exige LED, ECED, TED nem autorização do Arquivo Nacional.\n\nELIMINAÇÃO é a destruição de documento de arquivo em suporte físico após classificação, avaliação, cumprimento dos prazos de guarda e todo o procedimento arquivístico previsto na minuta.", ref: "Arts. 4º e 6º" },
      { q: "O que é a LED?", a: "A Listagem de Eliminação de Documentos identifica e relaciona os conjuntos documentais destinados à eliminação. A SCPAD fornece a proposta, o inventário e a documentação técnica; a CNPAD examina e consolida a listagem; a versão final é aprovada pela CNPAD e pelo Diretor-Geral.", ref: "Art. 3º, XIX; Art. 25" },
      { q: "O que é o RAT?", a: "RAT significa Relatório de Amostragem Técnica. É o instrumento interno da CNPAD que registra a análise por amostragem, os achados e a conclusão técnica. O RAT NÃO é a aprovação colegiada da LED nem a autorização da eliminação.", ref: "Art. 3º, XXIV; Art. 32; Anexo IV" },
      { q: "O que é o ECED?", a: "É o Edital de Ciência de Eliminação de Documentos, publicado no Diário Oficial da União após a autorização. O edital abre prazo de 45 dias para manifestações de interessados.", ref: "Art. 3º, XV; Art. 36" },
      { q: "O que é o TED?", a: "É o Termo de Eliminação de Documentos, que registra e comprova a efetivação da eliminação. É elaborado após a destruição, assinado pelos responsáveis previstos, publicado no BSE ou DOU e encaminhado integralmente ao Arquivo Nacional pelo SOT.", ref: "Art. 3º, XXV; Art. 37, § 5º" },
      { q: "O que é uma ordem de preservação?", a: "É determinação judicial, administrativa ou de órgão de controle que suspenda a destinação ou imponha a manutenção de documentos, inclusive em razão de auditoria, investigação, processo, pedido de acesso à informação, litígio ou risco concreto de litígio.", ref: "Art. 3º, XXI; Art. 18" },
    ]
  },
  {
    cat: "Descarte de Cópias Digitalizadas",
    icon: "📄",
    desc: "Quando o papel pode ser descartado após digitalização",
    items: [
      { q: "Posso descartar cópia simples depois de digitalizar?", a: "Sim, desde que se trate de cópia simples ou autenticada administrativamente recebida para instrução de processo eletrônico e sejam atendidos os requisitos de integralidade, legibilidade, captura no sistema, metadados, ausência de valor próprio do suporte, ausência de dúvida e inexistência de ordem de preservação.", ref: "Arts. 7º e 8º" },
      { q: "Posso descartar documento original ou cópia autenticada em cartório?", a: "Não pelo rito simplificado de descarte. Originais, documentos com assinatura autógrafa original, cópias autenticadas por tabelião e documentos cuja manutenção física seja exigida por lei ou necessária à instrução ficam fora dessa hipótese.", ref: "Art. 8º, III" },
      { q: "Cópia de um acervo físico acumulado pode ser descartada só porque foi digitalizada?", a: "Não. O descarte simplificado não se aplica a cópias integrantes de acervos arquivísticos físicos acumulados, processos físicos, conjuntos de guarda permanente ou cópias que contenham elemento original com valor documental próprio.", ref: "Art. 7º, § 6º" },
      { q: "O que deve ser registrado quando o papel é descartado?", a: "Devem ser registrados no processo a identificação da cópia, a natureza do documento apresentado, o resultado da conferência, a data e os agentes responsáveis pela digitalização, conferência e descarte. Admite-se registro por lote com identificação individual dos documentos.", ref: "Art. 7º, § 7º" },
      { q: "E se houver impugnação ou dúvida sobre a imagem digitalizada?", a: "Se o descarte ainda não ocorreu, ele deve ser suspenso. A unidade registra a ocorrência, faz nova conferência e, se necessário, nova digitalização. Se a dúvida não for sanada, o caso é submetido à DIGEDE ou unidade gestora equivalente.", ref: "Art. 10" },
    ]
  },
  {
    cat: "Eliminação — Procedimento",
    icon: "📋",
    desc: "O passo a passo da eliminação de documentos de arquivo",
    items: [
      { q: "Quantas etapas tem o procedimento?", a: "O Guia organiza o procedimento em 23 etapas. Após a preparação e a análise prévia no SOT, o fluxo segue: Amostragem → RAT → SCPAD → Superintendente/autoridade equivalente → DIGEDE → deliberação da CNPAD → assinatura do Presidente da CNPAD → Diretor-Geral → Arquivo Nacional → ECED → prazo de 45 dias → eliminação → TED.", ref: "Art. 25; Art. 33" },
      { q: "Quem assina a LED e em que ordem?", a: "A sequência de assinaturas adotada no Guia é: 1) Presidente da SCPAD; 2) Superintendente Regional ou autoridade equivalente; 3) Presidente da CNPAD, após deliberação colegiada; 4) Diretor-Geral.", ref: "Art. 33" },
      { q: "A DIGEDE aprova a LED?", a: "Não. A DIGEDE realiza apoio técnico-operacional e confere a completude formal da instrução, sem reexaminar a classificação, a avaliação ou a seleção feitas pela SCPAD. A aprovação da comissão é da CNPAD e a aprovação da autoridade máxima é do Diretor-Geral.", ref: "Art. 15, II; Art. 33, § 2º" },
      { q: "A análise técnica prévia é feita por quem?", a: "Pelo Arquivo Nacional, por meio do SOT ou sistema equivalente. A CNPAD encaminha a minuta e recebe a manifestação. Essa análise prévia não é a autorização da eliminação.", ref: "Art. 3º, I; Art. 25, VII-IX" },
      { q: "Qual o prazo da CNPAD para comunicar a manifestação do Arquivo Nacional à SCPAD?", a: "10 dias, contados da disponibilização da manifestação técnica no SOT ou sistema equivalente.", ref: "Art. 26, § 2º" },
      { q: "Quando a minuta precisa voltar ao Arquivo Nacional pelo SOT?", a: "Quando houver alteração material da minuta da LED ou quando a própria manifestação do Arquivo Nacional exigir novo encaminhamento. Ajustes meramente formais ficam registrados no processo, salvo orientação em sentido diverso.", ref: "Art. 25, §§ 3º e 5º" },
      { q: "A eliminação depende de autorização do Arquivo Nacional?", a: "Sim, como regra. A dispensa só ocorre se houver delegação formal vigente à autoridade máxima da PRF, nos limites e condições do ato de delegação. A competência delegada não pode ser presumida.", ref: "Art. 4º, §§ 1º a 4º" },
    ]
  },
  {
    cat: "Amostragem e RAT",
    icon: "🎲",
    desc: "Como funciona a verificação amostral da CNPAD",
    items: [
      { q: "A amostragem substitui a avaliação integral feita pela SCPAD?", a: "Não. A amostragem é controle complementar de segunda linha e não substitui a classificação, avaliação e seleção integrais realizadas pela SCPAD.", ref: "Art. 12, § 3º; Anexo I, item 1" },
      { q: "A amostragem é presencial?", a: "Sim. A análise técnica por amostragem é realizada presencialmente no local de guarda do acervo por membros da CNPAD formalmente designados.", ref: "Art. 28" },
      { q: "Até quantas unidades a conferência é integral?", a: "Até 132 unidades de arquivamento, a verificação é integral. Acima disso, aplica-se a tabela do Anexo II.", ref: "Art. 31; Anexo II" },
      { q: "Posso substituir uma caixa sorteada que não foi localizada?", a: "Não. A ausência, inacessibilidade ou impossibilidade de conferência integral da unidade selecionada impede conclusão favorável até apuração e saneamento. É vedada a substituição por outra unidade para completar a amostra.", ref: "Art. 31, § 4º" },
      { q: "O que acontece se houver um defeito crítico?", a: "A LED é restituída integralmente à SCPAD para reavaliação de todo o conjunto documental. A tolerância para defeito crítico é zero.", ref: "Art. 32, I" },
      { q: "Como funciona o limite de 3% para defeitos não críticos?", a: "Conta-se o número de UNIDADES DISTINTAS com defeito não crítico (k), e não o total de ocorrências. Até 3% das unidades analisadas, admite-se retificação e reapresentação sem nova amostragem, desde que todas as falhas conhecidas sejam corrigidas e verificadas. Acima de 3%, há reavaliação integral.", ref: "Art. 32, II, III, §§ 7º e 8º; Anexo IV" },
    ]
  },
  {
    cat: "Vedações e Preservação",
    icon: "🚫",
    desc: "Situações em que a eliminação não pode prosseguir",
    items: [
      { q: "Quais documentos não podem ser eliminados?", a: "Entre as vedações estão: guarda permanente; prazo de guarda não cumprido; documento não classificado ou conjunto não avaliado; processos/auditorias/investigações em curso; ordem de preservação; determinação legal/judicial/de controle; documento único sem informação preservada em outro suporte confiável; ausência das etapas obrigatórias; ECED suspenso; ausência de autorização quando exigida; e sigilo vigente.", ref: "Art. 39" },
      { q: "Digitalizar documento de guarda permanente permite eliminar o papel?", a: "Não. A digitalização não autoriza o descarte do suporte físico de documento de guarda permanente.", ref: "Art. 19, § 2º" },
      { q: "O que fazer em caso de sinistro, contaminação ou deterioração grave?", a: "Preservar os remanescentes, registrar a ocorrência e comunicar imediatamente à SCPAD e à DIGEDE. A proposta de destinação deve ser instruída com diagnóstico e avaliação técnica, inclusive laudo de risco à saúde ou segurança quando pertinente, e submetida ao Arquivo Nacional para orientação e autorização cabíveis.", ref: "Art. 42" },
      { q: "Massa documental acumulada pode ser destruída porque está desorganizada?", a: "Não. A inexistência de tratamento técnico não autoriza destruição sumária. É necessário diagnóstico arquivístico e cumprimento do procedimento de avaliação e destinação.", ref: "Art. 40" },
    ]
  },
  {
    cat: "ECED, Eliminação e TED",
    icon: "🗑️",
    desc: "Publicidade, execução e prova da eliminação",
    items: [
      { q: "Qual é o prazo do ECED?", a: "45 dias contados da publicação no Diário Oficial da União. A eliminação só pode ocorrer após o transcurso desse prazo e o tratamento das manifestações apresentadas.", ref: "Art. 36" },
      { q: "Como deve ser feita a eliminação física?", a: "Por fragmentação manual ou mecânica, pulverização ou outro método tecnicamente adequado que assegure descaracterização irreversível. É proibido alienar, doar, reciclar ou descartar o documento antes da descaracterização.", ref: "Art. 37" },
      { q: "Quem supervisiona a eliminação?", a: "O Presidente da respectiva SCPAD ou agente formalmente designado por ele.", ref: "Art. 37, § 3º" },
      { q: "Quem assina o TED?", a: "O responsável designado para supervisionar a eliminação e o Presidente da CNPAD.", ref: "Art. 37, § 5º" },
      { q: "Onde o TED é publicado e para onde é enviado?", a: "O TED é publicado no Boletim de Serviço Eletrônico ou no Diário Oficial da União e encaminhado integralmente ao Arquivo Nacional por meio do SOT, com apoio da DIGEDE.", ref: "Art. 25, XXIII; Art. 37, § 5º" },
    ]
  }
];
