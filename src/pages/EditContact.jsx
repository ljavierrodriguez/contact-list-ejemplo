import React, { useEffect, useState } from 'react'
import { useGlobalStore } from '../hooks/useGlobalStore'
import { useParams } from 'react-router-dom'
import Swal from 'sweetalert2'

const EditContact = () => {

    const { store, dispatch } = useGlobalStore()

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        address: ""
    })

    const params = useParams()

    useEffect(() => {
        const contact = store?.contacts?.find((c) => c.id === parseInt(params.id))
        if (contact) setFormData(contact)
    }, [params])

    const handleChange = e => {
        const { name, value } = e.target
        setFormData((formData) => {
            return { ...formData, [name]: value }
        })
    }

    const handleSubmit = e => {
        e.preventDefault()
        //console.log(formData)
        updateContact(formData)
    }

    const updateContact = (info_contact) => {
        fetch(`https://playground.4geeks.com/contact/agendas/lrodriguez/contacts/${info_contact.id}`, {
            method: 'PUT',
            body: JSON.stringify(info_contact),
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => response.json())
            .then((data) => {
                //Swal.fire(`Contacto ${data.name} Actualizado`, "", "success");
                Swal.fire({
                    text: `Contacto ${data.name} Actualizado`,
                    icon: 'success',
                    timer: 1500
                })
            })
            .catch((error) => console.log(error.message))
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    <h1>Edit Contact</h1>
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
                        <button className="btn btn-warning btn-sm w-100 p-2">
                            Update Contact
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default EditContact