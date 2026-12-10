import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { IoPersonCircleOutline, IoReceiptOutline, IoEyeSharp, IoEyeOffSharp } from 'react-icons/io5';
import { useAuth } from '../context/UseAuthContext';
import { getProfileRequest } from '../api/auth';
import { profileSchema, passwordSchema } from '../schemas/profileSchema';
import { formatPrice } from '../utils/productOptions';
import { toast } from 'react-toastify';

const inputClass = 'w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2';
const errorBorder = (error) => (error ? { borderColor: 'red', borderWidth: 2 } : {});

function ProfilePage() {
  const { updateProfile, changePassword } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [passwordsShown, setPasswordsShown] = useState(false);

  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    reset: resetProfile,
    formState: { errors: pErrors, isSubmitting: savingProfile }
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { username: '' }
  });

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    reset: resetPassword,
    formState: { errors: wErrors, isSubmitting: savingPassword }
  } = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirm: '' }
  });

  const loadProfile = async () => {
    try {
      const res = await getProfileRequest();
      setProfile(res.data);
      resetProfile({ username: res.data.username }, { keepFieldsRef: true });
    } catch {
      toast.error('Error al obtener el perfil');
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const onSubmitProfile = handleSubmitProfile(async (values) => {
    if (values.username === profile.username) {
      toast.info('El nombre de usuario no cambió');
      return;
    }
    if (await updateProfile(values)) await loadProfile();
  });

  const onSubmitPassword = handleSubmitPassword(async (values) => {
    if (await changePassword(values))
      resetPassword({ currentPassword: '', newPassword: '', confirm: '' }, { keepFieldsRef: true });
  });

  if (!profile)
    return <p className='text-center my-5'>Cargando...</p>;

  const memberSince = new Date(profile.creado).toLocaleDateString('es-MX', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  const stats = [
    { label: 'Pedidos', value: profile.pedidos.total },
    { label: 'Pendientes', value: profile.pedidos.pendientes },
    { label: 'En proceso', value: profile.pedidos.enProceso },
    { label: 'Terminados', value: profile.pedidos.terminados },
    { label: 'Cancelados', value: profile.pedidos.cancelados },
  ];

  const EyeIcon = passwordsShown ? IoEyeSharp : IoEyeOffSharp;

  return (
    <div className='flex flex-col items-center py-5 gap-4'>
      {/* Datos de la cuenta */}
      <div className='bg-zinc-800 max-w-2xl w-full p-8 rounded-md flex items-center gap-6'>
        <IoPersonCircleOutline size={90} className='text-zinc-400 shrink-0' />
        <div className='min-w-0'>
          <h1 className='text-3xl font-bold break-all'>{profile.username}</h1>
          <p className='text-zinc-300 break-all'>{profile.email}</p>
          <div className='flex flex-wrap items-center gap-2 mt-2 text-sm'>
            <span className={`px-2 py-0.5 rounded-full ${profile.isAdmin ? 'bg-yellow-600' : 'bg-sky-700'}`}>
              { profile.isAdmin ? 'Administrador' : 'Cliente' }
            </span>
            <span className='text-zinc-400'>Miembro desde el {memberSince}</span>
          </div>
        </div>
      </div>

      {/* Resumen de pedidos (solo clientes) */}
      {
        !profile.isAdmin && (
          <div className='bg-zinc-800 max-w-2xl w-full p-8 rounded-md'>
            <div className='flex justify-between items-center mb-4'>
              <h2 className='text-xl font-bold'>Mis pedidos</h2>
              <button type='button'
                      className='flex items-center gap-2 bg-zinc-700 hover:bg-zinc-600 px-3 py-1.5 rounded-md text-sm'
                      onClick={() => navigate('/orders')}
              >
                <IoReceiptOutline /> Ver mis pedidos
              </button>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-5 gap-2 text-center'>
              {
                stats.map((s) => (
                  <div key={s.label} className='bg-zinc-700 rounded p-3'>
                    <p className='text-2xl font-bold'>{s.value}</p>
                    <p className='text-xs text-zinc-300'>{s.label}</p>
                  </div>
                ))
              }
            </div>
            <p className='text-right text-zinc-300 mt-3'>
              Total pagado: <span className='font-bold text-white'>{formatPrice(profile.pedidos.totalPagado)}</span>
            </p>
          </div>
        )
      }

      {/* Cambiar nombre de usuario */}
      <div className='bg-zinc-800 max-w-2xl w-full p-8 rounded-md'>
        <h2 className='text-xl font-bold mb-2'>Nombre de usuario</h2>
        <form onSubmit={onSubmitProfile}>
          <input type='text'
                 className={inputClass}
                 placeholder='Nombre de usuario'
                 style={errorBorder(pErrors.username)}
                 {...registerProfile('username')}
          />
          { pErrors.username && <p className='text-red-500 text-sm'>{pErrors.username.message}</p> }
          <p className='text-xs text-zinc-400'>El correo electrónico no se puede cambiar.</p>
          <div className='flex justify-end mt-2'>
            <button type='submit'
                    disabled={savingProfile}
                    className='bg-sky-600 hover:bg-sky-700 disabled:bg-zinc-600 text-white font-semibold px-4 py-2 rounded-md'
            >
              Guardar nombre
            </button>
          </div>
        </form>
      </div>

      {/* Cambiar contraseña */}
      <div className='bg-zinc-800 max-w-2xl w-full p-8 rounded-md'>
        <div className='flex justify-between items-center mb-2'>
          <h2 className='text-xl font-bold'>Cambiar contraseña</h2>
          <button type='button'
                  className='flex items-center gap-1 text-sm text-zinc-300 hover:text-white'
                  onClick={() => setPasswordsShown(!passwordsShown)}
          >
            <EyeIcon size={20} /> { passwordsShown ? 'Ocultar' : 'Mostrar' }
          </button>
        </div>
        <form onSubmit={onSubmitPassword}>
          <label htmlFor='currentPassword'>Contraseña actual</label>
          <input id='currentPassword'
                 type={passwordsShown ? 'text' : 'password'}
                 autoComplete='current-password'
                 className={inputClass}
                 style={errorBorder(wErrors.currentPassword)}
                 {...registerPassword('currentPassword')}
          />
          { wErrors.currentPassword && <p className='text-red-500 text-sm'>{wErrors.currentPassword.message}</p> }

          <label htmlFor='newPassword'>Nueva contraseña</label>
          <input id='newPassword'
                 type={passwordsShown ? 'text' : 'password'}
                 autoComplete='new-password'
                 className={inputClass}
                 style={errorBorder(wErrors.newPassword)}
                 {...registerPassword('newPassword')}
          />
          { wErrors.newPassword && <p className='text-red-500 text-sm'>{wErrors.newPassword.message}</p> }

          <label htmlFor='confirm'>Confirmar nueva contraseña</label>
          <input id='confirm'
                 type={passwordsShown ? 'text' : 'password'}
                 autoComplete='new-password'
                 className={inputClass}
                 style={errorBorder(wErrors.confirm)}
                 {...registerPassword('confirm')}
          />
          { wErrors.confirm && <p className='text-red-500 text-sm'>{wErrors.confirm.message}</p> }

          <div className='flex justify-end mt-2'>
            <button type='submit'
                    disabled={savingPassword}
                    className='bg-sky-600 hover:bg-sky-700 disabled:bg-zinc-600 text-white font-semibold px-4 py-2 rounded-md'
            >
              Cambiar contraseña
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProfilePage
