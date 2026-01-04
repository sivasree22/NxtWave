import { useState } from "react";
import axios from "axios";

function CreateCustomer() {
  const [form, setForm] = useState({});

  const submit = async () => {
    if (!form.phone || form.phone.length !== 10) {
      alert("Phone number must be 10 digits");
      return;
    }
    await axios.post("http://localhost:5000/customers", form);
    alert("Customer Created");
  };

  return (
    <div>
      <h2>Create Customer</h2>
      <input placeholder="First Name" onChange={e => setForm({...form, first_name:e.target.value})} />
      <input placeholder="Last Name" onChange={e => setForm({...form, last_name:e.target.value})} />
      <input placeholder="Phone" onChange={e => setForm({...form, phone:e.target.value})} />
      <input placeholder="City" onChange={e => setForm({...form, city:e.target.value})} />
      <input placeholder="State" onChange={e => setForm({...form, state:e.target.value})} />
      <input placeholder="Pincode" onChange={e => setForm({...form, pincode:e.target.value})} />
      <button onClick={submit}>Save</button>
    </div>
  );
}

export default CreateCustomer;
