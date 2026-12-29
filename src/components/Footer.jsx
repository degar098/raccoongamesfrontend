import { Link } from 'react-router';
import { useIdioma } from '../i18n/IdiomaContext';

function Footer() {
    const { t } = useIdioma();
    return (
        <footer className='margen mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t-3 border-linea-suave py-6 text-sm text-suave'>
            <span>© 2026 Edgar De León Ortega</span>
            <div className='flex flex-wrap gap-x-6 gap-y-2'>
                <a href='https://github.com/degar098/raccoongamesfrontend' className='hover:text-tinta hover:underline'>GitHub</a>
                <Link to='/privacidad' className='hover:text-tinta hover:underline'>{t.nav.privacidad}</Link>
            </div>
        </footer>
    );
}

export default Footer;
