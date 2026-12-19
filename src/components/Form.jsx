
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {
    const [products, setProducts] = useState([])
    const [data, setData] = useState({
        pname: '', pimage: '', pprice: 0
    })

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/add", data)
            console.log(res)
            alert("data added")
            fetchData()
        } catch (error) {
            console.log(error)
            alert(error)
        }
    }

    const fetchData = async () => {
        try {
            const dt = await axios.get("http://localhost:5000/api/get")
            setProducts(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #e0f2fe, #f0fdf4)',
            padding: '40px 20px',
            fontFamily: 'Arial, sans-serif'
        }}>

            {/* Form Section */}
            <div style={{
                maxWidth: '450px',
                margin: '0 auto 40px',
                backgroundColor: '#ffffff',
                padding: '30px',
                borderRadius: '18px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
            }}>

                <h2 style={{
                    textAlign: 'center',
                    color: '#166534',
                    marginBottom: '25px'
                }}>
                    🥤 Add New Product
                </h2>

                <label style={labelStyle}>Product Name</label>
                <input
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handleChange}
                    value={data.pname}
                    style={inputStyle}
                />

                <label style={labelStyle}>Image URL</label>
                <input
                    type="text"
                    placeholder="Enter image URL"
                    name="pimage"
                    onChange={handleChange}
                    value={data.pimage}
                    style={inputStyle}
                />

                <label style={labelStyle}>Price</label>
                <input
                    type="text"
                    placeholder="Enter price"
                    name="pprice"
                    onChange={handleChange}
                    value={data.pprice}
                    style={inputStyle}
                />

                <button
                    onClick={handleSubmit}
                    style={{
                        width: '100%',
                        padding: '13px',
                        marginTop: '15px',
                        backgroundColor: '#16a34a',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        transition: '0.3s'
                    }}
                >
                    + Add Product
                </button>
            </div>

            {/* Products Section */}
            <h2 style={{
                textAlign: 'center',
                color: '#14532d',
                marginBottom: '25px'
            }}>
                Our Products
            </h2>

            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '20px',
                maxWidth: '1200px',
                margin: 'auto'
            }}>
                {products.map((juice, idx) => (
                    <Card
                        key={idx}
                        image={juice.pimage}
                        name={juice.pname}
                        price={juice.pprice}
                        pid={juice._id}
                    />
                ))}
            </div>

        </div>
    )
}

// Inline styles
const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    marginTop: '15px',
    color: '#374151',
    fontWeight: '600',
    fontSize: '14px'
}

const inputStyle = {
    width: '100%',
    padding: '12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    outline: 'none',
    fontSize: '14px',
    boxSizing: 'border-box',
    backgroundColor: '#f9fafb'
}
