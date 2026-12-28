import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Autocomplete, TextField } from '@mui/material'
import { fetchProducts } from './productsSlice'
import { fetchCustomers } from './customersSlice'
import { Button } from '@mui/material'

export default function Purchases() {
    const dispatch = useDispatch()

    const customers = useSelector((state) => state.customers.customers);
    const products = useSelector((state) => state.products.products);
    const isCustomersLoaded = useSelector((state) => state.customers.isLoaded);
    const isProductsLoaded = useSelector((state) => state.products.isLoaded);
    const purchases = useSelector((state) => state.purchases.purchases)

    const [date, setDate] = useState("");
    const [productId, setProductId] = useState(null);
    const [customerId, setCustomerId] = useState(null);
    const [searchPurchasesS, setSearchPurchasesS] = useState([]);
    const [showTable, setShowTable] = useState(false);

    const search = () => {
        const searchPurchases = purchases.filter(
            (purchase) => (purchase.customerId === customerId || customerId === null) &&
                (purchase.productId === productId || productId === null))
        setSearchPurchasesS(searchPurchases);
        setShowTable(true);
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
            <Autocomplete sx={{
                width: "60%",
                margin: "20px auto"
            }}
                options={products}
                getOptionLabel={(product) => product.title}
                onChange={(event, value) => {
                    setProductId(value?.id ?? null)
                    setShowTable(false)
                }}
                renderInput={(params) => (
                    <TextField {...params} label="Select Product" />
                )}
            />
            <Autocomplete sx={{
                width: "60%",
                margin: "20px auto"
            }}
                options={customers}
                getOptionLabel={(customer) => customer.firstName + " " + customer.lastName}
                onChange={(event, value) => {
                    setCustomerId(value?.id ?? null)
                    setShowTable(false)
                }}
                renderInput={(params) => (
                    <TextField {...params} label="Select customer" />
                )}
            />
            <br />
            <TextField
                type="datetime-local"
                value={date}
                onChange={(e) => {
                    setDate(e.target.value)
                    setShowTable(false);
                }}>
            </TextField>
            <br />
            <br />
            <Button variant="contained" sx={{margin: "10px"}} onClick={() => search()}>
                search
            </Button>
            <br />
            <br />

            {showTable && (
                <table border="1" cellPadding="10"
                    style={{
                        borderCollapse: 'collapse',
                        width: '80%',
                        margin: "20px auto"
                    }}>
                    <thead style={{ backgroundColor: '#f2f2f2' }}>
                        <tr>
                            <th>Customer</th>
                            <th>Product</th>
                            <th>Purchase Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {searchPurchasesS.length === 0 && (
                            <tr>
                                <td colSpan="3" 
                                style={{ textAlign: "center" }}>No purchases found.</td>
                            </tr>
                        )}
                        {searchPurchasesS.map((purchase) => {
                            const customer = customers.find((c) => c.id === purchase.customerId);
                            const product = products.find((p) => p.id === purchase.productId);
                            return (
                                <tr key={purchase.id}>
                                    <td>{customer ? customer.firstName + " " + customer.lastName : "Unknown"}</td>
                                    <td>{product ? product.title : "Unknown"}</td>
                                    <td>{purchase.date}</td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            )}
        </div>
    )
}
