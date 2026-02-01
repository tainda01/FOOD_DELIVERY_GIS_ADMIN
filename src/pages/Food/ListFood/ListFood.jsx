import React, { useEffect, useState } from 'react'
import './ListFood.css'
import axios from 'axios';
import { toast } from 'react-toastify';
import {FaRegEdit} from 'react-icons/fa';
import { MdDelete } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import Pagination from '../../../components/Pagination/Pagination';

const ListFood = ({url}) => {

  const [list,setList] = useState([]);
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchList = async (page = 1) => {
    const response = await axios.get(`${url}/api/food/list?page=${page}`);
    if (response.data.success) {
      setList(response.data.data);
      setTotalPages(response.data.totalPages);
      setCurrentPage(page); 
    } else {
      toast.error("Error");
    }
  };

  const removeFood = async (foodId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa chứ?")) {
    const response = await axios.delete(`${url}/api/food/remove`,{data:{id:foodId}});
    if (response.data.success) {
      toast.success("Delete successfull")
    }
    else{
      toast.error("Error")
    }
    await fetchList();
    }
  }



  useEffect(()=>{
    fetchList();
  },[])

  return (
    <div className='list add flex-col'>
      <p>Add food</p>
      <button onClick={()=>navigate('/food/add')} className='add-btn'>Add</button>
      <hr />
      <p>All Food List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Restaurant</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item,index)=>{
          return (
            <div key={index} className='list-table-format'>
              <img src={`${url}/images/`+item.image} alt=''></img>
              <p>{item.name}</p>
              <p>{item.restaurant_id ? item.restaurant_id.name : ""}</p>
              <p>{item.category}</p>
              <p>{item.price}</p>
              <div>
              <button onClick={()=>removeFood(item._id)} className='cursor action-remove-btn'><MdDelete/></button>
              <button onClick={()=>navigate(`/food/edit/${item._id}`)} className='cursor action-edit-btn'><FaRegEdit /></button>
              </div>

            </div>
          )
        })}

      <Pagination 
        currentPage={currentPage} 
        totalPages={totalPages} 
        onPageChange={fetchList} 
      />
      </div>
    </div>
  )
}

export default ListFood