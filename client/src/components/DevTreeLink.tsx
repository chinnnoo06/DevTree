import type { TSocialNetwork } from "../types"
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

type TDevTreeLinkProps = {
    link: TSocialNetwork
}

export const DevTreeLink = ({ link }: TDevTreeLinkProps) => {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
        id: link._id
    })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition
    }

    return (
        <li
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="bg-white px-3 py-1 lg:px-5 lg:py-2 flex items-center justify-center gap-2 rounded-lg hover:bg-lime-200 transition-colors duration-200"
        >
            <div
                className="w-10 h-10 lg:w-12 lg:h-12 bg-cover"
                style={{ backgroundImage: `url('/social/icon_${link.name}.svg')` }}
            ></div>
            <p className="capitalize text-sm lg:text-base">Visita mi: <span className="font-semibold">{link.name}</span></p>
        </li>
    )
}
