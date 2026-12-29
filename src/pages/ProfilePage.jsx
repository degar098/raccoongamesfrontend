import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { useAuth } from '../context/UseAuthContext';
import { useIdioma } from '../i18n/IdiomaContext';
import { mensajesDeError } from '../i18n/servidor';
import { getProfileRequest } from '../api/auth';
import { profileSchema, passwordSchema } from '../schemas/profileSchema';
import Campo from '../components/ui/Campo';
import CampoContrasena from '../components/ui/CampoContrasena';
import Cargando from '../components/ui/Cargando';
import Icono from '../components/ui/Icono';
import Mapache from '../components/ui/Mapache';

function ProfilePage() {
  const { updateProfile, changePassword } = useAuth();
  const i18n = useIdioma();
  const { t, precio, fecha } = i18n;
  const [profile, setProfile] = useState(null);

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
    } catch (error) {
      toast.error(mensajesDeError(error, i18n).join(' '));
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const onSubmitProfile = handleSubmitProfile(async (values) => {
    if (values.username === profile.username) {
      toast.info(t.cuenta.nombreIgual);
      return;
    }
    if (await updateProfile(values)) await loadProfile();
  });

  const onSubmitPassword = handleSubmitPassword(async (values) => {
    if (await changePassword(values))
      resetPassword({ currentPassword: '', newPassword: '', confirm: '' }, { keepFieldsRef: true });
  });

  if (!profile) return <Cargando />;

  return (
    <div className='grid gap-7 lg:grid-cols-2'>
      <section className={`pixel flex flex-wrap items-center gap-x-6 gap-y-3 bg-panel p-6 sm:p-8 ${profile.isAdmin ? 'lg:col-span-2' : ''}`}>
        <Mapache className='w-28 shrink-0' />
        <div className='min-w-0 flex-1 basis-56'>
          <h1 className='text-3xl font-bold wrap-anywhere'>{profile.username}</h1>
          <p className='wrap-anywhere text-suave'>{profile.email}</p>
          <div className='mt-2 flex flex-wrap items-center gap-2 text-sm'>
            <span className='bg-amarillo px-2 py-0.5 text-sobre-amarillo'>
              { profile.isAdmin ? t.cuenta.administrador : t.cuenta.cliente }
            </span>
            <span className='text-suave'>{t.cuenta.miembro(fecha(profile.creado))}</span>
          </div>
        </div>
      </section>

      {
        !profile.isAdmin && (
          <section className='pixel bg-panel p-6 sm:p-8'>
            <div className='mb-4 flex flex-wrap items-center justify-between gap-2'>
              <h2 className='text-2xl font-semibold'>{t.nav.misPedidos}</h2>
              <Link to='/orders' className='boton text-lg'><Icono nombre='recibo' /> {t.cuenta.verPedidos}</Link>
            </div>
            <dl className='grid grid-cols-2 gap-3 sm:grid-cols-5'>
              {
                Object.entries(t.cuenta.resumen).map(([llave, nombre]) => (
                  <div key={llave} className='flex flex-col-reverse justify-end bg-panel2 p-2.5 text-center'>
                    <dt className='text-sm wrap-anywhere'>{nombre}</dt>
                    <dd className='font-pixel text-3xl font-bold'>{profile.pedidos[llave]}</dd>
                  </div>
                ))
              }
            </dl>
            <p className='mt-4 text-right'>
              {t.cuenta.totalPagado}: <span className='font-pixel text-xl font-bold'>{precio(profile.pedidos.totalPagado)}</span>
            </p>
          </section>
        )
      }

      <section className='pixel bg-panel p-6 sm:p-8'>
        <form onSubmit={onSubmitProfile} noValidate>
          <Campo etiqueta={t.cuenta.usuario} ayuda={t.cuenta.correoFijo} autoComplete='username'
                 error={pErrors.username} {...registerProfile('username')} />
          <div className='flex justify-end'>
            <button type='submit' disabled={savingProfile} className='boton boton-principal'>{t.cuenta.guardarNombre}</button>
          </div>
        </form>
      </section>

      <section className='pixel bg-panel p-6 sm:p-8'>
        <h2 className='mb-4 text-2xl font-semibold'>{t.cuenta.cambiarContrasena}</h2>
        <form onSubmit={onSubmitPassword} noValidate>
          <CampoContrasena etiqueta={t.cuenta.actual} autoComplete='current-password'
                           error={wErrors.currentPassword} {...registerPassword('currentPassword')} />
          <CampoContrasena etiqueta={t.cuenta.nueva} autoComplete='new-password'
                           error={wErrors.newPassword} {...registerPassword('newPassword')} />
          <CampoContrasena etiqueta={t.cuenta.confirmarNueva} autoComplete='new-password'
                           error={wErrors.confirm} {...registerPassword('confirm')} />
          <div className='flex justify-end'>
            <button type='submit' disabled={savingPassword} className='boton boton-principal'>{t.cuenta.cambiarContrasena}</button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default ProfilePage
