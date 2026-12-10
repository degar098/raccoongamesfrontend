import { Link } from "react-router";

function HomePage() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="bg-zinc-800 max-w-md w-full p-10 rounded-md">
        <h1 className="text-3xl font-bold my-3 text-center">RaccoonGames</h1>
        <h2 className="text-xl font-bold my-3 text-center">Tienda de videojuegos</h2>
        <div>
          <p className="gap-x-2 text-justify pt-5 mt-5 text-sm">
            Videojuegos físicos nuevos y seminuevos, y códigos digitales para
            Steam, PlayStation, Xbox y Nintendo.
          </p>
          <div className="flex justify-center mt-5">
            <Link to='/getallproducts'
                  className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-4 py-2 rounded-lg">
              Ver catálogo
            </Link>
          </div>
          <hr className="my-5 h-px border-t-0 bg-transparent bg-linear-to-r
                         from-transparent via-neutral-500 to-transparent
                         opacity-25" />
          <p className="text-center text-xs">
            RaccoonGames &#9400; 2026
          </p>
        </div>
      </div>
    </div>
  )
}

export default HomePage
