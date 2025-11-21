import { useContext } from "react"
import { StoreContext } from "../context/StoreContext"

export const useGlobalStore = () => {
    const { store, dispatch } = useContext(StoreContext)
    return { store, dispatch }
} 