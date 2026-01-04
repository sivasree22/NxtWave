import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function CustomerDetails() {
  const { id } = useParams();
  const [customer, setCustomer] = useState({});
  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/customers/${id}`).then(r => setCustomer(r.data));
    axios.get(`http://localhost:5000/addresses/${id}`).then(r => setAddresses(r.data));
  }, [id]);

  return (
    <div>
      <h2>{customer.first_name} {customer.last_name}</h2>

      <h3>Addresses</h3>
      <p>
        {addresses.length === 1 && "Only One Address"}
        {addresses.length > 1 && "Multiple Addresses"}
      </p>

      {addresses.map(a => (
        <div key={a.id}>{a.address_line}</div>
      ))}
    </div>
  );
}

export default CustomerDetails;
