import { useNavigate } from "react-router-dom";

export const NotFoundView = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center text-center bg-slate-800 min-h-screen">
            <h1 className="text-9xl font-bold text-lime-500">404</h1>
            <p className="text-2xl mt-4 mb-6 text-[#dde1e9]">
                Oops! La página que buscas no existe.
            </p>
            <button
                onClick={() => navigate('/')}
                className="bg-lime-500 hover:bg-lime-600 py-2 px-5 text-slate-800 uppercase font-bold text-base rounded-lg cursor-pointer transition-colors duration-200"
            >
                Volver al inicio
            </button>
        </div>
    )
}
