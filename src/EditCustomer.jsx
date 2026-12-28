import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { fetchCustomers, updateCustomer, deleteCustomer } from './customersSlice';
import { fetchProducts } from './productsSlice'
import { deletePurchasesByCustomer } from './purchasesSlice'
import { TextField, Button } from '@mui/material'

export default function EditCustomer() {
  const dispatch = useDispatch()
  const { customerId } = useParams();
  const customers = useSelector((state) => state.customers.customers)
  const products = useSelector((state) => state.products.products)
  const purchases = useSelector((state) => state.purchases.purchases)

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');

  const foundCustomer = customers.find(c => c.id === Number(customerId));

  const isCustomersLoaded = useSelector((state) => state.customers.isLoaded)
  const isProductsLoaded = useSelector((state) => state.products.isLoaded)

  useEffect(() => {
    if (!isCustomersLoaded) {
      dispatch(fetchCustomers())
    }
    if (!isProductsLoaded) {
      dispatch(fetchProducts())
    }
  }, [dispatch, isCustomersLoaded, isProductsLoaded])
  useEffect(() => {
    if (foundCustomer) {
      setFirstName(foundCustomer.firstName);
      setLastName(foundCustomer.lastName);
      setEmail(foundCustomer.email);
      setPhone(foundCustomer.phone);
      setCity(foundCustomer.address?.city ?? '');
    }
  }, [foundCustomer]);

  return (
    <div>
      <h2>Edit Customer</h2>
      <div>
        <TextField 
          label="First Name"
          sx={{ width:"50%", margin:"10px" }}
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)} /><br />
        <TextField
          label="Last Name"
          sx={{ width:"50%", margin:"10px" }}
          value={lastName}
          onChange={(e) => setLastName(e.target.value)} /><br />
        <TextField
          label="Email"
          sx={{ width:"50%", margin:"10px" }}
          value={email}
          onChange={(e) => setEmail(e.target.value)} /><br />
        <TextField
          label="Phone"
          sx={{ width:"50%", margin:"10px" }}
          value={phone}
          onChange={(e) => setPhone(e.target.value)} /><br />
        <TextField
          label="City"
          sx={{ width:"50%", margin:"10px" }}
          value={city}
          onChange={(e) => setCity(e.target.value)} /><br />
        <Button variant="contained" sx={{margin: "10px"}} disabled={!foundCustomer} onClick={() => {
          dispatch(updateCustomer({
            id: foundCustomer.id,
            firstName: firstName,
            lastName: lastName,
            email: email,
            phone: phone,
            city: city
          }))
        }}>Update</Button>
        <Button variant="contained" color="error" sx={{margin: "10px"}} disabled={!foundCustomer} onClick={() => {
          dispatch(deleteCustomer({
            id: foundCustomer.id
          }));
          dispatch(deletePurchasesByCustomer({
            customerId: foundCustomer.id
          }));
        }}>Delete</Button>
      </div>
      <div>
        products purchased by this customer:
        <div>
          {purchases.filter(purchase => purchase.customerId === foundCustomer?.id)
            .map(purchase => {
              return (
                <div key={purchase.id}>
                  Product Name:
                  <Link to={`/EditProduct/${purchase.productId}`}>
                    {products.find(p => p.id === purchase.
                      productId)?.title}
                  </Link><br />
                </div>
              )
            }
            )}
        </div>
      </div>
    </div>
  )
}
