import { Link } from "react-router";
import Avisos from "./ui/Avisos";
import Tienda from "./Tienda";
import Mapache from "./ui/Mapache";

// Marco de iniciar sesión y crear cuenta. En celular el mapache se asoma por arriba del formulario;
// en pantallas grandes está en su tienda, a un lado.
function PuertaCuenta({ saludo, titulo, errores, onSubmit, enviando, pregunta, enlace, textoEnlace, children }) {
    const animo = errores.length > 0 ? 'triste' : 'normal';
    return (
        <div className="sangrado -mt-8 -mb-12 grid lg:min-h-[max(42rem,calc(100vh-12.5rem))] lg:grid-cols-[minmax(0,1fr)_30rem] xl:grid-cols-[minmax(0,1fr)_36rem]">
            <div className="relative border-linea max-lg:hidden lg:border-r-3">
                <Tienda animo={animo} className="absolute inset-0 size-full" />
            </div>
            <div className="margen flex flex-col justify-center py-10">
                <div className="flex flex-col items-center">
                    <p className="pixel mb-4 bg-panel px-4 py-1.5 font-pixel text-xl">{saludo}</p>
                    <Mapache animo={animo} className="w-36 lg:hidden" />
                </div>
                <div className="pixel relative bg-panel p-6 sm:p-8">
                    <h1 className="mb-5 text-3xl font-bold">{titulo}</h1>
                    <Avisos mensajes={errores} />
                    <form onSubmit={onSubmit} noValidate>
                        {children}
                        <button type="submit" disabled={enviando} className="boton boton-principal mt-2 w-[calc(100%-6px)]">
                            {titulo}
                        </button>
                    </form>
                    <p className="mt-6 text-center">
                        {pregunta} <Link to={enlace} className="enlace">{textoEnlace}</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default PuertaCuenta;
