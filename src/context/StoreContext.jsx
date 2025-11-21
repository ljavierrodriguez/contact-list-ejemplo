import { createContext, useEffect, useReducer } from "react";
import { initialStore, storeReducer } from "../store";


export const StoreContext = createContext()

export const StoreProvider = ({ children }) => {

    const [store, dispatch] = useReducer(storeReducer, initialStore)

    useEffect(() => {
        getContacts()
    }, [])

    const getContacts = () => {
        fetch('https://playground.4geeks.com/contact/agendas/lrodriguez')
            .then((response) => response.json())
            .then((data) => {
                dispatch({ type: 'SET_CONTACT', payload: data.contacts })
            })
            .catch((error) => console.log(error.message))
    }

    return (
        <StoreContext.Provider value={{ store, dispatch }}>
            {children}
        </StoreContext.Provider>
    )
}