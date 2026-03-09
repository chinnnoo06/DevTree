import type { TSocialNetwork, TUserHandle } from "../types"

type THandleDataProps = {
    data: TUserHandle
}

export const HandleData = ({ data }: THandleDataProps) => {
    const links: TSocialNetwork[] = JSON.parse(data.links).filter((link: TSocialNetwork) => link.enabled)

    return (
        <div className="space-y-6 text-white">
            <p className="text-2xl s:text-3xl lg:text-5xl text-center text-lime-500 font-bold">@{data.handle}</p>
            {data.image && <img src={data.image} className="max-w-52 lg:max-w-64 mx-auto rounded-lg" />}

            <p className="text-center text-base lg:text-lg font-semibold text-white">{data.description}</p>
            <div className="flex flex-col gap-6">
                {links.length ?
                    links.map(link => (
                        <a
                            key={link.name}
                            className="bg-white px-3 py-1 lg:px-5 lg:py-2 flex items-center justify-center gap-2 rounded-lg hover:bg-lime-200 transition-colors duration-200"
                            href={link.url}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            <img src={`/social/icon_${link.name}.svg`} alt="imagen red social" className="w-10 h-10 lg:w-12 lg:h-12" />
                            <p className="text-black capitalize text-base lg:text-lg">Visita mi: <span className="font-semibold">{link.name}</span></p>
                           
                        </a>
                    ))
                    : <p className="text-center text-sm lg:text-base">No hay enlaces en este perfil</p>}
            </div>

        </div>
    )
}
