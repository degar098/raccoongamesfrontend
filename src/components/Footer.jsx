import { Link } from "react-router";

// Pie de página de la tienda
function Footer() {
  return (
    <footer className="mb-3 border-t border-zinc-700 py-6 px-10 flex flex-wrap justify-between gap-4 text-sm text-zinc-300">
      <Link to='/' className="hover:text-white">RaccoonGames.com</Link>
      <div className="flex flex-wrap gap-x-8 gap-y-2">
        <span>&copy;2026 Edgar De Leon Ortega</span>
        <Link to='/privacidad' className="hover:text-white hover:underline">Política de Privacidad</Link>
      </div>
    </footer>
  )
}

export default Footer
