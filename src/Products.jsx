import React, { useEffect, useState } from 'react'
import { fetchProducts } from './productsSlice'
import { addPurchase } from './purchasesSlice'
import { fetchCustomers } from './customersSlice'
import { useDispatch, useSelector } from 'react-redux'
import { Autocomplete, Grid, Typography, TextField, Card, Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { updateStock } from './productsSlice'

export default function Products() {
    const dispatch = useDispatch();

    const products = useSelector((state) => state.products.products);
    const purchases = useSelector((state) => state.purchases.purchases);
    const purchasesTotal = purchases.reduce((total, purchase) => {
        const product = products.find(
            p => p.id === purchase.productId
        );

        return total + (product?.price ?? 0);
    }, 0); const customers = useSelector((state) => state.customers.customers);
    const counter = useSelector((state) => state.purchases.counter);

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [openRow, setOpenRow] = useState(null);

    const isCustomersLoaded = useSelector((state) => state.customers.isLoaded);
    const isProductsLoaded = useSelector((state) => state.products.isLoaded);

    useEffect(() => {
        if (!isCustomersLoaded) {
            dispatch(fetchCustomers());
        }
        if (!isProductsLoaded) {
            dispatch(fetchProducts());
        }
    }, [dispatch, isCustomersLoaded, isProductsLoaded])

    return (
        <Typography
            variant="h6"
            component="div"
            sx={{ marginBottom: "25px" }}
        >
            <h2>Products</h2>
            Total Purchases: {purchasesTotal.toFixed(2)}$
            <div>
                <Grid container
                    spacing={2}
                    justifyContent="center"
                    sx={{ width: "90%", margin: "30px auto 0" }}>
                    {
                        products.map((product) => (
                            <Grid key={product.id} item xs={12} sm={6} md={4}>
                                <Card sx={{
                                    padding: 2,
                                    borderRadius: 3,
                                    boxShadow: 3,
                                    height: '100%',
                                    boxSizing: 'border-box',
                                    textAlign: 'center'
                                }}>
                                    Name: <Link to={`/EditProduct/${product.id}`}>{product.title}</Link><br />
                                    <Typography variant='h6'>Price: {product.price}$</Typography>
                                    <Typography variant='h6'>Quantity: {product.stock}</Typography>
                                    <div>Customers who purchased:
                                        {purchases.filter((purchase) => purchase.productId === product.id)
                                            .map((purchase, index) => (

                                                <div key={purchase.id}>
                                                    Customers Name:
                                                    <Link to={`/EditCustomer/${purchase.customerId}`}>
                                                        {customers.find(c => c.id === purchase.
                                                            customerId)?.firstName}{" "}
                                                        {customers.find(c => c.id === purchase.
                                                            customerId)?.lastName}
                                                    </Link><br />
                                                    Date of purchase: {purchase.date} <br />
                                                    <Button variant="contained" sx={{ margin: "10px" }} onClick={() => {
                                                        const rowId = purchase.id;
                                                        setSelectedProduct(null);
                                                        setOpenRow(prev => prev === rowId ? null : rowId);
                                                    }}>Add</Button>
                                                    {openRow === purchase.id && (
                                                        <div>
                                                            <h5>Select Product:</h5>
                                                            <Autocomplete
                                                                options={products}
                                                                getOptionLabel={(option) => option.title}
                                                                value={selectedProduct}
                                                                onChange={(event, newValue) => {
                                                                    setSelectedProduct(newValue);
                                                                }}
                                                                renderInput={(params) => (
                                                                    <TextField
                                                                        {...params}
                                                                        label="Select Product"
                                                                    />
                                                                )}
                                                            />
                                                            <Button variant="contained" sx={{ margin: "10px" }}
                                                                disabled={!selectedProduct || selectedProduct.stock <= 0}
                                                                onClick={() => {
                                                                    dispatch(addPurchase({
                                                                        id: counter,
                                                                        customerId: purchase.customerId,
                                                                        productId: selectedProduct.id,
                                                                        date: new Date().toLocaleString(),
                                                                    }))
                                                                    dispatch(updateStock(selectedProduct.id));
                                                                    setOpenRow(null);
                                                                    setSelectedProduct(null);
                                                                }}>
                                                                save
                                                            </Button>
                                                        </div>
                                                    )}

                                                </div>

                                            ))}
                                    </div>
                                </Card>
                            </Grid>
                        ))}
                </Grid>


            </div>

        </Typography>
    )
}
