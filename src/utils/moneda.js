// Una moneda vuela del botón al carrito. Es adorno: si algo falta, no pasa nada.
export function lanzarMoneda(origen) {
    const destino = document.getElementById('icono-carrito');
    if (!origen || !destino || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const desde = origen.getBoundingClientRect();
    const hasta = destino.getBoundingClientRect();
    const moneda = document.createElement('div');
    moneda.setAttribute('aria-hidden', 'true');
    Object.assign(moneda.style, {
        position: 'fixed', zIndex: 60, pointerEvents: 'none', width: '20px', height: '20px',
        left: `${desde.left + desde.width / 2 - 10}px`, top: `${desde.top}px`,
        background: '#f6c445', boxShadow: '0 -3px #1b1b1f, 0 3px #1b1b1f, -3px 0 #1b1b1f, 3px 0 #1b1b1f, inset -4px 0 #c9962a'
    });
    document.body.append(moneda);

    const x = hasta.left + hasta.width / 2 - (desde.left + desde.width / 2);
    const y = hasta.top - desde.top;
    moneda.animate([
        { transform: 'translate(0, 0)' },
        { transform: 'translate(0, -46px) scaleX(0.2)', offset: 0.2 },
        { transform: 'translate(0, -56px)', offset: 0.35 },
        { transform: `translate(${x}px, ${y}px) scale(0.6)` }
    ], { duration: 750, easing: 'steps(18)' }).finished.finally(() => moneda.remove());
}
