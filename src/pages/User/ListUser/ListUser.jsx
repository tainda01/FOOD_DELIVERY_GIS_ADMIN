import React, { useEffect, useState } from 'react';
import './ListUser.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaRegEdit } from 'react-icons/fa';
import { GrView } from "react-icons/gr";
import { MdDelete } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const ListUser = ({ url }) => {
  const [list, setList] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const navigate = useNavigate();

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/user/list`);
    if (response.data.success) {
      setList(response.data.data);
    } else {
      toast.error("Error");
    }
  };

  const removeUser = async (userId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa chứ?")) {
      const response = await axios.delete(`${url}/api/user/remove`, { data: { id: userId } });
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
      <button onClick={() => navigate(`/user/add`)} className='add-btn cursor'>Add</button>
      <p>All User List</p>
      <div className="list-table">
        <div className="list-table-format-user title">
          <b>Name</b>
          <b>Email</b>
          <b>Phone</b>
          <b>Address</b>
          <b>Location</b>
          <b>Role</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          return (
            <div key={index} className='list-table-format-user'>
              <p>{item.name}</p>
              <p>{item.email}</p>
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
                  Xem vị trí
                </button>
              </p>
              <p className='user-role'>{item.role}</p>
              <div>
                <button onClick={() => navigate(`/user/view/${item._id}`)} className='cursor action-view-btn'><GrView /></button>
                <button onClick={() => removeUser(item._id)} className='cursor action-remove-btn'><MdDelete /></button>
                <button onClick={() => navigate(`/user/edit/${item._id}`)} className='cursor action-edit-btn'><FaRegEdit /></button>
              </div>
            </div>
          );
        })}
      </div>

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

export default ListUser;
