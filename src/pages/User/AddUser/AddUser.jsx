import { useState, useEffect } from "react";
import "./AddUser.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import { assets } from '../../../assets/assets'

const AddUser = ({ url }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState({
        name: "",
        email: "",
        password:"",
        phone: "",
        role: "",
        address: "",
    });

    // Load dữ liệu user khi chỉnh sửa
    useEffect(() => {
        if (id) {
            axios.get(`${url}/api/user/view/${id}`)
            .then((res) => {
                if (res.data.data) {
                    setData({
                        name: res.data.data.name ,  
                        email: res.data.data.email ,  
                        password: "" ,  
                        phone: res.data.data.phone ,  
                        role: res.data.data.role , 
                        address: res.data.data.address ,  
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

        const formData = {
            name: data.name,
            email: data.email,
            password:data.password,
            phone: data.phone,
            role: data.role,
            address: data.address,
        }

        try {
            const endpoint = id ? `${url}/api/user/edit/${id}` : `${url}/api/user/add`;
            const response = await axios.post(endpoint, formData);

            if (response.data) {
                toast.success("Update successfully!");
                navigate("/user/list");
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật user", error);
            toast.error("Lỗi khi cập nhật user!");
        }
    };

    return (
        <div className="add">
            <form className="flex-col" onSubmit={onSubmitHandler}>

                <div className="add-user flex-col">
                    <p>User name</p>
                    <input onChange={onChangeHandler} value={data.name || ""} type="text" name="name" placeholder="name" required />
                </div>
                <div className="add-user flex-col">
                    <p>Email</p>
                    <input onChange={onChangeHandler} value={data.email || ""} type="email" name="email" placeholder="abc@gmail.com" required />
                </div>
                <div className="add-user flex-col">
                    <p>Password</p>
                    <input onChange={onChangeHandler} value={data.password || ""} type="password" name="password" placeholder="password" required />
                </div>
                <div className="add-user flex-col">
                    <p>Phone</p>
                    <input onChange={onChangeHandler} value={data.phone || ""} type="tel" name="phone" placeholder="0900000000" required />
                </div>
                <div className="add-user-adress flex-col">
                    <p>Address</p>
                    <input onChange={onChangeHandler} value={data.address || ""} type="text" name="address" placeholder="123 Street, City" required />
                </div>
                <div className="add-user-role flex-col">
                    <p>Role User</p>
                    <select onChange={onChangeHandler} name="role" value={data.role || ""} required>
                        <option value="admin">Admin</option>
                        <option value="customer">Customer</option>
                        <option value="shipper">Shipper</option>
                    </select>
                </div>
                <button type="submit" className="add-btn">{id ? "Update" : "Add"}</button>
            </form>
        </div>
    );
};

export default AddUser;
