import React, { useEffect } from 'react'
import { useGlobalStore } from '../hooks/useGlobalStore'
import { FaTrash } from 'react-icons/fa'
import Swal from 'sweetalert2'
import { Link } from 'react-router-dom'

const Home = () => {

    const { store, dispatch } = useGlobalStore()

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

    const handleDelete = (contact) => {
        Swal.fire({
            //title: 'Eliminar Contacto',
            text: `Deseas eliminar al contacto ${contact.name}?`,
            showCancelButton: true,
            confirmButtonColor: "#e11616",
            confirmButtonText: "Delete"
        }).then((result) => {
            if (result.isConfirmed) {
                deleteContact(contact.id)
            }
        });
    }

    const deleteContact = (id) => {
        fetch(`https://playground.4geeks.com/contact/agendas/lrodriguez/contacts/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => {
                if (response.status === 204) {
                    dispatch({ type: 'DELETE_CONTACT', payload: id })
                    Swal.fire("Eliminado!", "", "success");
                }
            })
            .catch((error) => console.log(error.message))
    }


    return (
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    <h1>Contact List</h1>
                </div>
            </div>
            <div className="row">
                <div className="col-md-12">
                    {
                        store?.contacts && store?.contacts?.length > 0 &&
                        store?.contacts?.map((contact) => (
                            <div key={contact?.id} className='card my-2 position-relative'>
                                <span className='position-absolute top-50 end-0 translate-middle'>
                                    <FaTrash
                                        className='text-danger'
                                        style={{ cursor: 'pointer' }}
                                        onClick={() => handleDelete(contact)}
                                    />
                                </span>
                                <div className="card-body">
                                    <p className='card-text'>Name: {contact?.name}</p>
                                    <p className='card-text'>Email: {contact?.email}</p>
                                    <p className='card-text'>Phone: {contact?.phone}</p>
                                    <p className='card-text'>Address: {contact?.address}</p>
                                    <p className='card-text my-0'>
                                        <Link to={`${contact.id}/edit`}>Edit</Link>
                                    </p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Home