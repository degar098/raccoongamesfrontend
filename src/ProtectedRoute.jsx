import { Navigate, Outlet } from "react-router";
import { useAuth } from "./context/UseAuthContext";

// Solo deja pasar a usuarios con sesión iniciada
function ProtectedRoute() {
    const { isAuthenticated, isLoading } = useAuth();

    // mientras se verifica la cookie con /api/verify
    if(isLoading)
        return (<h1>Cargando...</h1>);

    if(!isAuthenticated)
        return <Navigate to='/login' replace/>;

    return (
        <Outlet/>
    );
}

export default ProtectedRoute;
