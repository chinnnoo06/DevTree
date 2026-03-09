import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { updateProfile } from "../api/AuthAPI"
export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: updateProfile,
    onError: (error: Error) => {
      toast.error(error.message)
    }
  })
}
