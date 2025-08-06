
import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Assuming you have a CSS file for styling

export default function MobileNav() {
  return (
    <div className="Navbarm d-md-none d-flex justify-content-around fixed-bottom bg-light shadow">
      <Link to="/carlist" className="text-center text-decoration-none text-dark p-2">
        <i className="fa-solid fa-house-user"></i>
        <h6 className="Ntext">Home</h6>
      </Link>
      <Link to="AddCar" className="text-center text-decoration-none text-dark p-2">
        <i className="fa-solid fa-receipt"></i>
        <h6 className="Ntext">AddCar</h6>
      </Link>
      <Link to="/admin/investment" className="text-center text-decoration-none text-dark p-2">
        <i className="fa-solid fa-money-bill-1"></i>
        <h6 className="Ntext">Invesments</h6>
      </Link>
      <Link to="admin/reports" className="text-center text-decoration-none text-dark p-2">
        <i className="fa-solid fa-address-book"></i>
        <h6 className="Ntext">Reports</h6>
      </Link>
      {/* <Link to="/profile" className="text-center text-decoration-none text-dark p-2">
        <i className="fa-solid fa-user"></i>
        <h6 className="Ntext">Profile</h6>
      </Link> */}
    </div>
  );
}