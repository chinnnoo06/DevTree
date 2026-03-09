import type { TDevTreeLink } from "../types"
import { Switch } from '@headlessui/react'
import { classNames } from "../utils"

type TDevTreeInputProps = {
    item: TDevTreeLink,
    handleUrlChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    handleEnableLink: (socialNetwork: string) => void
}

export const DevTreeInput = ({ item, handleUrlChange, handleEnableLink }: TDevTreeInputProps) => {
    return (
        <div className="bg-white shadow-sm p-3 flex items-center gap-5 rounded-lg">
            <div className="w-10 h-10 s:w-12 s:h-12 bg-cover shrink-0" style={{ backgroundImage: `url('/social/icon_${item.name}.svg')` }} />

            <input
                type="text"
                className="flex-1 min-w-0 border border-gray-200  focus:outline-none focus:ring-1 focus:ring-slate-800 rounded-lg text-sm lg:text-base"
                value={item.url}
                name={item.name}
                onChange={handleUrlChange}
            />

            <Switch
                checked={item.enabled}
                name={item.name}
                className={classNames(
                    item.enabled ? 'bg-lime-500' : 'bg-gray-200 hover:bg-lime-200 transition-colors duration-200',
                    'relative inline-flex h-4 w-9 s:h-6 s:w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-lime-500 focus:ring-offset-2'
                )}
                onChange={() => handleEnableLink(item.name)}
            >
                <span
                    aria-hidden="true"
                    className={classNames(
                        item.enabled ? 'translate-x-5' : 'translate-x-0',
                        'pointer-events-none inline-block w-3 h-3 s:h-5 s:w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out'
                    )}
                />
            </Switch>
        </div>
    )
}
