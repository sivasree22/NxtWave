import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomerList />} />
        <Route path="/create" element={<CreateCustomer />} />
        <Route path="/customer/:id" element={<CustomerDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
