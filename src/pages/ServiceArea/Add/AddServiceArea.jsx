import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import './AddServiceArea.css'

const AddServiceArea = ({url}) => {

    const [restaurants, setRestaurants] = useState([]);
    const navigate = useNavigate(); 
    const [data, setData] = useState({
        restaurant_id: "",
        district: "",
    });

  const districts = ["Quận 1", "Quận 3", "Quận 5", "Quận 7", "Quận Bình Thạnh","Quận Tân Bình",
    "Quận Tân Phú", "Quận 10", "Quận 11", "Quận Gò Vấp", "Quận Phú Nhuận", "Quận Thủ Đức", 
    "Huyện Bình Chánh", "Huyện Củ Chi", "Huyện Hóc Môn", "Huyện Nhà Bè", "Huyện Cần Giờ"
  ];

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await axios.get(`${url}/api/restaurant/get-all`);
        setRestaurants(res.data.data);
        
      } catch (err) {
        console.error("Lỗi khi tải danh sách nhà hàng:", err);
      }
    };
    fetchRestaurants();
  }, []);

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!data.restaurant_id || !data.district) {
      alert("Vui lòng chọn đầy đủ thông tin!");
      return;
    }

    try {
      const res = await axios.post(`${url}/api/servicearea/add`, {
        restaurant_id: data.restaurant_id,
        district: data.district,
      });

        if (res.data) {
            toast.success("Add successfully!");
            navigate("/servicearea/list");
        } else {
            toast.error(res.data.message);
        }
    } catch (error) {
        console.error("Error", error);
        toast.error("Error!");
    }
  };

  return (

    <div className="add">
    <form className="flex-col" onSubmit={handleSubmit}>
        <div className="add-user-role flex-col">
            <p>Restaurant</p>
            <select onChange={onChangeHandler} name="restaurant_id" value={data.restaurant_id || ""} required>
               <option value="">-- Chọn nhà hàng --</option>
               {restaurants.map((restaurant) => (
               <option key={restaurant._id} value={restaurant._id}>
                {restaurant.name}
               </option>
                ))}
            </select>
        </div>
        <div className="add-user-role flex-col">
            <p>Select district</p>
            <select onChange={onChangeHandler} name="district" value={data.district || ""} required>
               <option value="">-- Chọn khu vực --</option>
               {districts.map((district,index) => (
               <option key={index} value={district}>
                {district}
               </option>
                ))}
            </select>
        </div>
        <button type="submit" className="add-btn">Add</button>
    </form>
    </div>
  );


};

export default AddServiceArea;




