import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import {Routes,Route} from 'react-router-dom'
import AddFood from './pages/Food/AddFood/AddFood'
import ListFood from './pages/Food/ListFood/ListFood'
import Orders from './pages/Orders/Orders'
import { ToastContainer } from 'react-toastify';
import ShipperManagement from './pages/Shipper/ShipperManagement/ShipperManagement'
import Dashboard from './pages/Dashboard/Dashboard'
import EditFood from './pages/Food/EditFood/EditFood'
import AddRestaurant from './pages/Restaurant/AddRestaurant/AddRestaurant'
import ListRestaurant from './pages/Restaurant/ListRestaurant/ListRestaurant'
import ListUser from './pages/User/ListUser/ListUser'
import AddUser from './pages/User/AddUser/AddUser'
import ViewUser from './pages/User/ViewUser/ViewUser'
import AddServiceArea from './pages/ServiceArea/Add/AddServiceArea'
import ListServiceArea from './pages/ServiceArea/List/ListServiceArea'


const App = () => {

  const url = "http://localhost:4000";

  return (
    <div>
      <ToastContainer/>
      <Navbar/>
      <hr />
      <div className="app-content">
        <Sidebar/>
        <Routes>
          <Route path="/food/add" element={<AddFood url={url}/>}></Route>
          <Route path="/food/list" element={<ListFood url={url}/>}></Route>
          <Route path="/food/edit/:id" element={<EditFood url={url}/>}></Route>
          <Route path="/restaurant/add" element={<AddRestaurant url={url}/>}></Route>
          <Route path="/restaurant/list" element={<ListRestaurant url={url}/>}></Route>
          <Route path="/restaurant/edit/:id" element={<AddRestaurant url={url}/>}></Route>
          <Route path="/user/list" element={<ListUser url={url}/>}></Route>
          <Route path="/user/add" element={<AddUser url={url}/>}></Route>
          <Route path="/user/edit/:id" element={<AddUser url={url}/>}></Route>
          <Route path="/user/view/:id" element={<ViewUser url={url}/>}></Route>
          <Route path="/order/list" element={<Orders url={url}/>}></Route>servicearea
          <Route path="/shipper" element={<ShipperManagement url={url} />}></Route>
          <Route path="/servicearea/add" element={<AddServiceArea url={url} />}></Route>
          <Route path="/servicearea/list" element={<ListServiceArea url={url} />}></Route>
          <Route path="/" element={<Dashboard url={url} />} ></Route>   
        </Routes>
      </div>
    </div>
  )
}

export default App