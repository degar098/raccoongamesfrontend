import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/UseAuthContext';
import { useProducts } from '../context/UseProductContext';
import { useIdioma } from '../i18n/IdiomaContext';
import { claseMenu, claseOpcion } from './menu';
import Icono from './ui/Icono';

function MenuCuenta({ opciones }) {
    const { user, logOut } = useAuth();
    const { clearCart } = useProducts();
    const { t } = useIdioma();
    const navigate = useNavigate();

    const handleLogout = async () => {
        clearCart();
        await logOut();
        navigate('/');
    };

    return (
        <Menu>
            <MenuButton aria-label={`${t.nav.cuenta}: ${user?.username}`} className='boton boton-icono'>
                <Icono nombre='persona' />
                <span className='max-w-32 truncate max-sm:hidden'>{user?.username}</span>
                <Icono nombre='abajo' size={14} />
            </MenuButton>
            <MenuItems transition anchor='bottom end' className={claseMenu}>
                {opciones.map((o) => (
                    <MenuItem key={o.to}>
                        <button className={claseOpcion} onClick={() => navigate(o.to)}>
                            <Icono nombre={o.icono} /> {o.texto}
                        </button>
                    </MenuItem>
                ))}
                <div className='mx-2 my-1.5 h-0.75 bg-linea-suave' />
                <MenuItem>
                    <button className={claseOpcion} onClick={handleLogout}>
                        <Icono nombre='salir' /> {t.nav.salir}
                    </button>
                </MenuItem>
            </MenuItems>
        </Menu>
    );
}

export default MenuCuenta;
