import { Outlet } from "react-router-dom"
import { ToastContainer } from "react-toastify"

import 'react-toastify/dist/ReactToastify.css'
import { Logo } from "../components/Logo"

export const AuthLayout = () => {
    return (
        <>
            <div className="bg-slate-800 min-h-screen font-poppins">
                <div className="max-w-2xl mx-auto pt-10 px-4 xl:px-0 ">
                   
                    <div className="max-w-90 lg:max-w-120 mx-auto ">
                        <Logo />
                    </div>

                    <div className="py-10 w-full ">
                        <Outlet />
                    </div>
                </div>
            </div>

            <ToastContainer pauseOnFocusLoss={false} pauseOnHover={false} />
        </>
    )
}
