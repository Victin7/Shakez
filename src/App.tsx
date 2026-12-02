import { useCallback, useEffect, useRef, useState } from 'react';
import { CartSheet } from './CartSheet';
import { DESTAQUES, DEV_INSTAGRAM, FILTROS, HISTORIA, INSTAGRAM, PRODUTOS, WHATSAPP, WHATSAPP_LABEL, brl } from './config';
import { useCart } from './useCart';
import { useMotion } from './useMotion';

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 6h15l-2 9H8L6 3H3" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" />
  </svg>
);

export default function App() {
  useMotion();
  const cart = useCart();
  const [open, setOpen] = useState(false);
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]['id']>('todos');
  const [toast, setToast] = useState('');
  const toastTimer = useRef<number>();

  const add = (code: string, name: string) => {
    cart.change(code, 1);
    setToast(name);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 1400);
  };
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);
  const close = useCallback(() => setOpen(false), []);

  const visiveis = filtro === 'todos' ? PRODUTOS : PRODUTOS.filter((p) => p.cat === filtro);

  return (
    <div className="page">
      <header className="header">
        <div className="wrap">
          <a href="#topo" aria-label="Shakez, início"><img className="logo" src="/img/logo-sm.webp" alt="Shakez Milk Shake" /></a>
          <nav className="navlinks mono">
            <a href="#cardapio">CARDÁPIO</a>
            <a href="#como-pedir">COMO PEDIR</a>
          </nav>
          <button type="button" className="cart-btn tap" aria-label={`Abrir carrinho, ${cart.count} itens`} onClick={() => setOpen(true)}>
            <CartIcon /><span>{cart.count}</span>
          </button>
        </div>
      </header>

      <main>
        {/* ABERTURA */}
        <section id="topo" className="wrap hero">
          <div className="hero-art">
            <div className="hero-word" data-fx="word" aria-hidden="true">SHAKEZ</div>
            <div className="ring pulse" aria-hidden="true" style={{ width: 'clamp(270px, 36vw, 440px)' }} />
            <div className="hero-bottle" data-fx="out">
              <img className="sway" src="/img/garrafa-maracuja.webp" alt="Garrafa de Shakez de maracujá" />
            </div>
            <div className="fruit float" aria-hidden="true" style={{ ['--d' as string]: '5s', ['--r' as string]: '-14deg', left: '2%', bottom: 24 }}>
              <img src="/img/fruta-maracuja-meia.webp" alt="" style={{ width: 'clamp(100px, 13vw, 170px)', filter: 'drop-shadow(0 14px 14px #000)' }} />
            </div>
            <div className="fruit float" aria-hidden="true" style={{ ['--d' as string]: '6s', ['--r' as string]: '30deg', right: '2%', bottom: 50 }}>
              <img src="/img/fruta-chocolate.webp" alt="" style={{ width: 'clamp(90px, 12vw, 160px)' }} />
            </div>
            <div className="fruit float" aria-hidden="true" style={{ ['--d' as string]: '8s', ['--r' as string]: '-30deg', right: '12%', top: 16, zIndex: 1 }}>
              <img src="/img/fruta-morango.webp" alt="" style={{ width: 66, filter: 'blur(3px)' }} />
            </div>
          </div>
          <div className="hero-text">
            <div className="badge mono"><i />ENTREGA NO JARAGUÁ E VILA AURORA</div>
            <h1>Seu novo vício <span style={{ color: 'var(--gold)' }}>favorito.</span></h1>
            <p>Shakes, açaís e gourmets na garrafa. Monte o carrinho e o pedido chega pronto no nosso WhatsApp.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href="#cardapio" className="cta tap">
                Pedir agora
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
              </a>
              <span className="mono hint" style={{ display: 'flex', alignItems: 'center', padding: '0 6px', fontSize: 12 }}>A PARTIR DE R$ 12</span>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div>
            <span>MARACUJÁ ✕ MORANGO ✕ GOURMET ✕ AÇAÍ ✕ AÇAÍ TRUFADO ✕ SEU NOVO VÍCIO FAVORITO ✕</span>
            <span>MARACUJÁ ✕ MORANGO ✕ GOURMET ✕ AÇAÍ ✕ AÇAÍ TRUFADO ✕ SEU NOVO VÍCIO FAVORITO ✕</span>
          </div>
        </div>

        {/* DESTAQUES */}
        <section className="featured" aria-label="Mais pedidos">
          <div className="wrap featured-head" data-fx="up">
            <h2 className="h2">Mais pedidos</h2>
            <span className="mono hint" style={{ fontSize: 11 }}>ARRASTE →</span>
          </div>
          <div className="cover hscroll" data-cover>
            {DESTAQUES.map((d) => {
              const p = PRODUTOS.find((x) => x.code === d.code)!;
              return (
                <article key={d.code} className="cover-card" data-card style={{ background: d.bg, border: `1px solid ${p.color}55` }}>
                  <span className="tag mono" style={{ background: p.color }}>{d.tag}</span>
                  <img src={p.img} alt={p.name} loading="lazy" />
                  <h3>{p.name}</h3>
                  <div className="row-between">
                    <span className="price" style={{ color: p.color }}>{brl(p.price)}</span>
                    <button type="button" className="plus tap" aria-label={`Adicionar ${p.name}`} onClick={() => add(p.code, p.name)}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* CARDÁPIO */}
        <section id="cardapio" style={{ paddingTop: 14 }}>
          <div className="menu-bar">
            <div className="wrap">
              <h2 className="h2">Cardápio</h2>
              <div className="chips hscroll" role="tablist" aria-label="Filtrar cardápio">
                {FILTROS.map((f) => (
                  <button key={f.id} type="button" role="tab" aria-selected={filtro === f.id} className={`chip tap ${filtro === f.id ? 'on' : ''}`} onClick={() => setFiltro(f.id)}>{f.label}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="wrap grid">
            {visiveis.map((p) => {
              const qty = cart.cart[p.code] || 0;
              return (
                <article key={p.code} className="card" data-fx="up">
                  <div className="card-art">
                    <span aria-hidden="true" style={{ borderColor: p.color, boxShadow: `0 0 30px 4px ${p.glow}` }} />
                    <img src={p.img} alt={p.name} loading="lazy" />
                  </div>
                  <div className="card-body">
                    <span className="mono" style={{ fontSize: 10, color: p.color }}>{p.line}</span>
                    <h3>{p.name}</h3>
                    <p>{p.desc}</p>
                    <div className="row-between" style={{ marginTop: 4 }}>
                      <span className="price" style={{ fontSize: 18 }}>{brl(p.price)}</span>
                      {qty ? (
                        <div className="stepper">
                          <button type="button" className="tap" aria-label={`Diminuir ${p.name}`} onClick={() => cart.change(p.code, -1)}>−</button>
                          <span>{qty}</span>
                          <button type="button" className="tap" aria-label={`Aumentar ${p.name}`} onClick={() => add(p.code, p.name)}>+</button>
                        </div>
                      ) : (
                        <button type="button" className="add tap" onClick={() => add(p.code, p.name)}>+ Adicionar</button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* MASCOTE */}
        <section className="story" data-story data-stage="620" aria-label="O mascote da Shakez tomando um shake">
          <div className="story-stage">
            {HISTORIA.map((h, i) => (
              <div key={h.word} className="story-word" data-sword={i} aria-hidden="true" style={{ opacity: i === 0 ? 0.3 : 0 }}>{h.word}</div>
            ))}
            <div className="wrap story-inner">
              <div className="story-text">
                <div className="story-caps">
                  {HISTORIA.map((h, i) => (
                    <div key={h.n} className="story-cap" data-cap={i} style={{ opacity: i === 0 ? 1 : 0 }}>
                      <small className="mono">PASSO {h.n} / 04</small>
                      <b>{h.title}</b>
                      <span>{h.text}</span>
                    </div>
                  ))}
                </div>
                <div className="dots">{HISTORIA.map((h, i) => <span key={h.n} data-dot={i} />)}</div>
              </div>
              <div className="story-art">
                <div className="ring pulse" aria-hidden="true" style={{ width: '70%' }} />
                <div className="story-fig" data-story-fig>
                  {HISTORIA.map((h, i) => (
                    <img key={h.n} data-frame={i} src={h.img} alt={h.alt} loading="lazy" style={{ opacity: i === 0 ? 1 : 0 }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMO PEDIR */}
        <section id="como-pedir" className="wrap" style={{ paddingTop: 50 }}>
          <h2 className="h2" data-fx="up">Como pedir</h2>
          <div className="steps">
            <div className="step" data-fx="up"><b>1</b>Adicione os sabores no carrinho</div>
            <div className="step" data-fx="up"><b>2</b>Escolha entrega (Jaraguá ou Vila Aurora) ou retirada</div>
            <div className="step" data-fx="up"><b>3</b>Envie: o pedido chega pronto no WhatsApp</div>
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <img src="/img/logo.webp" alt="Shakez Milk Shake" style={{ width: 'min(320px, 70%)' }} loading="lazy" />
        <div className="footer-links">
          <a className="tap" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_LABEL}</a>
          <a className="tap" href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noopener noreferrer">@{INSTAGRAM}</a>
        </div>
        <span className="mono hint" style={{ fontSize: 11 }}>ENTREGA: JARAGUÁ · VILA AURORA · SÃO PAULO, SP</span>
        <a className="dev-credit tap" href={`https://instagram.com/${DEV_INSTAGRAM}`} target="_blank" rel="noopener noreferrer">
          <span className="mono">DESENVOLVIDO POR</span>
          <strong>Victin</strong>
          <span className="dev-handle">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
            @Victin7_
          </span>
        </a>
      </footer>

      {cart.count > 0 && (
        <div className="cart-bar">
          <button type="button" className="tap" onClick={() => setOpen(true)}>
            <em>{cart.count}</em><span>Ver carrinho</span><span>{brl(cart.total)}</span>
          </button>
        </div>
      )}

      {toast && <div className="toast" role="status">+1 {toast}</div>}
      {open && <CartSheet cart={cart} onClose={close} />}
    </div>
  );
}
