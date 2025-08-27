import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const UserLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      
      navigate("/login");
      return;
    }

    // Call the logout API
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/users/logout`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (res.status === 200) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      })
      .catch((err) => {
        localStorage.removeItem("token"); // Clear token on error
        navigate("/login");
      });
  }, [navigate]);

  return <div>Logging out...</div>;
};

export default UserLogout;
