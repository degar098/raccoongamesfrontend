import { Link } from 'react-router';
import { useAuth } from '../context/UseAuthContext';
import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';
import Ajustes from './Ajustes';
import CatalogBar from './CatalogBar';
import Marca from './Marca';
import MenuCuenta from './MenuCuenta';
import NavbarAdmin from './NavbarAdmin';
import SearchBox from './SearchBox';
import Icono from './ui/Icono';

export default function Navbar() {
    const { isAuthenticated, isAdmin } = useAuth();
    const { getTotalProducts } = useProducts();
    const { t } = useIdioma();

    if (isAuthenticated && isAdmin) return <NavbarAdmin />;

    return (
        <header className='mb-8 border-b-3 border-linea bg-panel'>
            <nav className='flex flex-wrap items-center justify-between gap-x-4 gap-y-3 margen py-3'>
                <Marca corta={isAuthenticated} />
                <SearchBox />
                <div className='flex flex-wrap items-center gap-x-1 gap-y-2'>
                    <Ajustes />
                    {
                        isAuthenticated ? (
                            <>
                                <Link to='/cart' id='icono-carrito' aria-label={t.nav.carrito(getTotalProducts)}
                                      className='relative p-2 hover:text-enlace'>
                                    <Icono nombre='carrito' size={30} />
                                    {
                                        getTotalProducts > 0 && (
                                            // key: se vuelve a montar y repite la animación cada vez que cambia
                                            <span key={getTotalProducts}
                                                  className='contador absolute -top-0.5 -right-0.5 min-w-5 bg-amarillo px-1 text-center font-pixel text-sm text-sobre-amarillo'>
                                                {getTotalProducts}
                                            </span>
                                        )
                                    }
                                </Link>
                                <MenuCuenta opciones={[
                                    { to: '/getallproducts', icono: 'tienda', texto: t.nav.tienda },
                                    { to: '/profile', icono: 'persona', texto: t.nav.perfil },
                                    { to: '/orders', icono: 'recibo', texto: t.nav.misPedidos }
                                ]} />
                            </>
                        ) : (
                            <>
                                <Link to='/login' className='px-2 py-1 font-pixel text-xl hover:text-enlace'>{t.nav.acceder}</Link>
                                <Link to='/register' className='boton boton-principal'>{t.nav.registrar}</Link>
                            </>
                        )
                    }
                </div>
            </nav>
            <CatalogBar />
        </header>
    );
}
