import { useForm } from "react-hook-form"
import { ErrorMessage } from "../components/ErrorMessage"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { TUpdateUserForm, TUser, TUserSession } from "../types"
import { updateProfile, uploadImage } from "../api/AuthAPI"
import { toast } from "react-toastify"

export const ProfileView = () => {
  const queryClient = useQueryClient()
  const data: TUser = queryClient.getQueryData(['user'])!

  const initialValues: TUpdateUserForm = {
    handle: data.handle,
    description: data.description
  }

  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

  const updateProfileMutation = useMutation({
    mutationFn: updateProfile,
    onError: (error) => {
      toast.error(error.message)
    },
    onSuccess: (data) => {
      toast.success(data)
      queryClient.invalidateQueries({ queryKey: ['user'] })
    }
  })

  const uploadImageMutation = useMutation({
    mutationFn: uploadImage,
    onError: (error) => {
      toast.error(error.message)
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['user'], (prevData: TUserSession) => {
        return {
          ...prevData,
          image: data
        }
      })
      toast.success('Imagen actualizada con éxito')
    }
  })

  const handleUpdate = (formData: TUpdateUserForm) => {
    const updatedUser: TUser = {
      ...data,
      description: formData.description,
      handle: formData.handle
    }

    updateProfileMutation.mutate(updatedUser)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      uploadImageMutation.mutate(e.target.files[0])
    }
  }

  return (
    <form
      className="bg-white px-5 py-10 rounded-lg space-y-5"
      onSubmit={handleSubmit(handleUpdate)}
    >
      <legend className="text-lg lg:text-2xl text-slate-800 text-center font-bold uppercase">Editar Información</legend>
      <div className="grid grid-cols-1 gap-2">
        <label
          className="text-base lg:text-lg text-slate-800"
          htmlFor="handle"
        >Handle:</label>
        <input
          type="text"
          className="text-sm lg:text-base bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-800"
          placeholder="handle o Nombre de Usuario"
          {...register("handle", {
            required: "El Nombre de Usuario es obligatorio",
          })}
        />

        {errors.handle && (
          <ErrorMessage>{errors.handle.message}</ErrorMessage>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2">
        <label
          className="text-base lg:text-lg text-slate-800"
          htmlFor="description"
        >Descripción:</label>
        <textarea
          className="text-sm lg:text-base h-26 resize-none bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-800"
          placeholder="Tu Descripción"
          maxLength={100}
          {...register("description", {
            required: "La descripción es obligatoria",
            maxLength: {
              value: 100,
              message: 'La descripción es de máximo 100 caracteres'
            }
          })}
        />

        {errors.description && (
          <ErrorMessage>{errors.description.message}</ErrorMessage>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2">
        <label
          className="text-base lg:text-lg text-slate-800"
          htmlFor="handle"
        >Imagen:</label>
        <input
          id="image"
          type="file"
          name="handle"
          className="text-sm lg:text-base bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-800"
          accept="image/*"
          onChange={handleChange}
        />
      </div>

      <input
        disabled={updateProfileMutation.isPending}
        type="submit"
        className="disabled:opacity-65 bg-blue-400 hover:bg-blue-500 p-3 text-sm lg:text-base w-full uppercase text-white rounded-lg font-bold cursor-pointer transition-colors duration-200"
        value='Guardar Cambios'
      />
    </form>
  )
}
