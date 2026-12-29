import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { useTema } from '../context/UseTemaContext';
import { useIdioma } from '../i18n/IdiomaContext';
import { IDIOMAS } from '../i18n/idiomas';
import { claseMenu, claseOpcion } from './menu';
import Icono from './ui/Icono';

// Idioma y modo claro u oscuro
function Ajustes() {
    const { idioma, t, cambiarIdioma } = useIdioma();
    const { oscuro, cambiarTema } = useTema();
    return (
        <div className='flex items-center'>
            <Menu>
                <MenuButton aria-label={t.nav.idioma}
                            className='flex items-center gap-1.5 p-2 font-pixel uppercase hover:text-enlace'>
                    <Icono nombre='idioma' /> {idioma}
                </MenuButton>
                <MenuItems transition anchor='bottom end' className={claseMenu}>
                    {IDIOMAS.map(({ codigo, nombre, etiqueta }) => (
                        <MenuItem key={codigo}>
                            <button lang={etiqueta} aria-current={idioma === codigo} className={claseOpcion}
                                    onClick={() => cambiarIdioma(codigo)}>
                                <Icono nombre='palomita' size={16} className={idioma === codigo ? '' : 'invisible'} />
                                {nombre}
                            </button>
                        </MenuItem>
                    ))}
                </MenuItems>
            </Menu>
            <button type='button' onClick={cambiarTema} className='p-2 hover:text-enlace'
                    aria-label={oscuro ? t.nav.modoClaro : t.nav.modoOscuro}>
                <Icono nombre={oscuro ? 'sol' : 'luna'} size={24} />
            </button>
        </div>
    );
}

export default Ajustes;
