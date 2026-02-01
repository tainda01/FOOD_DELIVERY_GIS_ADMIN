import './Orders.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../../assets/assets';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet.heat'; // Import heatmap
import L from 'leaflet'; // 
import Pagination from '../../components/Pagination/Pagination';

const HeatmapLayer = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !L.heatLayer || points.length === 0) return;

    console.log("Adding heatmap with points:", points);

    const heatLayer = L.heatLayer(points, {
      radius: 20, 
      blur: 25, 
      maxZoom: 17,
      minOpacity: 0.4, 
    }).addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, points]);

  return null;
};

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);
  const [heatmapData, setHeatmapData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchAllOrders = async (page = 1) => {
    try {
      const response = await axios.get(`${url}/api/order/list?page=${page}`);
      if (response.data.success) {
        setOrders(response.data.data);
        setTotalPages(response.data.totalPages);
        setCurrentPage(page); 
      } else {
        toast.error("Error fetching orders");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  useEffect(() => {
    if (orders.length > 0) {
      const locations = orders
        .filter(order => order.delivery_location?.coordinates)
        .map(order => {
          const [lng, lat] = order.delivery_location.coordinates;
          return [lat, lng, 5]; // Định dạng cho heatmap
        });

      setHeatmapData(locations);
      console.log("Updated heatmapData:", locations);
    }
  }, [orders]); 

  const statusHandler = async (event, orderId) => {
    if (window.confirm("Bạn có chắc chắn cập nhật trạng thái đơn hàng chứ?")) {
      try {
        const response = await axios.post(`${url}/api/order/status`, {
          orderId,
          status: event.target.value,
        });
        if (response.data.success) {
          await fetchAllOrders();
        }
      } catch (error) {
        console.error("Error updating order status:", error);
      }
    }
  };

  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order, index) => (
          <div key={index} className="order-item">
            <img src={assets.parcel_icon} alt="" />
            <div>
              <p className='order-item-food'>
                {order.items.map((item, idx) => (
                  idx === order.items.length - 1
                    ? `${item.name} x ${item.quantity}`
                    : `${item.name} x ${item.quantity}, `
                ))}
              </p>
              <div className="order-item-address">
                <p>{order.address}</p>
              </div>
              <p className="order-item-phone">{order.address.phone}</p>
            </div>
            <p>Items: {order.items.length}</p>
            <p>${order.amount}</p>
            <select onChange={(event) => statusHandler(event, order._id)} value={order.status}>
              <option value="pending">Pending</option>
              <option value="preparing">Preparing</option>
              <option value="on_the_way">On the way</option>
              <option value="delivered">Delivered</option>
              <option value="canceled">Canceled</option>
            </select>
          </div>
        ))}

      <Pagination 
        currentPage={currentPage} 
        totalPages={totalPages} 
        onPageChange={fetchAllOrders} 
      />
      </div>

      {/* Bản đồ nhiệt */}
      <div className="heatmap-container">
        <h3 >Khu vực nhiều đơn hàng</h3>
        <MapContainer center={[10.776, 106.700]} zoom={12} style={{ height: '500px', width: '100%',marginTop:'20px' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <HeatmapLayer points={heatmapData} />
        </MapContainer>
      </div>
    </div>
  );
};

export default Orders;
