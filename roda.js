const NS = 'http://www.w3.org/2000/svg';
const svg = document.getElementById('roda');
const info = document.getElementById('info');
const cx = 280, cy = 280;

// Escuridão vai de 0 (pura luz) a 10 (pura escuridão).
const magias = [
  // CÉU (médio)
  { nome: 'Raio Solar', reino: 'ceu', escuro: 0, icone: '☀' },
  { nome: 'Tempestade', reino: 'ceu', escuro: 1, icone: '⚡' },
  { nome: 'Vento Cortante', reino: 'ceu', escuro: 2, icone: '🌪' },
  { nome: 'Chuva Prateada', reino: 'ceu', escuro: 2, icone: '🌧' },
  { nome: 'Luz Estelar', reino: 'ceu', escuro: 1, icone: '✦' },
  { nome: 'Eclipse', reino: 'ceu', escuro: 4, icone: '🌘' },
  // TERRA (maioria)
  { nome: 'Raízes Vivas', reino: 'terra', escuro: 2, icone: '🌿' },
  { nome: 'Cura Natural', reino: 'terra', escuro: 1, icone: '✚' },
  { nome: 'Pedra Viva', reino: 'terra', escuro: 3, icone: '⛰' },
  { nome: 'Fogo Sagrado', reino: 'terra', escuro: 2, icone: '🔥' },
  { nome: 'Maré Profunda', reino: 'terra', escuro: 3, icone: '🌊' },
  { nome: 'Cristal', reino: 'terra', escuro: 3, icone: '💎' },
  { nome: 'Espinhos', reino: 'terra', escuro: 5, icone: '🌹' },
  { nome: 'Areia Eterna', reino: 'terra', escuro: 4, icone: '⏳' },
  { nome: 'Feras', reino: 'terra', escuro: 4, icone: '🐺' },
  { nome: 'Veneno', reino: 'terra', escuro: 6, icone: '☠' },
  { nome: 'Névoa', reino: 'terra', escuro: 5, icone: '🌫' },
  { nome: 'Ferro Antigo', reino: 'terra', escuro: 4, icone: '⚔' },
  // SUBMUNDO (minoria)
  { nome: 'Sombras', reino: 'submundo', escuro: 8, icone: '🌑' },
  { nome: 'Necromancia', reino: 'submundo', escuro: 10, icone: '💀' },
  { nome: 'Sangue', reino: 'submundo', escuro: 9, icone: '🩸' },
  { nome: 'Pesadelo', reino: 'submundo', escuro: 9, icone: '👁' }
];

const fatias = {
  ceu:      { ini: -90, fim: 30,  cor: '#a9d6f5', nome: 'Céu' },
  terra:    { ini: 30,  fim: 220, cor: '#6e0b1a', nome: 'Terra' },
  submundo: { ini: 220, fim: 270, cor: '#0b0b12', nome: 'Submundo' }
};

function rad(g) { return g * Math.PI / 180; }

function caminhoFatia(ini, fim, rInt, rExt) {
  const x1 = cx + rExt * Math.cos(rad(ini)), y1 = cy + rExt * Math.sin(rad(ini));
  const x2 = cx + rExt * Math.cos(rad(fim)), y2 = cy + rExt * Math.sin(rad(fim));
  const x3 = cx + rInt * Math.cos(rad(fim)), y3 = cy + rInt * Math.sin(rad(fim));
  const x4 = cx + rInt * Math.cos(rad(ini)), y4 = cy + rInt * Math.sin(rad(ini));
  const grande = (fim - ini) > 180 ? 1 : 0;
  return `M${x1},${y1} A${rExt},${rExt} 0 ${grande} 1 ${x2},${y2} L${x3},${y3} A${rInt},${rInt} 0 ${grande} 0 ${x4},${y4} Z`;
}

// Desenha as três fatias
Object.values(fatias).forEach(f => {
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', caminhoFatia(f.ini, f.fim, 60, 260));
  p.setAttribute('fill', f.cor);
  p.setAttribute('fill-opacity', '0.35');
  p.setAttribute('stroke', '#a9d6f5');
  p.setAttribute('stroke-width', '2');
  svg.appendChild(p);
});

// Ícones: quanto mais escuro, mais perto do centro
Object.keys(fatias).forEach(reino => {
  const f = fatias[reino];
  const lista = magias.filter(m => m.reino === reino);
  lista.forEach((m, i) => {
    const ang = f.ini + (f.fim - f.ini) * ((i + 0.5) / lista.length);
    const raio = 235 - (m.escuro / 10) * 150;
    const x = cx + raio * Math.cos(rad(ang));
    const y = cy + raio * Math.sin(rad(ang));

    const g = document.createElementNS(NS, 'g');
    g.style.cursor = 'pointer';

    const quad = document.createElementNS(NS, 'rect');
    quad.setAttribute('x', x - 16);
    quad.setAttribute('y', y - 16);
    quad.setAttribute('width', 32);
    quad.setAttribute('height', 32);
    quad.setAttribute('rx', 6);
    quad.setAttribute('fill', '#161622');
    quad.setAttribute('stroke', '#b3122b');
    quad.setAttribute('stroke-width', '2');

    const txt = document.createElementNS(NS, 'text');
    txt.setAttribute('x', x);
    txt.setAttribute('y', y + 6);
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('font-size', '18');
    txt.textContent = m.icone;

    g.appendChild(quad);
    g.appendChild(txt);
    g.addEventListener('click', () => {
      info.textContent = `${m.icone} ${m.nome} — Reino: ${fatias[reino].nome} — Escuridão: ${m.escuro}/10`;
    });
    svg.appendChild(g);
  });
});

// Nomes dos reinos
[['Céu', -30], ['Terra', 125], ['Submundo', 245]].forEach(([nome, ang]) => {
  const t = document.createElementNS(NS, 'text');
  t.setAttribute('x', cx + 285 * Math.cos(rad(ang)) * 0.93);
  t.setAttribute('y', cy + 285 * Math.sin(rad(ang)) * 0.93);
  t.setAttribute('text-anchor', 'middle');
  t.setAttribute('fill', '#e8d9a0');
  t.setAttribute('font-size', '16');
  t.textContent = nome;
  svg.appendChild(t);
});
