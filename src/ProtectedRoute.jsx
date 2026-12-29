import { Navigate, Outlet } from "react-router";
import Cargando from "./components/ui/Cargando";
import { useAuth } from "./context/UseAuthContext";

// Solo deja pasar a usuarios con sesión iniciada
function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useAuth();

    // mientras se verifica la cookie con /api/verify
    if(isLoading)
        return <Cargando/>;

    if(!isAuthenticated)
        return <Navigate to='/login' replace/>;

    return (
        <Outlet/>
    );
}

export default ProtectedRoute;
