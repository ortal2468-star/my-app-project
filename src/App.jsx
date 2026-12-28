import './App.css'
import "./Menu.css"
import Menu from "./Menu"
import Products from "./Products"
import Customers from "./Customers"
import Purchases from "./Purchases"
import EditProduct from "./EditProduct"
import EditCustomer from "./EditCustomer"
import { NavLink, Routes, Route } from "react-router-dom"

function App() {

  return (
    <div>

      <h1>App Project Store</h1>

      <nav className="navbar">

        <NavLink to="/"
          className={({ isActive }) => isActive ? "active" : ""}>
          Menu
        </NavLink>

        <NavLink to="/Products"
          className={({ isActive }) => isActive ? "active" : ""}>
          Products
        </NavLink>

        <NavLink to="/Customers"
          className={({ isActive }) => isActive ? "active" : ""}>
          Customers
        </NavLink>

        <NavLink to="/Purchases"
          className={({ isActive }) => isActive ? "active" : ""}>
          Purchases
        </NavLink>

      </nav>

      <Routes>
        <Route path="/" element={<Menu />}></Route>
        <Route path="/Products" element={<Products />} />
        <Route path="/Customers" element={<Customers />} />
        <Route path="/Purchases" element={<Purchases />} />
        <Route path="/EditProduct/:productId" element={<EditProduct />} />
        <Route path="/EditCustomer/:customerId" element={<EditCustomer />} />
      </Routes>

    </div>
  )
}

export default App
