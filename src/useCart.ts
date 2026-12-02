import { useEffect, useMemo, useState } from 'react';
import { PRODUTOS, WHATSAPP, brl } from './config';

export type Modo = 'entrega' | 'retirada';

const STORAGE_KEY = 'shakez-cart-v1';

function loadCart(): Record<string, number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function useCart() {
  const [cart, setCart] = useState<Record<string, number>>(loadCart);
  const [modo, setModo] = useState<Modo>('entrega');
  const [bairro, setBairro] = useState('');
  const [pagamento, setPagamento] = useState('Pix');
  const [nome, setNome] = useState('');
  const [rua, setRua] = useState('');
  const [obs, setObs] = useState('');

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch { /* sem armazenamento */ }
  }, [cart]);

  const change = (code: string, d: number) =>
    setCart((prev) => {
      const next = { ...prev, [code]: (prev[code] || 0) + d };
      if (next[code] <= 0) delete next[code];
      return next;
    });

  const items = useMemo(
    () => PRODUTOS.filter((p) => cart[p.code]).map((p) => ({ ...p, qty: cart[p.code], sub: cart[p.code] * p.price })),
    [cart],
  );
  const count = items.reduce((a, i) => a + i.qty, 0);
  const total = items.reduce((a, i) => a + i.sub, 0);
  const entrega = modo === 'entrega';

  let bloqueio = '';
  if (!count) bloqueio = 'Adicione pelo menos um shake';
  else if (!nome.trim()) bloqueio = 'Preencha seu nome pra continuar';
  else if (entrega && !bairro) bloqueio = 'Escolha o bairro de entrega';
  else if (entrega && !rua.trim()) bloqueio = 'Preencha a rua e o número';

  const mensagem = [
    'Olá, Shakez! Quero fazer um pedido:',
    '',
    ...items.map((i) => `• ${i.qty}x ${i.name} — ${brl(i.sub)}`),
    '',
    `*Total: ${brl(total)}*${entrega ? ' + taxa de entrega' : ''}`,
    '',
    `Nome: ${nome.trim()}`,
    entrega ? `Entrega em: ${rua.trim()} — ${bairro}` : 'Vou retirar no local',
    `Pagamento: ${pagamento}`,
    ...(obs.trim() ? [`Obs.: ${obs.trim()}`] : []),
  ].join('\n');

  const linkWhatsApp = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

  return {
    cart, items, count, total, change,
    modo, setModo, bairro, setBairro, pagamento, setPagamento,
    nome, setNome, rua, setRua, obs, setObs,
    entrega, bloqueio, linkWhatsApp,
  };
}

export type Cart = ReturnType<typeof useCart>;
