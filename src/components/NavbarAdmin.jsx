import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/UseAuthContext";
import { IoPerson, IoLogOut, IoChevronDownSharp, IoBagAdd, IoBagSharp, IoReceiptOutline, IoPersonCircleOutline } from "react-icons/io5";
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';

function NavbarAdmin() {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logOut();
    navigate('/');
  };

  return (
    <nav className="bg-zinc-700 my-3 flex justify-between items-center
                      py-5 px-10 rounded-sm">
      <Link to='/products'>
        <h1 className="text-2xl font-bold">RaccoonGames</h1>
      </Link>
      <ul className="flex gap-x-2">
        <li>
        <Menu>
          <MenuButton className="inline-flex items-center gap-2 rounded-md bg-zinc-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-700 data-open:bg-gray-700">
            Inventario
            <IoChevronDownSharp className="size-4 fill-white/60" />
          </MenuButton>

          <MenuItems
            transition
            anchor="bottom end"
            className="w-52 origin-top-right rounded-xl border border-white/5 bg-zinc-800 p-1 text-sm/6 text-white transition duration-100 ease-out [--anchor-gap:--spacing(1)] focus:outline-none data-closed:scale-95 data-closed:opacity-0"
          >
            <MenuItem>
              <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                      onClick={() => navigate('/products')}>
                <IoBagSharp className="size-4 fill-white/30" />
                Productos
              </button>
            </MenuItem>
            <MenuItem>
              <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                      onClick={() => navigate('/add-product')}>
                <IoBagAdd className="size-4 fill-white/30" />
                Agregar producto
              </button>
            </MenuItem>
            <MenuItem>
              <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                      onClick={() => navigate('/profile')}>
                <IoPersonCircleOutline className="size-4" />
                Mi perfil
              </button>
            </MenuItem>
            <div className="my-1 h-1 bg-zinc-900" />
            <MenuItem>
              <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                      onClick={handleLogout}>
                <IoLogOut className="size-4 fill-white/30" />
                Salir
              </button>
            </MenuItem>
          </MenuItems>
        </Menu>
        </li>
        <li>
          <div className="ml-2">
            <Link className='flex items-center' to='/orders'>
              Pedidos <IoReceiptOutline size={30} className="ml-2" />
            </Link>
          </div>
        </li>
        <li className="ml-2 flex items-center gap-1">
          <IoPerson size={30}/>
          {user?.username}
        </li>
      </ul>
    </nav>
  )
}

export default NavbarAdmin
