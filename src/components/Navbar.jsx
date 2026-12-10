import { useAuth } from "../context/UseAuthContext";
import NavbarAdmin from "./NavbarAdmin";
import NavbarUser from "./NavbarUser";
import SearchBox from "./SearchBox";
import CatalogBar from "./CatalogBar";
import { Link } from "react-router";

export default function Navbar() {
    const { isAuthenticated, isAdmin } = useAuth();

    if(isAuthenticated && isAdmin)
        return <NavbarAdmin/>;
    if(isAuthenticated)
        return <NavbarUser/>;

    return (
        <header className="bg-zinc-700 my-3 rounded-lg">
            <nav className="flex flex-wrap justify-between items-center gap-4 py-4 px-4 sm:px-10">
                <Link to='/'>
                    <h1 className="text-2xl font-bold">RaccoonGames</h1>
                </Link>
                <SearchBox/>
                <div className="flex items-center gap-1">
                    <Link to='/login' className="hover:underline">Acceder</Link>
                    <span className="text-zinc-400">/</span>
                    <Link to='/register' className="hover:underline">Registrar</Link>
                </div>
            </nav>
            <CatalogBar/>
        </header>
    )
}
