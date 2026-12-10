import { useState, useEffect } from "react";
import { registerRequest, loginRequest, verifyTokenRequest, logoutRequest,
         updateProfileRequest, changePasswordRequest } from '../api/auth';
import { toast } from 'react-toastify';
import { AuthContext } from "./UseAuthContext";

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null); 
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [errors, setErrors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    const signUp = async (user) => {
        try{
            const res = await registerRequest(user);
            setUser(res.data);
            setIsAuthenticated(true);
            setIsAdmin(false); 
        }catch (error){
            setErrors(error.response?.data?.message ?? ['No se pudo conectar con el servidor']);
        }
    }

    const signIn = async (user) => {
        try{
            const res = await loginRequest(user);
            setUser(res.data);
            setIsAuthenticated(true);
            setIsAdmin(res.data.isAdmin);
        }catch(error){
            setErrors(error.response?.data?.message ?? ['No se pudo conectar con el servidor']);
        }
    }

    const logOut = async () => {
        try{
            await logoutRequest();
        }catch{
        }
        setIsAuthenticated(false);
        setUser(null);
        setIsAdmin(false);
    }

    const toastError = (error, defaultMessage) => {
        const message = error.response?.data?.message;
        toast.error(Array.isArray(message) ? message.join(', ') : (message ?? defaultMessage));
    };

    const updateProfile = async (data) => {
        try{
            const res = await updateProfileRequest(data);
            setUser(res.data);
            toast.success('Nombre de usuario actualizado');
            return true;
        }catch(error){
            toastError(error, 'Error al actualizar el perfil');
            return false;
        }
    }

    const changePassword = async (data) => {
        try{
            await changePasswordRequest(data);
            toast.success('Contraseña actualizada correctamente');
            return true;
        }catch(error){
            toastError(error, 'Error al cambiar la contraseña');
            return false;
        }
    }

    useEffect(() => {
        if(errors.length > 0){
            const timer = setTimeout(() => {
                setErrors([]);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [errors]);

    useEffect(() => {
        async function checkLogin() {
            try{
                const res = await verifyTokenRequest();
                setIsAuthenticated(true);
                setUser(res.data);
                setIsAdmin(res.data.isAdmin);
            }catch{
                setIsAuthenticated(false);
                setUser(null);
                setIsAdmin(false);
            }finally{
                setIsLoading(false);
            }
        }
        checkLogin();
    }, []);

    return(
        <AuthContext.Provider value={{
            signUp,
            signIn,
            logOut,
            updateProfile,
            changePassword,
            user,
            isAuthenticated,
            isAdmin,
            errors,
            isLoading
        }}>
            {children}
        </AuthContext.Provider>
    )
}
