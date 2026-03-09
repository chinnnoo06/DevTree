import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom"
import { ErrorMessage } from "../components/ErrorMessage";
import type { TRegisterForm } from "../types";
import { useMutation } from "@tanstack/react-query";
import { createAccount } from "../api/AuthAPI";
import { toast } from "react-toastify";

export const RegisterView = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const initialValues: TRegisterForm = {
    name: '',
    email: '',
    handle:  location?.state?.handle || '',
    password: '',
    password_confirmation: '',
  }

  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({ defaultValues: initialValues });

  const password = watch('password');

  const { mutate, isPending } = useMutation({
    mutationFn: createAccount,
    onError: (error) => {
      toast.error(error.message)
    },
    onSuccess: (data) => {
      toast.success(data)
      reset()
      navigate('/auth/login', { replace: true })
    }
  })

  const handleRegister = (formData: TRegisterForm) => mutate(formData)

  return (
    <>
      <h1 className="text-4xl text-white font-bold uppercase text-center">Crear Cuenta</h1>

      <form
        onSubmit={handleSubmit(handleRegister)}
        className="bg-white px-5 py-10 rounded-lg space-y-10 mt-10"
      >
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="name" className="text-base lg:text-lg text-slate-800">Nombre</label>
          <input
            id="name"
            type="text"
            placeholder="Tu Nombre"
            className="text-sm lg:text-base bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-800"
            {...register("name", {
              required: "El Nombre es obligatorio",
            })}
          />
          {errors.name && (
            <ErrorMessage>{errors.name.message}</ErrorMessage>
          )}
        </div>
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="email" className="text-base lg:text-lg text-slate-800">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="Email de Registro"
            className="text-sm lg:text-base bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-800"
            {...register("email", {
              required: "El Email de registro es obligatorio",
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
          <label htmlFor="handle" className="text-base lg:text-lg text-slate-800">Handle</label>
          <input
            id="handle"
            type="text"
            placeholder="Nombre de usuario: sin espacios"
            className="text-sm lg:text-base bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-800"
            {...register("handle", {
              required: "El Nombre de Usuario es obligatorio",
            })}
          />
          {errors.handle && (
            <ErrorMessage>{errors.handle.message}</ErrorMessage>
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
              minLength: {
                value: 8,
                message: 'El Password debe ser mínimo de 8 caracteres'
              }
            })}
          />
          {errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
          )}
        </div>

        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="password_confirmation" className="text-base lg:text-lg text-slate-800">Repetir Password</label>
          <input
            id="password"
            type="password"
            placeholder="Repetir Password"
            className="text-sm lg:text-base bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-800"
            {...register("password_confirmation", {
              required: "Repetir Password es obligatorio",
              validate: value => value === password || 'Los Passwords no son iguales'
            })}
          />

          {errors.password_confirmation && (
            <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
          )}
        </div>

        <input
          disabled={isPending}
          type="submit"
          className="disabled:opacity-65 bg-blue-400 hover:bg-blue-500 p-3 text-sm lg:text-base w-full uppercase text-white  rounded-lg font-bold cursor-pointer transition-colors duration-200"
          value='Crear Cuenta'
        />
      </form>

      <nav className="mt-10 flex flex-col space-y-4">
        <Link to='/auth/login' className="text-center text-white text-sm lg:text-base font-semibold hover:text-lime-400 transition-colors duration-200">
          ¿Ya tienes una cuenta? Inicia Sesión
        </Link>
      </nav>
    </>
  )
}
