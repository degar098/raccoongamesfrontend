import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from "../context/UseAuthContext";
import { useIdioma } from "../i18n/IdiomaContext";
import { loginSchema } from "../schemas/loginSchema";
import PuertaCuenta from "../components/PuertaCuenta";
import Campo from "../components/ui/Campo";
import CampoContrasena from "../components/ui/CampoContrasena";

function LoginPage() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(loginSchema)
    });
    const { signIn, isAuthenticated, user, errors: loginErrors } = useAuth();
    const { t } = useIdioma();
    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated)
            navigate(user?.isAdmin ? '/products' : '/getallproducts');
    }, [isAuthenticated, user, navigate]);

    return (
        <PuertaCuenta saludo={t.cuenta.saludo} titulo={t.cuenta.entrar} errores={loginErrors}
                      onSubmit={handleSubmit((values) => signIn(values))} enviando={isSubmitting}
                      pregunta={t.cuenta.sinCuenta} enlace='/register' textoEnlace={t.cuenta.crear}>
            <Campo etiqueta={t.cuenta.correo} type="email" autoComplete="email" error={errors.email} {...register("email")} />
            <CampoContrasena etiqueta={t.cuenta.contrasena} autoComplete="current-password" error={errors.password} {...register("password")} />
        </PuertaCuenta>
    )
}

export default LoginPage;
