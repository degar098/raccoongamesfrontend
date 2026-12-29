import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from "../context/UseAuthContext";
import { useIdioma } from "../i18n/IdiomaContext";
import { registerSchema } from "../schemas/registerSchema";
import PuertaCuenta from "../components/PuertaCuenta";
import Campo from "../components/ui/Campo";
import CampoContrasena from "../components/ui/CampoContrasena";

function RegisterPage() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(registerSchema)
    });
    const { signUp, isAuthenticated, user, errors: registerErrors } = useAuth();
    const { t } = useIdioma();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated)
            navigate(user?.isAdmin ? '/products' : '/getallproducts');
    }, [isAuthenticated, user, navigate]);

    return (
        <PuertaCuenta saludo={t.cuenta.saludoNuevo} titulo={t.cuenta.crear} errores={registerErrors}
                      onSubmit={handleSubmit((values) => signUp(values))} enviando={isSubmitting}
                      pregunta={t.cuenta.conCuenta} enlace='/login' textoEnlace={t.cuenta.entrar}>
            <Campo etiqueta={t.cuenta.usuario} autoComplete="username" error={errors.username} {...register("username")} />
            <Campo etiqueta={t.cuenta.correo} type="email" autoComplete="email" error={errors.email} {...register("email")} />
            <CampoContrasena etiqueta={t.cuenta.contrasena} autoComplete="new-password" error={errors.password} {...register("password")} />
            <CampoContrasena etiqueta={t.cuenta.confirmarContrasena} autoComplete="new-password" error={errors.confirm} {...register("confirm")} />
        </PuertaCuenta>
    )
}

export default RegisterPage;
