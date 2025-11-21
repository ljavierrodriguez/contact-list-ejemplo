import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AddContact from './pages/AddContact'
import Menu from './components/Menu'
import EditContact from './pages/EditContact'

const App = () => {
    return (
        <BrowserRouter>
            <Menu />
            <Routes>
                <Route path='/:id/edit' element={<EditContact />} />
                <Route path='/add' element={<AddContact />} />
                <Route path='/' element={<Home />} />
                <Route path='*' element={<h1>Page Not Found (404)</h1>} />
            </Routes>
        </BrowserRouter>
    )
}

export default App