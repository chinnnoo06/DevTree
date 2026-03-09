import { Navigate } from "react-router-dom"

import { useAuth } from "../hooks/useAuth"
import { Spinner } from "../components/Spinner"
import { DevTree } from "../components/DevTree"

export const AppLayout = () => {
    const { data, isError, isLoading } = useAuth()

    if (isLoading) return <Spinner />

    if (isError) {
        return <Navigate to={'/'} />
    }

    if (data) return <DevTree data={data} />
}
