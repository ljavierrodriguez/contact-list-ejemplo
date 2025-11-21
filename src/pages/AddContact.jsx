import React, { useState } from 'react'
import { useGlobalStore } from '../hooks/useGlobalStore'

const AddContact = () => {

    const { dispatch } = useGlobalStore()

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        address: ""
    })

    const handleChange = e => {
        const { name, value } = e.target
        setFormData((formData) => {
            return { ...formData, [name]: value }
        })
    }

    const handleSubmit = e => {
        e.preventDefault()
        console.log(formData)
        addContact(formData)
    }

    const addContact = (info_contact) => {
        fetch('https://playground.4geeks.com/contact/agendas/lrodriguez/contacts', {
            method: 'POST',
            body: JSON.stringify(info_contact),
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => response.json())
            .then((data) => {
                dispatch({ type: 'ADD_CONTACT', payload: data })
                setFormData({
                    name: '',
                    phone: '',
                    email: '',
                    address: ''
                })
            })
            .catch((error) => console.log(error.message))
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    <h1>Add Contact</h1>
                </div>
            </div>
            <div className="row">
                <div className="col-md-12">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group mb-3">
                            <label htmlFor="name" className="form-label">Name:</label>
                            <input type="text" name="name" id="name"
                                className="form-control"
                                placeholder='Insert Name'
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="email" className="form-label">Email:</label>
                            <input type="email" name="email" id="email"
                                className="form-control"
                                placeholder='Insert Email'
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="phone" className="form-label">Phone:</label>
                            <input type="tel" name="phone" id="phone"
                                className="form-control"
                                placeholder='Insert Phone'
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group mb-3">
                            <label htmlFor="address" className="form-label">Address:</label>
                            <input type="text" name="address" id="address"
                                className="form-control"
                                placeholder='Insert Address'
                                value={formData.address}
                                onChange={handleChange}
                            />
                        </div>
                        <button className="btn btn-primary btn-sm w-100 p-2">
                            Save Contact
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddContact