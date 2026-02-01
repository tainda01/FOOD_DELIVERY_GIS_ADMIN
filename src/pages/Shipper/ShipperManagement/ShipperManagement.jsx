import { useEffect, useState } from "react";
import axios from "axios";
import './ShipperManagement.css'

const ShipperManagement = ({url}) => {
    const [shippers, setShippers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchShippers();
    }, []);

    const fetchShippers = async () => {
        try {
            const res = await axios.get(`${url}/api/shipper/list`);
            setShippers(res.data);
            
        } catch (err) {
            console.error("Error fetching shippers:", err);
        } finally {
            setLoading(false);
        }
    };

    const assignOrder = async (shipperId) => {
        try {
            const response = await axios.get(`${url}/api/shipper/assign-order/${shipperId}`,);
            
            if(response.data.success){
                alert("Order assigned successfully!");
            }
            else{
                alert("There are currently no matching orders!");
            }   
            fetchShippers();
        } catch (err) {
            console.error("Error assigning order:", err);
        }
    };

    return (
        <div className="dashboard-container">
            <h1 className="dashboard-title">Shipper Management</h1>
            {loading ? (
                <p>Loading...</p>
            ) : (
                <div className="shipper-grid">
                    {shippers.map((shipper) => (
                        <div className="shipper-card" key={shipper._id}>
                            <div className="shipper-content">
                                <h2 className="shipper-name">{shipper.user_id.name}</h2>
                                <p>Email: {shipper.user_id.email}</p>
                                <p>Phone: {shipper.user_id.phone}</p>
                                <p className={shipper.status==="busy"?"status-busy":""}>Status: {shipper.status}</p>
                                {shipper.status==="available"?
                                (
                                    <button className="assign-button" onClick={() => assignOrder(shipper._id)}>Assign Order</button>
                                )
                                :(
                                    <div></div>
                                )
                                }
                                
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ShipperManagement