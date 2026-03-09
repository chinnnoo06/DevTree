import { useMutation } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import type { TLoginForm } from "../types"
import { login } from "../api/AuthAPI"
import { ErrorMessage } from "../components/ErrorMessage"

export const LoginView = () => {
  const navigate = useNavigate()

  const initialValues: TLoginForm = {
    email: '',
    password: '',
  }
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

  const { mutate, isPending } = useMutation({
    mutationFn: login,
    onError: (error) => {
      toast.error(error.message)
    },
    onSuccess: () => {
      navigate('/admin', { replace: true })
    }
  })

  const handleLogin = (formData: TLoginForm) => mutate(formData)

  return (
    <>
      <h1 className="text-4xl text-white font-bold uppercase text-center">Iniciar Sesión</h1>

      <form
        onSubmit={handleSubmit(handleLogin)}
        className="bg-white px-5 py-10 rounded-lg space-y-10 mt-10"
        noValidate
      >
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="email" className="text-base lg:text-lg text-slate-800">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="Email de Registro"
            className="text-sm lg:text-base bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-800"
            {...register("email", {
              required: "El Email es obligatorio",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "E-mail no válido",
              },
            })}
          />
          {errors.email && (
            <ErrorMessage>{errors.email.message}</ErrorMessage>
          )}
        </div>
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="password" className="text-base lg:text-lg text-slate-800">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password de Registro"
            className="text-sm lg:text-base bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-800"
            {...register("password", {
              required: "El Password es obligatorio",
            })}
          />
          {errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
          )}
        </div>

        <input
          disabled={isPending}
          type="submit"
          className="disabled:opacity-65 bg-blue-400 hover:bg-blue-500 p-3 text-sm lg:text-base w-full uppercase text-white rounded-lg font-bold cursor-pointer transition-colors duration-200"
          value='Iniciar Sesión'
        />
      </form>

      <nav className="mt-10 flex flex-col space-y-4">
        <Link to='/auth/register' className="text-center text-white text-sm lg:text-base  font-semibold hover:text-lime-400 transition-colors duration-200">
          ¿No tienes cuenta? Crear Cuenta
        </Link>
      </nav>
    </>
  )
}
