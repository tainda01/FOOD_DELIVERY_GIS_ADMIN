import { useState, useEffect } from "react";
import "./AddRestaurant.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";

const AddRestaurant = ({ url }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState({
        name: "",
        phone: "",
        address: "",
        delivery_radius_km: 0,
        delivery_fee_per_km: 0,
    });

    // Load dữ liệu nhà hàng khi chỉnh sửa
    useEffect(() => {
        if (id) {
            axios.get(`${url}/api/restaurant/get/${id}`)
            .then((res) => {
                if (res.data.data) {
                    setData({
                        name: res.data.data.name ,  
                        phone: res.data.data.phone ,  
                        address: res.data.data.address ,  
                        delivery_radius_km: res.data.data.delivery_radius_km ,  
                        delivery_fee_per_km: res.data.data.delivery_fee_per_km ,  
                    });
                }
            })
        
        
        }
    }, [id, url]);

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setData((prevData) => ({ ...prevData, [name]: value }));
    };

    const onSubmitHandler = async (event) => {
        event.preventDefault();

        // Kiểm tra số điện thoại hợp lệ
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(data.phone)) {
            return toast.error("Số điện thoại không hợp lệ!");
        }

        // Kiểm tra số hợp lệ cho bán kính và phí giao hàng
        const radius = Number(data.delivery_radius_km);
        const fee = Number(data.delivery_fee_per_km);
        if (isNaN(radius) || isNaN(fee)) {
            return toast.error("Vui lòng nhập số hợp lệ cho bán kính và phí giao hàng.");
        }

        const formData = {
            name: data.name,
            phone: Number(data.phone),
            address: data.address,
            delivery_radius_km: radius,
            delivery_fee_per_km: fee,
        };

        try {
            const endpoint = id ? `${url}/api/restaurant/edit/${id}` : `${url}/api/restaurant/add`;
            const response = await axios.post(endpoint, formData);

            if (response.data) {
                toast.success("Update successfully!");
                navigate("/restaurant/list");
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật nhà hàng", error);
            toast.error("Lỗi khi cập nhật nhà hàng!");
        }
    };

    return (
        <div className="add">
            <form className="flex-col" onSubmit={onSubmitHandler}>
                <div className="add-restaurant flex-col">
                    <p>Restaurant name</p>
                    <input onChange={onChangeHandler} value={data.name || ""} type="text" name="name" placeholder="Name" required />
                </div>
                <div className="add-restaurant flex-col">
                    <p>Phone</p>
                    <input onChange={onChangeHandler} value={data.phone || ""} type="tel" name="phone" placeholder="0900000000" required />
                </div>
                <div className="addrestaurant-adress flex-col">
                    <p>Address</p>
                    <input onChange={onChangeHandler} value={data.address || ""} type="text" name="address" placeholder="123 Street, City" required />
                </div>
                <div className="add-radius-fee">
                    <div className="add-radius flex-col">
                        <p>Delivery radius</p>
                        <input onChange={onChangeHandler} value={data.delivery_radius_km || ""} type="number" name="delivery_radius_km" placeholder="10" required />
                    </div>
                    <div className="add-fee flex-col">
                        <p>Delivery fee</p>
                        <input onChange={onChangeHandler} value={data.delivery_fee_per_km || ""} type="number" name="delivery_fee_per_km" placeholder="$2" required />
                    </div>
                </div>
                <button type="submit" className="add-btn">{id ? "Update" : "Add"}</button>
            </form>
        </div>
    );
};

export default AddRestaurant;
