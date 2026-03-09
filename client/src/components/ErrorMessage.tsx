import type { ReactNode } from "react"

export const ErrorMessage = ({children} : {children: ReactNode}) => {
  return (
    <span className="text-sm font-semibold text-red-500">{children}</span>
  )
}
