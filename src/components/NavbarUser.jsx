import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/UseAuthContext";
import { IoPerson, IoLogOutOutline, IoChevronDownSharp, IoGameControllerOutline, IoPersonCircleOutline, IoCartOutline, IoReceiptOutline } from "react-icons/io5";
import ToolTip from "@mui/material/Tooltip";
import { useProducts } from "../context/UseProductContext";
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import SearchBox from "./SearchBox";
import CatalogBar from "./CatalogBar";

function NavbarUser() {
  const { user, logOut } = useAuth();
  const { getTotalProducts, clearCart } = useProducts();
  const navigate = useNavigate();

  const handleLogout = async () => {
    clearCart(); 
    await logOut();
    navigate('/');
  };

  return (
    <header className="bg-zinc-700 my-3 rounded-lg">
    <nav className="flex flex-wrap justify-between items-center gap-4
                      py-4 px-4 sm:px-10">
      <Link to='/'>
        <h1 className="text-2xl font-bold">RaccoonGames</h1>
      </Link>
      <SearchBox/>
      <ul className="flex gap-x-2">
        <li>
        <Menu>
          <MenuButton className="inline-flex items-center gap-2 rounded-md bg-zinc-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-700 data-open:bg-gray-700">
            Mi cuenta
            <IoChevronDownSharp className="size-4 fill-white/60" />
          </MenuButton>

          <MenuItems
            transition
            anchor="bottom end"
            className="w-52 origin-top-right rounded-xl border border-white/5 bg-zinc-800 p-1 text-sm/6 text-white transition duration-100 ease-out [--anchor-gap:--spacing(1)] focus:outline-none data-closed:scale-95 data-closed:opacity-0"
          >
            <MenuItem>
              <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                      onClick={() => navigate('/getallproducts')}>
                <IoGameControllerOutline className="size-4" />
                Tienda
              </button>
            </MenuItem>
            <MenuItem>
              <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                      onClick={() => navigate('/profile')}>
                <IoPersonCircleOutline className="size-4" />
                Mi perfil
              </button>
            </MenuItem>
            <MenuItem>
              <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                      onClick={() => navigate('/orders')}>
                <IoReceiptOutline className="size-4" />
                Mis pedidos
              </button>
            </MenuItem>
            <div className="my-1 h-1 bg-zinc-900" />
            <MenuItem>
              <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                      onClick={handleLogout}>
                <IoLogOutOutline className="size-4" />
                Salir
              </button>
            </MenuItem>
          </MenuItems>
        </Menu>
        </li>
        <li>
          <ToolTip title="Carrito de compras">
            <Link to='/cart' className="flex bg-zinc-700 hover:bg-zinc-800 text-white font-semibold rounded">
              <div className="relative">
                <IoCartOutline size={30} className='align-top m-2' />
                {
                  getTotalProducts > 0 && (
                    <span className='absolute -top-2 right-4 inline-flex items-center justify-center w-5 h-5 text-xs font-semibold leading-none text-white bg-yellow-400 rounded-full transform translate-x-1/4'>
                      {getTotalProducts}
                    </span>
                  )
                }
              </div>
            </Link>
          </ToolTip>
        </li>
        <li className="ml-2 flex items-center gap-1">
          <IoPerson size={30}/>
          {user?.username}
        </li>
      </ul>
    </nav>
    <CatalogBar/>
    </header>
  )
}

export default NavbarUser
