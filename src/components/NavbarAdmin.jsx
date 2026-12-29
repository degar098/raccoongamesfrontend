import { NavLink } from 'react-router';
import { useIdioma } from '../i18n/IdiomaContext';
import Ajustes from './Ajustes';
import Marca from './Marca';
import MenuCuenta from './MenuCuenta';
import Icono from './ui/Icono';

function NavbarAdmin() {
    const { t } = useIdioma();
    const enlaces = [
        { to: '/products', icono: 'control', texto: t.nav.inventario },
        { to: '/add-product', icono: 'mas', texto: t.nav.agregarProducto },
        { to: '/orders', icono: 'recibo', texto: t.nav.pedidos }
    ];
    return (
        <header className='mb-8 border-b-3 border-linea bg-panel'>
            <nav className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2 margen py-3'>
                <Marca to='/products' />
                <div className='flex flex-wrap items-center gap-x-1'>
                    {enlaces.map((e) => (
                        <NavLink key={e.to} to={e.to} end
                                 className='flex items-center gap-2 px-3 py-2 font-pixel text-xl hover:text-enlace aria-[current=page]:bg-panel2'>
                            <Icono nombre={e.icono} /> {e.texto}
                        </NavLink>
                    ))}
                </div>
                <div className='flex items-center gap-1'>
                    <Ajustes />
                    <MenuCuenta opciones={[{ to: '/profile', icono: 'persona', texto: t.nav.perfil }]} />
                </div>
            </nav>
        </header>
    );
}

export default NavbarAdmin;
