
import { ErrorMessage } from './ErrorMessage'
import { useForm } from 'react-hook-form'
import slugify from 'react-slugify'
import { useMutation } from '@tanstack/react-query'
import { searchUserByHanlde } from '../api/AuthAPI'
import { Link } from 'react-router-dom'

export const SearchForm = () => {
    const { register, handleSubmit, watch, formState: { errors } } = useForm({
        defaultValues: {
            handle: ''
        }
    })

    const mutation = useMutation({
        mutationFn: searchUserByHanlde
    })

    const handle = watch('handle')

    const handleSearch = () => {
        const slug = slugify(handle)
        mutation.mutate(slug)
    }

    return (
        <form
            onSubmit={handleSubmit(handleSearch)}
            className="space-y-5"
        >
            <div className="relative flex items-center bg-white rounded-lg px-2">
                <label
                    htmlFor="handle"
                >devtree.com/</label>
                <input
                    type="text"
                    id="handle"
                    className="border-none bg-transparent p-2 focus:ring-0 flex-1 text-sm lg:text-base"
                    placeholder="elonmusk, zuck, jeffbezos"
                    {...register("handle", {
                        required: "Un Nombre de Usuario es obligatorio",
                    })}
                />

            </div>
            {errors.handle && (
                <ErrorMessage>{errors.handle.message}</ErrorMessage>
            )}

            <div className='text-sm lg:text-base'>
                {mutation.isPending && <p className='text-center'>Cargando...</p>}
                {mutation.error && <p className='text-center text-red-600 font-bold'>{mutation.error.message}</p>}
                {mutation.data && <p className='text-center font-bold'>
                    {mutation.data} ir a <Link to={'/auth/register'} className='text-lime-500 hover:text-lime-600 transition-colors duration-200' state={{ handle: slugify(handle) }} >Registro</Link>
                </p>}
            </div>


            <input
                type="submit"
                className="disabled:opacity-65 bg-blue-400 hover:bg-blue-500 p-3 text-sm lg:text-base w-full uppercase text-white rounded-lg font-bold cursor-pointer transition-colors duration-200"
                value='Obtener mi DevTree'
            />
        </form>
    )
}
