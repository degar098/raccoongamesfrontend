import { useState, useEffect } from "react";
import { registerRequest, loginRequest, verifyTokenRequest, logoutRequest,
         updateProfileRequest, changePasswordRequest } from '../api/auth';
import { toast } from 'react-toastify';
import { AuthContext } from "./UseAuthContext";
import { useIdioma } from "../i18n/IdiomaContext";
import { mensajesDeError } from "../i18n/servidor";

export const AuthProvider = ({children}) => {
    const i18n = useIdioma();
    const { t } = i18n;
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
            setErrors(mensajesDeError(error, i18n));
        }
    }

    const signIn = async (user) => {
        try{
            const res = await loginRequest(user);
            setUser(res.data);
            setIsAuthenticated(true);
            setIsAdmin(res.data.isAdmin);
        }catch(error){
            setErrors(mensajesDeError(error, i18n));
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


    const updateProfile = async (data) => {
        try{
            const res = await updateProfileRequest(data);
            setUser(res.data);
            toast.success(t.cuenta.nombreGuardado);
            return true;
        }catch(error){
            toast.error(mensajesDeError(error, i18n).join(' '));
            return false;
        }
    }

    const changePassword = async (data) => {
        try{
            await changePasswordRequest(data);
            toast.success(t.cuenta.contrasenaGuardada);
            return true;
        }catch(error){
            toast.error(mensajesDeError(error, i18n).join(' '));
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
