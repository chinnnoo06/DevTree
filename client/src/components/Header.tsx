import { useLocation } from 'react-router-dom'
import { HomeNavigation } from './nav/HomeNavigation'
import { AdminNavigation } from './nav/AdminNavigation'
import { Logo } from './Logo'

type THeaderProps = {
    isHome?: boolean
}

export const Header = ({ isHome = false }: THeaderProps) => {
    const location = useLocation()

    return (
        <header className="bg-slate-800 py-5 px-4 xl:px-0">
            <div className={`mx-auto max-w-6xl flex flex-col items-center gap-5 ${isHome ? 'm:flex-row  m:justify-between ' : 's:flex-row  s:justify-between'}`}>
                <div className="w-52 lg:w-72 ">
                    <Logo />
                </div>

                <nav className="flex justify-end">
                    {location.pathname === '/' ? <HomeNavigation /> : <AdminNavigation />}
                </nav>
            </div>
        </header>
    )
}
