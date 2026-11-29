import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCustomers } from './customersSlice'
import { fetchProducts } from './productsSlice'
import { Link } from 'react-router-dom'
import { Autocomplete, TextField } from '@mui/material'
import { addPurchase, calculateTotal } from './purchasesSlice'

export default function Customers() {
    const dispatch = useDispatch()

    const customers = useSelector((state) => state.customers.customers)
    const products = useSelector((state) => state.products.products)
    const purchases = useSelector((state) => state.purchases.purchases)
    const counter = useSelector((state) => state.purchases.counter)

    const isCustomersLoaded = useSelector((state) => state.customers.isLoaded)
    const isProductsLoaded = useSelector((state) => state.products.isLoaded)

    const [showForm, setShowForm] = useState(false);
    const [customerId, setCustomerId] = useState(null);
    const [productId, setProductId] = useState(null);

    const handleBuy = () => {
        dispatch(addPurchase({
            id: counter,
            customerId: customerId,
            productId: productId,
            date: new Date().toLocaleString()
        }));
        const product = products.find((p) => p.id === productId)
        dispatch(calculateTotal(product.price));
        setShowForm(false);
        setCustomerId(null);
        setProductId(null);
    }

    useEffect(() => {
        if (!isCustomersLoaded) {
            dispatch(fetchCustomers())
        }
        if (!isProductsLoaded) {
            dispatch(fetchProducts())
        }
    }, [dispatch, isCustomersLoaded, isProductsLoaded])
    useEffect(()=>{
        console.log(purchases);
    }, [purchases])

    return (
        <div>
            <h2>Customers:</h2>
            <table border='2' >
                <thead>
                    <tr>
                        <th>Customer Name:</th>
                        <th>Purchased Products:</th>
                        <th>New Purchase</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((customer) => {
                        return (
                            <tr key={customer.id}>
                                <td>{customer.firstName} {customer.lastName}</td>
                                <td>{purchases.filter((purchase) => purchase.customerId === customer.id)
                                    .map((purchase) => {
                                        return (
                                            <div key={purchase.id}>
                                                Product Name:
                                                <Link to={`/EditProduct/${purchase.productId}`}>
                                                    {products.find(p => p.id === purchase.productId)?.title}
                                                </Link><br />
                                                Date of purchase: {purchase.date} <br />
                                            </div>
                                        )
                                    })}
                                </td>
                                <td>
                                    <button onClick={() => {
                                        setShowForm(true);
                                        setCustomerId(customer.id);
                                    }}>Buy Product</button>
                                </td>
                            </tr>
                        )
                    })
                    }

                </tbody>
            </table>
            {showForm && (
                <div>
                    <h3>Buy New Product:</h3>
                    <h4>Select Product:</h4>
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
                    <button disabled={!productId} onClick={handleBuy}>Buy</button>
                </div>
            )}
        </div>
    )
}
