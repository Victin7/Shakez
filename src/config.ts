// Dados da loja — edite aqui para mudar produtos, preços, bairros e contatos.

export const WHATSAPP = '5511980414293';
export const WHATSAPP_LABEL = '(11) 98041-4293';
export const INSTAGRAM = 'shakez_aurora';

// Crédito do desenvolvedor no rodapé
export const DEV_INSTAGRAM = 'victin7_';

export const BAIRROS = ['Jaraguá', 'Vila Aurora'] as const;
export const PAGAMENTOS = ['Pix', 'Cartão', 'Dinheiro'] as const;

export type Categoria = 'trad' | 'gourmet' | 'acai';

export type Produto = {
  code: string;
  cat: Categoria;
  line: string;
  name: string;
  desc: string;
  price: number;
  color: string;
  glow: string;
  img: string;
};

const AMARELO = '#FFC21A';
const ROSA = '#FF4D6D';
const ROXO = '#B57BFF';

export const PRODUTOS: Produto[] = [
  { code: '1604', cat: 'trad', line: 'TRADICIONAL', name: 'Maracujá', desc: 'Maracujá com sementes batido com sorvete de creme.', price: 12, color: AMARELO, glow: '#FFC21A44', img: '/img/garrafa-maracuja.webp' },
  { code: '4678', cat: 'trad', line: 'TRADICIONAL', name: 'Morango', desc: 'Morango batido com sorvete e calda da fruta.', price: 12, color: ROSA, glow: '#FF4D6D44', img: '/img/garrafa-morango.webp' },
  { code: '5884', cat: 'gourmet', line: 'GOURMET', name: 'Gourmet Maracujá', desc: 'Maracujá cremoso com calda de chocolate por dentro.', price: 15, color: AMARELO, glow: '#FFC21A44', img: '/img/garrafa-gourmet-maracuja.webp' },
  { code: '2284', cat: 'gourmet', line: 'GOURMET', name: 'Gourmet Morango', desc: 'Morango com calda de morango escorrendo na garrafa.', price: 15, color: ROSA, glow: '#FF4D6D44', img: '/img/garrafa-gourmet-morango.webp' },
  { code: '9218', cat: 'acai', line: 'AÇAÍ', name: 'Açaí', desc: 'Açaí com sorvete de creme, em camadas.', price: 15, color: ROXO, glow: '#8A3FFF44', img: '/img/garrafa-acai.webp' },
  { code: '2458', cat: 'acai', line: 'AÇAÍ · O MAIS INTENSO', name: 'Açaí Trufado', desc: 'Açaí com sorvete e calda de chocolate trufado.', price: 18, color: ROXO, glow: '#8A3FFF44', img: '/img/garrafa-acai-trufado.webp' },
];

export const DESTAQUES: { code: string; tag: string; bg: string }[] = [
  { code: '2458', tag: 'O MAIS INTENSO', bg: '#1A1024' },
  { code: '5884', tag: 'GOURMET', bg: '#1E1808' },
  { code: '2284', tag: 'GOURMET', bg: '#22101A' },
];

export const FILTROS: { id: 'todos' | Categoria; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'trad', label: 'Tradicionais' },
  { id: 'gourmet', label: 'Gourmet' },
  { id: 'acai', label: 'Açaí' },
];

export const HISTORIA = [
  { n: '01', title: 'Pegou.', text: 'Gelado na mão, do jeito que chega na sua porta.', word: 'PEGOU', img: '/img/mascote-1.webp', alt: 'Mascote da Shakez segurando o shake' },
  { n: '02', title: 'Abriu.', text: 'O cheiro de fruta já entrega o que vem aí.', word: 'ABRIU', img: '/img/mascote-2.webp', alt: 'Mascote da Shakez abrindo o shake' },
  { n: '03', title: 'Tomou.', text: 'Cremoso, com a calda escorrendo pela garrafa.', word: 'TOMOU', img: '/img/mascote-3.webp', alt: 'Mascote da Shakez tomando o shake' },
  { n: '04', title: 'Viciou.', text: 'Seu novo vício favorito. Agora é sua vez.', word: 'VICIOU', img: '/img/mascote-4.webp', alt: 'Mascote da Shakez aprovando o shake' },
];

export const brl = (n: number) => 'R$ ' + n.toFixed(2).replace('.', ',');
