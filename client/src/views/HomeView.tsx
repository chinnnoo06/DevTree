import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { SearchForm } from "../components/SearchForm"


export const HomeView = () => {
    return (
        <div className="font-poppins">
            <Header isHome={true}/>

            <main className="px-4 xl:px-0 py-10 min-h-[80vh] lg:min-h-screen bg-no-repeat bg-top-right lg:bg-home lg:bg-home-xl flex items-center lg:items-start">
                <div className="max-w-6xl mx-auto lg:mt-10">
                    <div className="lg:w-1/2 space-y-6">
                        <h1 className="text-6xl font-black">
                            Todas tus <span className="text-blue-400">Redes Sociales </span>
                            en un enlace
                        </h1>

                        <p className="text-slate-800 text-lg lg:text-xl">Únete a más de 200 mil developers compartiendo sus redes sociales, comparte tu perfil de TikTok, Facebook, Instagram, YouTube, Github y más</p>

                        <SearchForm />
                    </div>
                </div>
            </main>
            
            <Footer/>
        </div>
    )
}
