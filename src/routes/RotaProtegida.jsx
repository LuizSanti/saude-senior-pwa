import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { AREA_POR_PERFIL } from './areas'

function RotaProtegida({ perfis }) {
  const { usuario } = useAuth()
  const location = useLocation()

  if (!usuario) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (perfis && !perfis.includes(usuario.tipoUsuario)) {
    return (
      <Navigate
        to={AREA_POR_PERFIL[usuario.tipoUsuario] || '/login'}
        replace
      />
    )
  }

  return <Outlet />
}

export default RotaProtegida