import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function CustomerList() {
  const [customers, setCustomers] = useState([]);

  const load = async () => {
    const res = await axios.get("http://localhost:5000/customers");
    setCustomers(res.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>Customers</h2>
      <Link to="/create">Add Customer</Link>

      {customers.map(c => (
        <div key={c.id}>
          <Link to={`/customer/${c.id}`}>
            {c.first_name} {c.last_name}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default CustomerList;
