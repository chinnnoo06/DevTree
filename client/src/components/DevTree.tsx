import 'react-toastify/dist/ReactToastify.css'
import { Link, Outlet } from 'react-router-dom'
import { NavigationTabs } from './NavigationTabs'
import { ToastContainer } from 'react-toastify'
import type { TSocialNetwork, TUser, TUserSession } from '../types'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { DevTreeLink } from './DevTreeLink'
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { DndContext, closestCenter, type DragEndEvent } from '@dnd-kit/core'
import { useUpdateProfile } from '../hooks/useUpdateProfile'
import { Header } from './Header'
import { Footer } from './Footer'

type TDevTreeProps = {
    data: TUserSession
}

export const DevTree = ({ data }: TDevTreeProps) => {
    const { mutate } = useUpdateProfile()
    const [enabledLinks, setEnabledLinks] = useState<TSocialNetwork[]>(JSON.parse(data.links).filter((item: TSocialNetwork) => item.enabled))

    useEffect(() => {
        setEnabledLinks(JSON.parse(data.links).filter((item: TSocialNetwork) => item.enabled))
    }, [data])

    const queryClient = useQueryClient()

    const handleDragEnd = (e: DragEndEvent) => {
        const { active, over } = e

        if (over && over.id) {
            const prevIndex = enabledLinks.findIndex(link => link._id === active.id)
            const newIndex = enabledLinks.findIndex(link => link._id === over.id)
            const order = arrayMove(enabledLinks, prevIndex, newIndex)
            setEnabledLinks(order)

            const disabledLinks: TSocialNetwork[] = JSON.parse(data.links).filter((item: TSocialNetwork) => !item.enabled)
            const links = order.concat(disabledLinks)

            queryClient.setQueryData(['user'], (prevData: TUser) => {
                return {
                    ...prevData,
                    links: JSON.stringify(links)
                }
            })

            mutate(queryClient.getQueryData(['user'])!)
        }
    }

    return (
        <div className='font-poppins'>

            <Header />
            
            <div className="py-5">
                <main className="mx-auto max-w-6xl px-4 xl:px-0">

                    <NavigationTabs />

                    <div className="flex justify-center">
                        <Link
                            className="font-semibold text-slate-800 text-xl lg:text-2xl"
                            to={`/${data.handle}`}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            <div className='flex flex-col s:flex-row gap-2 justify-center items-center'>
                                <p>Visitar Mi Perfil:</p>
                                <span className='opacity-75'>/{data.handle}</span>
                            </div>

                        </Link>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-10 mt-5 items-start">
                        <div className="w-full">
                            <Outlet />
                        </div>
                        <div className="w-full lg:w-96 bg-slate-800 p-5 space-y-6 rounded-lg">
                            <p className='text-2xl lg:text-3xl text-center text-lime-500 font-bold'>@{data.handle}</p>

                            {data.image &&
                                <img src={data.image} alt='Imagen Perfil' className='mx-auto max-w-42 lg:max-w-52 rounded-lg' />
                            }

                            <p className='text-center text-base lg:text-lg font-semibold text-white'>{data.description}</p>

                            <DndContext
                                collisionDetection={closestCenter}
                                onDragEnd={handleDragEnd}
                            >
                                <div className='flex flex-col gap-5'>
                                    <SortableContext
                                        items={enabledLinks.map(link => link._id)}
                                        strategy={verticalListSortingStrategy}
                                    >
                                        {enabledLinks.map(link => (
                                            <DevTreeLink key={link.name} link={link} />
                                        ))}
                                    </SortableContext>
                                </div>
                            </DndContext>


                        </div>
                    </div>
                </main>
            </div >

            <Footer/>
            
            <ToastContainer pauseOnFocusLoss={false} pauseOnHover={false} />
        </div >
    )
}
