import { Link } from "react-router-dom"

export const HomeNavigation = () => {
  return (
    <div className="flex gap-5 items-center">
      <Link to={'/auth/login'} className="text-white hover:text-lime-600  uppercase font-semibold text-xs lg:text-sm cursor-pointer transition-colors duration-200">
        Iniciar Sesion
      </Link>

        <Link to={'/auth/login'} className="bg-lime-500 hover:bg-lime-600 py-2 px-5 text-slate-800 uppercase font-semibold text-xs lg:text-sm rounded-lg cursor-pointer transition-colors duration-200">
        Crear Cuenta
      </Link>
    </div>
  )
}
