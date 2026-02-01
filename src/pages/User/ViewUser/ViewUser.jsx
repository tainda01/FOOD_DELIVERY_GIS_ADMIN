import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./ViewUser.css";

const ViewUser = ({ url }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        // Lấy thông tin user
        axios.get(`${url}/api/user/view/${id}`)
            .then((res) => setUser(res.data.data))
            .catch(() => console.error("Lỗi khi tải thông tin người dùng"));

        // Lấy danh sách đơn hàng của user
        axios.get(`${url}/api/order/user/${id}/orders`)
            .then((res) => setOrders(res.data.data))
            .catch(() => console.error("Lỗi khi tải danh sách đơn hàng"));
    }, [id, url]);

    if (!user) return <p className="loading">Đang tải...</p>;

    return (
        <div className="user-view">
            <h2>Thông tin Người Dùng</h2>

            <div className="avatar-container">
                <img 
                    src={user.avatar || "https://w7.pngwing.com/pngs/831/88/png-transparent-user-profile-computer-icons-user-interface-mystique-miscellaneous-user-interface-design-smile.png"} 
                    alt="User Avatar" 
                    className="user-avatar" 
                />
            </div>

            <p><strong>Tên:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Số điện thoại:</strong> {user.phone}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Địa chỉ:</strong> {user.address}</p>

            <h3>🛒 Danh sách đơn hàng</h3>
            {orders.length === 0 ? (
                <p className="no-orders">Người dùng chưa có đơn hàng nào.</p>
            ) : (
                <ul className="order-list">
                    {orders.map((order) => (
                        <li key={order._id} className="order-item">
                            <p><strong>Mã đơn:</strong> {order._id}</p>
                            <p><strong>Tổng tiền:</strong> {order.totalAmount.toLocaleString()} VND</p>
                            <p><strong>Trạng thái:</strong> {order.status}</p>
                            <p><strong>Ngày đặt hàng:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                        </li>
                    ))}
                </ul>
            )}

            <button onClick={() => navigate("/user/list")}>🔙 Quay lại</button>
        </div>
    );
};

export default ViewUser;
