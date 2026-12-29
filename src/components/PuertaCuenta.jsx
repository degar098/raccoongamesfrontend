import { Link } from "react-router";
import Avisos from "./ui/Avisos";
import Mapache from "./ui/Mapache";

// Marco de iniciar sesión y crear cuenta: el mapache se asoma por arriba y reacciona a los errores
function PuertaCuenta({ saludo, titulo, errores, onSubmit, enviando, pregunta, enlace, textoEnlace, children }) {
    return (
        <div className="mx-auto max-w-md">
            <div className="flex flex-col items-center">
                <p className="pixel mb-4 bg-panel px-4 py-1.5 font-pixel text-xl">{saludo}</p>
                <Mapache animo={errores.length > 0 ? 'triste' : 'normal'} className="w-36" />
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
    );
}

export default PuertaCuenta;
