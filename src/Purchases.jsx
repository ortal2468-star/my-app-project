import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Autocomplete, TextField } from '@mui/material'
import { fetchProducts } from './productsSlice'
import { fetchCustomers } from './customersSlice'

export default function Purchases() {
    const dispatch = useDispatch()

    const customers = useSelector((state) => state.customers.customers);
    const products = useSelector((state) => state.products.products);
    const isCustomersLoaded = useSelector((state) => state.customers.isLoaded);
    const isProductsLoaded = useSelector((state) => state.products.isLoaded);

    const [date, setDate] = useState("");
    const [productId, setProductId] = useState("");
    const [customerId, setCustomerId] = useState("");

    const search = () =>{

    }
    
    useEffect(() => {
        if (!isCustomersLoaded) {
            dispatch(fetchCustomers());
        }
        if (!isProductsLoaded) {
            dispatch(fetchProducts());
        }
    }, [dispatch, isCustomersLoaded, isProductsLoaded])

    return (
        <div>
            <h2>Purchases:</h2>
            <h5>Select Product:</h5>
            <Autocomplete
                options={products}
                getOptionLabel={(product) => product.title}
                onChange={(event, value) => {
                    setProductId(value?.id ?? null)
                }}
                renderInput={(params) => (
                    <TextField {...params} label="Select Product" />
                )}
            />
            <h5>Select Customer:</h5>
            <Autocomplete
                options={customers}
                getOptionLabel={(customer) => customer.firstName + " " + customer.lastName}
                onChange={(event, value) => {
                    setCustomerId(value?.id ?? null)
                }}
                renderInput={(params) => (
                    <TextField {...params} label="Select customer" />
                )}
            />
            <br />
            <TextField
                type="datetime-local"
                value={date}
                onChange={(e) => setDate(e.target.value)}>
            </TextField>
            <br />
            <br />
            <button onClick={search}>search</button>
            <br />
            <br />

        </div>
    )
}
