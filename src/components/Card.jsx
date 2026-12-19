
import React, { useState } from 'react'
import axios from "axios"

export default function Card({ image, name, price, pid }) {

  const [loading, setLoading] = useState(false)

  const stl = {
    backgroundColor: '#f3e8ff',
    color: '#4c1d95',
    width: '280px',
    padding: '15px',
    border: '2px solid #c084fc',
    borderRadius: '18px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    transition: '0.3s ease',
    fontFamily: 'Arial, sans-serif'
  }

  const handleDelete = async (idd) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    )

    if (!confirmDelete) return

    try {
      setLoading(true)

      const del = await axios.delete(
        `http://localhost:5000/api/del/${idd}`
      )

      console.log(del)
      alert("Product deleted successfully!")

    } catch (error) {
      console.log(error)
      alert("Failed to delete product!")

    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={stl}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)'
        e.currentTarget.style.boxShadow =
          '0 12px 25px rgba(76,29,149,0.2)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow =
          '0 8px 20px rgba(0,0,0,0.12)'
      }}
    >

      <img
        src={image}
        alt={name}
        style={{
          height: '220px',
          width: '100%',
          objectFit: 'cover',
          borderRadius: '12px'
        }}
      />

      <h2 style={{
        margin: '5px 0',
        fontSize: '22px',
        textAlign: 'center'
      }}>
        {name}
      </h2>

      <h3 style={{
        color: '#16a34a',
        margin: '5px 0',
        fontSize: '20px'
      }}>
        ₹{price}
      </h3>

      <button
        onClick={() => handleDelete(pid)}
        disabled={loading}
        style={{
          backgroundColor: loading ? '#9ca3af' : '#dc2626',
          color: 'white',
          border: 'none',
          padding: '12px 25px',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '15px',
          fontWeight: 'bold',
          width: '100%',
          transition: '0.3s'
        }}
      >
        {loading ? 'Deleting...' : '🗑 Delete Product'}
      </button>

    </div>
  )
}
