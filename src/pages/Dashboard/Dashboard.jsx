import React, { useState, useEffect } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import "./Dashboard.css";

const Dashboard = ({ url }) => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalDelivered: 0,
    totalCanceled: 0,
    totalRevenue: 0,
  });
  const [revenueData, setRevenueData] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`${url}/api/order/stats`);
        setStats(response.data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    const fetchRevenueByItem = async () => {
      try {
        const response = await axios.get(`${url}/api/order/revenue-by-item`);
        setRevenueData(response.data);
      } catch (error) {
        console.error("Error fetching revenue by item:", error);
      }
    };

    fetchStats();
    fetchRevenueByItem();
  }, [url]);

  const pieData = [
    { name: "Delivered", value: stats.totalDelivered },
    { name: "Canceled", value: stats.totalCanceled },
  ];
  const COLORS = ["#0088FE", "#FF8042"];
  
  const BAR_COLORS = ["#FF5733", "#33FF57", "#3357FF", "#FF33A1", "#FF8C33", "#33FFF3", "#A133FF", "#FFD700"];

  return (
    <div className="dashboard-container">
      <div className="dashboard-main">
        <header>
          <input type="text" placeholder="Search here" className="search-box" />
        </header>
        <div className="dashboard-content">
          <div className="stats-cards">
            <div className="card">{stats.totalOrders} Total Orders</div>
            <div className="card">{stats.totalDelivered} Total Delivered</div>
            <div className="card">{stats.totalCanceled} Total Canceled</div>
            <div className="card">${stats.totalRevenue.toFixed(2)} Total Revenue</div>
          </div>
          <div className="charts">
            {/* Pie Chart */}
            <div className="chart">
              <h3>Order Status</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} fill="#8884d8" dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="chart">
              <h3>Revenue by Food Item</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData} margin={{ top: 20, right: 30, left: 20, bottom: 50 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="_id" 
                    tick={{ fontSize: 10, angle: -30, textAnchor: "end" }} 
                    interval={0} 
                  />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="totalRevenue">
                    {revenueData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
