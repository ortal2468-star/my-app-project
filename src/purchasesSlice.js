import { createSlice } from "@reduxjs/toolkit";

const purchasesSlice = createSlice({
    name: "purchases",
    initialState: {
        purchases: [],
        counter: 1,
    },
    reducers: {
        addPurchase: (state, action) => {
            state.purchases.push(action.payload);
            state.counter++;
        },
        deletePurchases: (state, action) => {
            state.purchases = state.purchases.filter(
                p => p.productId !== action.payload.productId);
        },
        deletePurchasesByCustomer: (state, action) => {
            state.purchases = state.purchases.filter(
                p => p.customerId !== action.payload.customerId);
        }

    },
})

export const { addPurchase, deletePurchases, deletePurchasesByCustomer } = purchasesSlice.actions;
export default purchasesSlice.reducer;