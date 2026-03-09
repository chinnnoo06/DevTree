import { useQueryClient } from "@tanstack/react-query"

export const AdminNavigation = () => {

  const queryClient = useQueryClient()

  const logout = () => {
    localStorage.removeItem('AUTH_DEVTREE')
    queryClient.resetQueries({ queryKey: ['user'] })
  }

  return (
    <button
      className=" bg-lime-500 hover:bg-lime-600 py-2 px-5 text-slate-800 uppercase font-semibold text-xs lg:text-sm rounded-lg cursor-pointer transition-colors duration-200"
      onClick={logout}
    >
      Cerrar Sesión
    </button>
  )
}
