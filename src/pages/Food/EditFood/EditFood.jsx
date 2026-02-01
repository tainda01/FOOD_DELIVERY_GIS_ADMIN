import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./EditFood.css";

const EditFood = ({url}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
    available: true,
    restaurant_id: "",
    sizes: [],
});
  const [restaurants, setRestaurants] = useState([]); // Lưu danh sách nhà hàng

  
  useEffect(() => {
    // Lấy thông tin món ăn
    axios.get(`${url}/api/food/get/${id}`)
      .then((res) => setFood(res.data))
      .catch((err) => console.error(err));
    
    // Lấy danh sách nhà hàng để chọn
    axios.get(`${url}/api/restaurant/list`)
      .then((res) => setRestaurants(res.data.data))
      .catch((err) => console.error(err));
  }, [id]);

  // Xử lý thay đổi thông tin món ăn
  const handleChange = (e) => {
    setFood({ ...food, [e.target.name]: e.target.value });
  };

  // // Xử lý thay đổi kích cỡ món ăn
  // const handleSizeChange = (index, e) => {
  //   const newSizes = [...food.sizes];
  //   newSizes[index][e.target.name] = e.target.value;
  //   setFood({ ...food, sizes: newSizes });
  // };

  // // Thêm size mới
  // const handleAddSize = () => {
  //   setFood({ ...food, sizes: [...food.sizes, { size: "", price: "" }] });
  // };

  // // Xóa size
  // const handleRemoveSize = (index) => {
  //   const newSizes = food.sizes.filter((_, i) => i !== index);
  //   setFood({ ...food, sizes: newSizes });
  // };

  // Cập nhật món ăn
  const handleUpdateFood = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${url}/api/food/edit/${id}`, food);
      navigate("/food/list");
    } catch (error) {
      console.error("Lỗi khi cập nhật món ăn", error);
    }
  };
  return (
    <div className="edit-food">
      <h2>Chỉnh sửa món ăn</h2>
      {!food.food ? (
      <p>Đang tải dữ liệu...</p>
    ) : (
      <form onSubmit={handleUpdateFood}>
        <input type="text" name="name" value={food.food.name || ""} onChange={handleChange} placeholder="Tên món" required />
        <input type="number" name="price" value={food.food.price || ""} onChange={handleChange} placeholder="Giá" required />
        <input type="text" name="category" value={food.food.category || ""} onChange={handleChange} placeholder="Danh mục" />
        <input type="text" name="image" value={food.food.image || ""} onChange={handleChange} placeholder="Hình ảnh URL" />
        <textarea name="description" value={food.food.description || ""} onChange={handleChange} placeholder="Mô tả"></textarea>

        {/* Dropdown chọn nhà hàng */}
        <select name="restaurant_id" value={food.restaurant_id || ""} onChange={handleChange} required>
          <option value="">Chọn nhà hàng</option>
          {restaurants.map((rest) => (
            <option key={rest._id} value={rest._id}>{rest.name}</option>
          ))}
        </select>

        {/* <h3>Danh sách kích cỡ</h3>
        {food.sizes.map((size, index) => (
          <div key={index} className="size-item">
            <input type="text" name="size" value={size.size} onChange={(e) => handleSizeChange(index, e)} placeholder="Kích cỡ" />
            <input type="number" name="price" value={size.price} onChange={(e) => handleSizeChange(index, e)} placeholder="Giá" />
            <button type="button" onClick={() => handleRemoveSize(index)}>Xóa</button>
          </div>
        ))}
        <button type="button" onClick={handleAddSize}>+ Thêm kích cỡ</button> */}

        <button type="submit">Cập nhật</button>
      </form>
      )}
    </div>
  );
};

export default EditFood;
