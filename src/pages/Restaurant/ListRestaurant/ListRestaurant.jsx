import React, { useEffect, useState } from 'react';
import './ListRestaurant.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaRegEdit } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Pagination from '../../../components/Pagination/Pagination';

const ListRestaurant = ({ url }) => {
  const [list, setList] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [foodList, setFoodList] = useState([]);
  const [showFoodModal, setShowFoodModal] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState("");

  const fetchList = async (page = 1) => {
    const response = await axios.get(`${url}/api/restaurant/list?page=${page}`);
    if (response.data.success) {
      setList(response.data.data);
      setTotalPages(response.data.totalPages);
      setCurrentPage(page);
    } else {
      toast.error("Error");
    }
  };

  const fetchFoodList = async (restaurantId, restaurantName) => {
    try {
      const response = await axios.get(`${url}/api/food/get-by-restaurant?restaurant_id=${restaurantId}`);
      if (response.data.success) {
        setFoodList(response.data.data);
        setSelectedRestaurant(restaurantName);
        setShowFoodModal(true);
      } else {
        toast.error("Không có món ăn nào!");
      }
    } catch (error) {
      toast.error("Lỗi khi tải danh sách món ăn!");
    }
  };

  const removeRestaurant = async (restaurantId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa chứ?")) {
      const response = await axios.delete(`${url}/api/restaurant/remove`, { data: { id: restaurantId } });
      if (response.data.success) {
        toast.success("Delete successful");
        await fetchList();
      } else {
        toast.error("Error");
      }
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className='list add flex-col'>
      <button onClick={() => navigate(`/restaurant/add`)} className='add-btn cursor'>Add</button>
      <p>All Restaurant List</p>
      <div className="list-table">
        <div className="list-table-format-res title">
          <b>Name</b>
          <b>Phone</b>
          <b>Address</b>
          <b>Location</b>
          <b>Delivery radius</b>
          <b>Delivery fee</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          return (
            <div key={index} className='list-table-format-res'>
              <p 
                className="restaurant-name cursor"
                onClick={() => fetchFoodList(item._id, item.name)}
                style={{ color: "blue", textDecoration: "underline", cursor: "pointer" }}
              >
                {item.name}
              </p>
              <p>{item.phone}</p>
              <p>{item.address}</p>
              <p>
                <button className='cursor action-view-btn' onClick={() => {
                  if (item.location && item.location.coordinates) {
                    setSelectedLocation(item.location.coordinates);
                    setShowMap(true);
                  } else {
                    toast.error("Không có dữ liệu vị trí!");
                  }
                }}>
                  Xem
                </button>
              </p>
              <p>{item.delivery_radius_km}</p>
              <p>{item.delivery_fee_per_km}</p>
              <div>
                <button onClick={() => removeRestaurant(item._id)} className='cursor action-remove-btn'><MdDelete /></button>
                <button onClick={() => navigate(`/restaurant/edit/${item._id}`)} className='cursor action-edit-btn'><FaRegEdit /></button>
              </div>
            </div>
          );
        })}
      </div>

      <Pagination 
        currentPage={currentPage} 
        totalPages={totalPages} 
        onPageChange={fetchList} 
      />

      {/* Modal hiển thị danh sách món ăn */}
      {showFoodModal && (
        <div className="modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setShowFoodModal(false)}>✖</button>
            <h3>Danh sách món ăn của {selectedRestaurant}</h3>
            <div className="food-list">
              {foodList.length > 0 ? (
                foodList.map((food, index) => (
                  <div key={index} className="food-item">
                    <img src={`${url}/images/`+food.image} alt={food.name} className="food-image" />
                    <div className="food-info">
                      <b>{food.name}</b>
                      <p>{food.description}</p>
                      <span className="food-price">${food.price}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p>Không có món ăn nào</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Hiển thị modal bản đồ khi nhấn "Xem" */}
      {showMap && selectedLocation && (
        <div className="map-modal">
          <div className="map-container">
            <button className="close-btn" onClick={() => setShowMap(false)}>✖</button>
            <MapContainer center={[selectedLocation[1], selectedLocation[0]]} zoom={15} style={{ height: "400px", width: "100%" }}>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[selectedLocation[1], selectedLocation[0]]}>
                <Popup>Vị trí nhà hàng</Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListRestaurant;
