
import { createSlice } from "@reduxjs/toolkit";

import {
  fetchUserAddresses,
  createAddress,
  updateAddress,
  deleteAddress
} from "./addressThunks";

const initialState = {
  addresses: [],
  selectedAddressId: null,
  editingAddressId: null,
  loading: false,
  saving: false,
  updating: false,
  deleting: false,
  error: null
};

const addressSlice = createSlice({
  name: "address",
  initialState,

  reducers: {
    selectedAddress: (state, action) => {
      state.selectedAddressId = action.payload;
    },
    setEditingAddress: (state, action) => {
     state.editingAddressId=action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH ADDRESSES
      .addCase(fetchUserAddresses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserAddresses.fulfilled, (state, action) => {
        state.loading = false;
        state.addresses = action.payload;
      })
      .addCase(fetchUserAddresses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // CREATE ADDRESS
      .addCase(createAddress.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(createAddress.fulfilled, (state, action) => {
        state.saving = false;
        state.addresses.push(action.payload);
      })
      .addCase(createAddress.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      })

      // UPDATE ADDRESS
      .addCase(updateAddress.pending, (state) => {
        state.updating = true;
        state.error = null;
      })
      .addCase(updateAddress.fulfilled, (state, action) => {
        state.updating = false;

        const updatedAddress = action.payload;

        const index = state.addresses.findIndex(
          (address) =>
            address.addressId === updatedAddress.addressId
        );

        if (index !== -1) {
          state.addresses[index] = updatedAddress;
        }
         state.editingAddressId = null;
      })
      .addCase(updateAddress.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload;
      })

      // DELETE ADDRESS
      .addCase(deleteAddress.pending, (state) => {
        state.deleting = true;
        state.error = null;
      })
      .addCase(deleteAddress.fulfilled, (state, action) => {
        state.deleting = false;

        state.addresses = state.addresses.filter(
          (address) => address.addressId !== action.payload
        );

        if (state.selectedAddressId === action.payload) {
          state.selectedAddressId = null;
        }
      })
      .addCase(deleteAddress.rejected, (state, action) => {
        state.deleting = false;
        state.error = action.payload;
      });
  }
});

export const { selectedAddress,setEditingAddress } = addressSlice.actions;

export default addressSlice.reducer;
