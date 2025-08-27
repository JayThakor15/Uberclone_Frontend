import axios from 'axios'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'


const CaptionLogout = () => {
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('token')

        if (!token) {
            navigate('/caption-login')
            return;
        }

        // Call the logout API
        axios
            .get(`${import.meta.env.VITE_BASE_URL}/captions/logout`, {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => {
                if (res.status === 200) {
                    localStorage.removeItem('token')
                    navigate('/caption-login')
                }
            })
            .catch((err) => {
                localStorage.removeItem('token') // Clear token on error
                navigate('/caption-login')
            });
        })
  return (
    <div>CaptionLogout</div>
  )
}

export default CaptionLogout