import { useEffect } from 'react';
import { BAIRROS, PAGAMENTOS, brl } from './config';
import type { Cart } from './useCart';

export function CartSheet({ cart, onClose }: { cart: Cart; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <div className="overlay">
      <button type="button" className="backdrop" aria-label="Fechar carrinho" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal="true" aria-label="Carrinho">
        <div className="sheet-grip"><span /></div>
        <div className="sheet-head">
          <h2>Seu pedido</h2>
          <button type="button" className="icon-btn" aria-label="Fechar" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <div className="sheet-body">
          {cart.count === 0 && <p className="hint" style={{ textAlign: 'center', padding: '30px 0', fontSize: 16 }}>Seu carrinho está vazio.</p>}

          {cart.items.map((it) => (
            <div className="line-item" key={it.code}>
              <img src={it.img} alt="" />
              <div>
                <strong style={{ fontSize: 15 }}>{it.name}</strong>
                <span className="mono hint" style={{ fontSize: 11 }}>{it.qty} × {brl(it.price)} = {brl(it.sub)}</span>
              </div>
              <div className="qty">
                <button type="button" className="tap" aria-label={`Diminuir ${it.name}`} onClick={() => cart.change(it.code, -1)}>−</button>
                <span>{it.qty}</span>
                <button type="button" className="tap" aria-label={`Aumentar ${it.name}`} onClick={() => cart.change(it.code, 1)}>+</button>
              </div>
            </div>
          ))}

          {cart.count > 0 && (
            <div className="form">
              <div className="seg">
                {(['entrega', 'retirada'] as const).map((m) => (
                  <button key={m} type="button" className={`tap ${cart.modo === m ? 'on' : ''}`} onClick={() => cart.setModo(m)}>
                    {m === 'entrega' ? 'Entrega' : 'Retirada'}
                  </button>
                ))}
              </div>

              <label className="field">SEU NOME
                <input type="text" autoComplete="name" value={cart.nome} onChange={(e) => cart.setNome(e.target.value)} placeholder="Como te chamamos?" />
              </label>

              {cart.entrega && (
                <>
                  <div className="field" role="group" aria-label="Bairro de entrega">BAIRRO DE ENTREGA
                    <div className="seg">
                      {BAIRROS.map((b) => (
                        <button key={b} type="button" className={`tap ${cart.bairro === b ? 'on' : ''}`} onClick={() => cart.setBairro(b)}>{b}</button>
                      ))}
                    </div>
                    <span className="hint" style={{ fontFamily: 'var(--body)', letterSpacing: 0 }}>Por enquanto entregamos só no Jaraguá e na Vila Aurora. Fora disso, escolha Retirada.</span>
                  </div>
                  <label className="field">RUA E NÚMERO
                    <input type="text" autoComplete="street-address" value={cart.rua} onChange={(e) => cart.setRua(e.target.value)} placeholder="Rua, número, complemento" />
                  </label>
                </>
              )}

              <div className="field" role="group" aria-label="Pagamento">PAGAMENTO
                <div className="seg">
                  {PAGAMENTOS.map((p) => (
                    <button key={p} type="button" className={`tap ${cart.pagamento === p ? 'on' : ''}`} onClick={() => cart.setPagamento(p)}>{p}</button>
                  ))}
                </div>
              </div>

              <label className="field">OBSERVAÇÃO (OPCIONAL)
                <input type="text" value={cart.obs} onChange={(e) => cart.setObs(e.target.value)} placeholder="Ex.: troco pra R$ 50" />
              </label>
            </div>
          )}
        </div>

        <div className="sheet-foot">
          <div className="row-between" style={{ alignItems: 'baseline' }}>
            <span style={{ color: 'var(--muted)', fontSize: 14 }}>Total{cart.entrega && cart.count ? ' (+ entrega)' : ''}</span>
            <span className="price" style={{ fontSize: 24, color: 'var(--gold)' }}>{brl(cart.total)}</span>
          </div>
          {cart.bloqueio ? (
            <div className="blocked">{cart.bloqueio}</div>
          ) : (
            <a className="send tap" href={cart.linkWhatsApp} target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" /></svg>
              Enviar pedido no WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
