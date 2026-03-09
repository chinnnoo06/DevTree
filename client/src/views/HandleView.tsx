import { useQuery } from "@tanstack/react-query"
import { Navigate, useParams } from "react-router-dom"
import { Spinner } from "../components/Spinner"
import { getUserByHanlde } from "../api/AuthAPI"
import { HandleData } from "../components/HandleData"

export const HandleView = () => {

  const params = useParams()
  const handle = params.handle!

  const { data, isError, isLoading } = useQuery({
    queryKey: ['handle', handle],
    queryFn: () => getUserByHanlde(handle),
    retry: false,
    refetchOnWindowFocus: false
  })

  if (isLoading) return <Spinner />

  if (isError) {
    return <Navigate to={'/404'} />
  }

  if (data) return <HandleData data={data}/>

}