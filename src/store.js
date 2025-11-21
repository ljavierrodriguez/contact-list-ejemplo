export const initialStore = {
    contacts: []
}

export const storeReducer = (state, action) => {
    switch (action.type) {
        case 'SET_CONTACT':
            return { ...state, contacts: action.payload}
        case 'ADD_CONTACT':
            return { ...state, contacts: [...state.contacts, action.payload]}
        case 'DELETE_CONTACT':
            const contacts = state.contacts.filter((contact) => contact.id !== action.payload)
            return { ...state, contacts }
        default:
            return state
    }
}