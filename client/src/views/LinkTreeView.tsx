import { useEffect, useState } from "react"
import { social } from "../data/social"
import { DevTreeInput } from "../components/DevTreeInput"
import { isValidUrl } from "../utils"
import { toast } from "react-toastify"
import { useQueryClient } from "@tanstack/react-query"
import type { TSocialNetwork, TUser } from "../types"
import { useUpdateProfile } from "../hooks/useUpdateProfile"

export const LinkTreeView = () => {
  const { mutate } = useUpdateProfile()

  const [devTreeLinks, setDevTreeLinks] = useState(social)

  const queryClient = useQueryClient()

  const user: TUser = queryClient.getQueryData(['user'])!

  useEffect(() => {
    const updatedData = devTreeLinks.map(item => {
      const userLink = JSON.parse(user.links).find((link: TSocialNetwork) => link.name === item.name)

      if (userLink) {
        return { ...item, url: userLink.url, enabled: userLink.enabled }
      }

      return item
    })

    setDevTreeLinks(updatedData)
  }, [])

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const updatedLinks = devTreeLinks.map(item => item.name === e.target.name ? { ...item, url: e.target.value } : item)
    setDevTreeLinks(updatedLinks)
  }

  const links: TSocialNetwork[] = JSON.parse(user.links) //links de la bd

  const handleEnableLink = (socialNetwork: string) => {

    const updatedLinks = devTreeLinks.map(item => {
      if (item.name === socialNetwork) {

        if (isValidUrl(item.url)) {
          return { ...item, enabled: !item.enabled }
        } else {
          toast.error('URL no válida')
        }

      }
      return item
    })

    setDevTreeLinks(updatedLinks)

    let updatedItems: TSocialNetwork[] = [] //links ACTIVOS que se van a agregar

    const selectedSocialNetwork = updatedLinks.find(item => item.name === socialNetwork)

    if (selectedSocialNetwork?.enabled) {
      const id = links.filter(link => link._id).length + 1

      if (links.some(item => item.name === selectedSocialNetwork.name)) {
        updatedItems = links.map(link => {
          if (link.name === socialNetwork) {
            return {
              ...link,
              enabled: true,
              _id: id
            }
          } else {
            return link
          }
        })
      } else {
        const newItem = {
          ...selectedSocialNetwork,
          _id: id
        }

        updatedItems = [...links, newItem]
      }
    } else {
      const itemToDisable = links.find(
        item => item.name === selectedSocialNetwork?.name
      )

      updatedItems = links.map(item => {
        if (item.name === selectedSocialNetwork?.name) {
          return {
            ...item,
            _id: 0,
            enabled: false
          }
        }

        // Si está después del que se desactivó
        if (item._id > itemToDisable!._id) {
          return {
            ...item,
            _id: item._id - 1
          }
        }

        return item
      })
    }

    console.log(updatedItems)
    queryClient.setQueryData(['user'], (prevData: TUser) => {
      return {
        ...prevData,
        links: JSON.stringify(updatedItems)
      }
    })

    mutate(queryClient.getQueryData(['user'])!)
  }

  return (
    <div className="space-y-5">
      {devTreeLinks.map(item => (
        <DevTreeInput key={item.name} item={item} handleUrlChange={handleUrlChange} handleEnableLink={handleEnableLink} />
      ))}
    </div>
  )
}
