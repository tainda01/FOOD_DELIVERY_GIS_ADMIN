import React, { useEffect, useState } from 'react';
import './ListServiceArea.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaRegEdit } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Polygon } from 'react-leaflet';

const ListServiceArea = ({ url }) => {
  const [groupedList, setGroupedList] = useState([]);
  const [selectedArea, setSelectedArea] = useState(null);
  const navigate = useNavigate();

  const fetchList = async () => {
    try {
      const response = await axios.get(`${url}/api/servicearea/list`);
      if (response.data.success) {
        const data = response.data.data;

        if (!Array.isArray(data)) {
          setGroupedList([]);
          return;
        }

        const groupedData = {};
        data.forEach((item) => {
          const restaurantName = item.restaurant_id ? item.restaurant_id.name : 'Không xác định';
          const district = item.district || 'Không có dữ liệu';
          const areaCoordinates = item.area?.coordinates || [];

          if (!groupedData[restaurantName]) {
            groupedData[restaurantName] = { districts: new Set(), areas: [] };
          }
          groupedData[restaurantName].districts.add(district);
          if (areaCoordinates.length > 0) {
            groupedData[restaurantName].areas.push(areaCoordinates);
          }
        });

        const formattedData = Object.entries(groupedData).map(([restaurant, data]) => ({
          restaurant,
          districts: Array.from(data.districts).join(', '),
          areas: data.areas,
        }));

        setGroupedList(formattedData);
      } else {
        toast.error('Lỗi khi lấy danh sách khu vực');
      }
    } catch (error) {
      toast.error('Lỗi máy chủ');
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className='list add flex-col'>
      <p>Thêm khu vực dịch vụ</p>
      <button onClick={() => navigate('/servicearea/add')} className='add-btn'>Thêm</button>
      <br />
      <p>Danh sách khu vực dịch vụ</p>
      <div className='list-table'>
        <div className='list-servicearea-format title'>
          <b>Nhà hàng</b>
          <b>Khu vực</b>
          <b>Trực quan</b>
          <b>Hành động</b>
        </div>
        {groupedList.length > 0 ? (
          groupedList.map((item, index) => (
            <div key={index} className='list-servicearea-format'>
              <p>{item.restaurant}</p>
              <p>{item.districts}</p>
              <div>
                <button
                  onClick={() => setSelectedArea(item)}
                  className='cursor action-view-btn'
                >
                  Xem
                </button>
              </div>
              <div>
                <button
                  onClick={() => navigate(`/servicearea/edit/${item.restaurant}`)}
                  className='cursor action-edit-btn'
                >
                  <FaRegEdit />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>Không có dữ liệu khu vực giao hàng.</p>
        )}
      </div>

      {selectedArea && (
  <div className="modal">
    <div className="modal-content">
      <h3>Khu vực phục vụ của {selectedArea.restaurant}</h3>
      <MapContainer
        center={[10.776, 106.700]}
        zoom={12}
        style={{ height: '400px', width: '100%' }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {selectedArea.areas.map((coords, idx) => {
            // Chuyển đổi tọa độ từ [lng, lat] -> [lat, lng]
            const formattedCoords = coords.map(coord => coord.map(([lng, lat]) => [lat, lng]));

            return (
                <Polygon
                key={idx}
                positions={formattedCoords}
                pathOptions={{
                    color: idx % 2 === 0 ? 'blue' : 'green', // Đổi màu xen kẽ
                    weight: 3,
                    fillColor: 'rgba(0, 0, 255, 0.3)',
                    fillOpacity: 0.4,
                }}
                />
            );
            })}
        </MapContainer>
        <button onClick={() => setSelectedArea(null)}>Đóng</button>
        </div>
    </div>
    )}
    </div>
  );
};

export default ListServiceArea;
