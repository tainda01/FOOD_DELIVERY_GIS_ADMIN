import React from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { NavLink } from "react-router-dom";
import { FaChartPie, FaBox, FaUser, FaStar, FaUtensils, FaCommentDots, FaCalendar, FaChartLine } from 'react-icons/fa';
import { GrRestaurant } from "react-icons/gr";
import { TbTruckDelivery } from "react-icons/tb";
import { MdAreaChart } from "react-icons/md";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-options">
        <NavLink to="/" className="sidebar-option">
        <FaChartLine className="sidebar_icon" /><p>Dashboard</p>
        </NavLink>
        <NavLink to="/food/list" className="sidebar-option">
        <FaUtensils /> <p>Food</p>
        </NavLink>
        <NavLink to="/restaurant/list" className="sidebar-option">
        <GrRestaurant/> <p>Restaurant</p>
        </NavLink>
        <NavLink to="/user/list" className="sidebar-option">
        <FaUser /> <p>User</p>
        </NavLink>
        <NavLink to="/shipper" className="sidebar-option">
        <TbTruckDelivery /> <p>Shipper</p>
        </NavLink>
        <NavLink to="/order/list" className="sidebar-option">
        <FaBox /> <p>Order List</p>
        </NavLink>
        <NavLink to="/servicearea/list" className="sidebar-option">
        <MdAreaChart /> <p>Service Area</p>
        </NavLink>
        <NavLink to="/review" className="sidebar-option">
        <FaStar /> <p>Reviews</p>
        </NavLink>
        
      </div>
    </div>
  );
};

export default Sidebar;
