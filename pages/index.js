import { useMemo, useState } from 'react';

const AREAS = [
  'Direito de Família',
  'Direito Criminal',
  'Direito Trabalhista',
  'Direito Previdenciário',
  'Direito Tributário',
  'Direito do Consumidor',
  'Direito Imobiliário',
  'Direito Empresarial',
  'Direito Médico e Saúde',
  'Advocacia para Advogados Iniciantes',
];

const EXEMPLOS_POR_AREA = {
  'Direito de Família': 'Guarda compartilhada, pensão alimentícia, divórcio',
  'Direito Criminal': 'Audiência de custódia, flagrante, medidas protetivas',
  'Direito Trabalhista': 'Verbas rescisórias, horas extras, vínculo de emprego',
  'Direito Previdenciário': 'Aposentadoria, auxílio-doença, revisão de benefício',
  'Direito Tributário': 'Imposto de renda, malha fina, Simples Nacional',
  'Direito do Consumidor': 'Golpe bancário, negativação indevida, produto com defeito',
  'Direito Imobiliário': 'Compra e venda, distrato, locação, atraso de obra',
  'Direito Empresarial': 'Contrato social, cobrança, blindagem jurídica',
  'Direito Médico e Saúde': 'Plano de saúde, negativa de tratamento, home care',
  'Advocacia para Advogados Iniciantes': 'Audiência, prazos, captação ética, petições',
};

function gerarPacote(area, formato, objetivo, tema) {
  const temaFinal = tema.trim() || EXEMPLOS_POR_AREA[area]?.split(',')[0] || 'tema jurídico';

  return {
    titulo: `${temaFinal}: o que o público precisa entender antes de agir`,
    hook: `Muita gente só procura orientação quando o problema envolvendo ${temaFinal.toLowerCase()} já virou urgência.`,
    legenda: `Muita gente só procura informação jurídica quando o problema já está avançado.\n\nNo tema ${temaFinal}, o primeiro passo é compreender quais documentos existem, quais prazos podem estar correndo e qual providência é adequada ao caso concreto.\n\nEste conteúdo tem caráter informativo e não substitui a análise individual feita por um advogado de confiança.`,
    cta: 'Salve este conteúdo para consultar depois e procure orientação jurídica de confiança para avaliar o seu caso concreto.',
    seo: [`${temaFinal} advogado`, `${temaFinal} direitos`, `${area} explicação simples`, 'orientação jurídica', 'advocacia preventiva'],
    hashtags: ['#Direito', '#Advocacia', '#InformaçãoJurídica', '#Direitos', '#AdvocaciaResponsável'],
    carrossel: [
      `Slide 1 — ${temaFinal}: atenção aos seus direitos`,
      'Slide 2 — O erro mais comum é esperar o problema crescer',
      'Slide 3 — Separe documentos, mensagens, contratos e comprovantes',
      'Slide 4 — Cada caso precisa ser analisado individualmente',
      'Slide 5 — Informação jurídica evita decisões precipitadas',
      'Slide 6 — Consulte um advogado de sua confiança',
    ],
    roteiro: [
      'Cena 1 — Comece com uma pergunta direta sobre a dor do público.',
      `Cena 2 — Explique, em linguagem simples, por que ${temaFinal} exige atenção.`,
      'Cena 3 — Aponte documentos que a pessoa deve separar.',
      'Cena 4 — Finalize com orientação ética, sem promessa de resultado.',
    ],
  };
}

export default function Home() {
  const [area, setArea] = useState(AREAS[0]);
  const [tema, setTema] = useState('');
  const [formato, setFormato] = useState('Post carrossel');
  const [objetivo, setObjetivo] = useState('Educar o público');
  const [pacote, setPacote] = useState(null);

  const testes = useMemo(() => [
    { nome: 'usa o tema digitado no título', passou: gerarPacote('Direito Tributário', 'Post carrossel', 'Educar', 'Imposto de Renda').titulo.includes('Imposto de Renda') },
    { nome: 'usa tema padrão quando vazio', passou: gerarPacote('Direito de Família', 'Post carrossel', 'Educar', '').titulo.includes('Guarda compartilhada') },
    { nome: 'gera 6 slides para carrossel', passou: gerarPacote('Direito do Consumidor', 'Post carrossel', 'Educar', 'Golpe').carrossel.length === 6 },
    { nome: 'mantém alerta ético na legenda', passou: gerarPacote('Direito Criminal', 'Reels', 'Autoridade', 'Audiência').legenda.includes('não substitui a análise individual') },
  ], []);

  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: 24, fontFamily: 'system-ui', lineHeight: 1.5 }}>
      <h1>PostJur IA - Gerador de Conteúdo Jurídico Ético</h1>
      <p>Plataforma para advogados criarem posts, legendas e roteiros em minutos.</p>

      <section style={{ marginTop: 24, display: 'grid', gap: 12 }}>
        <label>Área do Direito
          <select value={area} onChange={(e) => setArea(e.target.value)} style={{ width: '100%', padding: 10 }}>
            {AREAS.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>Tema principal
          <input value={tema} onChange={(e) => setTema(e.target.value)} placeholder={`Ex: ${(EXEMPLOS_POR_AREA[area] || 'tema').split(',')[0]}`} style={{ width: '100%', padding: 10 }} />
        </label>
        <label>Formato
          <select value={formato} onChange={(e) => setFormato(e.target.value)} style={{ width: '100%', padding: 10 }}>
            {['Post carrossel', 'Post único', 'Reels/TikTok', 'Story', 'LinkedIn', 'WhatsApp'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>Objetivo
          <select value={objetivo} onChange={(e) => setObjetivo(e.target.value)} style={{ width: '100%', padding: 10 }}>
            {['Educar o público', 'Atrair seguidores qualificados', 'Gerar autoridade', 'Explicar uma dor urgente', 'Responder dúvida frequente', 'Criar conteúdo de conversão ética'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <button onClick={() => setPacote(gerarPacote(area, formato, objetivo, tema))} style={{ padding: 12 }}>Gerar pacote de conteúdo</button>
      </section>

      {pacote && <section style={{ marginTop: 24 }}>
        <h2>{pacote.titulo}</h2>
        <p><b>Gancho:</b> {pacote.hook}</p>
        <p style={{ whiteSpace: 'pre-line' }}><b>Legenda:</b> {pacote.legenda}</p>
        <p><b>CTA ético:</b> {pacote.cta}</p>
      </section>}

      <section style={{ marginTop: 24 }}>
        <h3>Testes internos</h3>
        <ul>
          {testes.map((t) => <li key={t.nome}>{t.passou ? '✓' : '×'} {t.nome}</li>)}
        </ul>
      </section>
    </main>
  );
}
