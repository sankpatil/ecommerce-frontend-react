
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
    fetchAllAdminProducts,
    updateAdminProduct,
    deleteAdminProduct
} from "../../redux/features/admin/adminThunks";

function AdminProducts() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        adminProducts,
        productsLoading,
        productsError,
        productPagination,
        updateProductLoading,
        updateProductError,
        deleteProductLoading,
        deleteProductError
    } = useSelector((state) => state.admin);

    const [selectedProduct, setSelectedProduct] = useState(null);

    const [formData, setFormData] = useState({
        productName: "",
        description: "",
        quantity: "",
        price: "",
        discount: ""
    });

    const [formError, setFormError] = useState("");

    useEffect(() => {
        dispatch(fetchAllAdminProducts({
            page: 0,
            size: 10
        }));
    }, [dispatch]);

    // Pagination
    const handlePageChange = (newPage) => {
        dispatch(fetchAllAdminProducts({
            page: newPage,
            size: productPagination.pageSize
        }));
    };

    // Open Edit Modal
    const handleEdit = (product) => {
        setSelectedProduct(product);

        setFormData({
            productName: product.productName || "",
            description: product.description || "",
            quantity: product.quantity ?? "",
            price: product.price ?? "",
            discount: product.discount ?? ""
        });

        setFormError("");
    };

    // Close Edit Modal
    const closeEditModal = () => {
        setSelectedProduct(null);
        setFormError("");
    };

    // Handle Input
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Update Product
    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!formData.productName.trim()) {
            setFormError("Product name is required");
            return;
        }

        if (!formData.description.trim()) {
            setFormError("Description is required");
            return;
        }

        if (
            formData.quantity === "" ||
            !Number.isInteger(Number(formData.quantity)) ||
            Number(formData.quantity) < 0
        ) {
            setFormError("Enter a valid quantity");
            return;
        }

        if (
            formData.price === "" ||
            !Number.isFinite(Number(formData.price)) ||
            Number(formData.price) <= 0
        ) {
            setFormError("Price must be greater than 0");
            return;
        }

        if (
            formData.discount === "" ||
            !Number.isFinite(Number(formData.discount)) ||
            Number(formData.discount) < 0 ||
            Number(formData.discount) > 100
        ) {
            setFormError("Discount must be between 0 and 100");
            return;
        }

        const price = Number(formData.price);
        const discount = Number(formData.discount);

        const productData = {
            productName: formData.productName.trim(),
            description: formData.description.trim(),
            quantity: Number(formData.quantity),
            price,
            discount,
            specialPrice: Number(
                (price - (price * discount) / 100).toFixed(2)
            )
        };

        try {
            await dispatch(
                updateAdminProduct({
                    productId: selectedProduct.productId,
                    productData
                })
            ).unwrap();

            closeEditModal();

        } catch (error) {
            setFormError(
                typeof error === "string"
                    ? error
                    : "Failed to update product"
            );
        }
    };

    // Delete Product
    const handleDelete = async (productId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await dispatch(deleteAdminProduct(productId)).unwrap();

            // Refresh current page if it became empty
            const remainingProducts = adminProducts.length - 1;

            if (
                remainingProducts === 0 &&
                productPagination.currentPage > 0
            ) {
                dispatch(fetchAllAdminProducts({
                    page: productPagination.currentPage - 1,
                    size: productPagination.pageSize
                }));
            }

        } catch (error) {
            console.error("Delete product failed:", error);
        }
    };

    if (productsLoading) {
        return (
            <div className="p-6 text-gray-600">
                Loading products...
            </div>
        );
    }

    if (productsError) {
        return (
            <div className="p-6 text-red-600">
                {productsError}
            </div>
        );
    }

    return (
        <div className="p-6 space-y-6">

            {/* Page Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">

                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Products Management
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage all products across the platform.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/admin/products/add")}
                    className="px-5 py-2.5 bg-black text-white text-sm rounded-md hover:bg-gray-800"
                >
                    + Add Product
                </button>

            </div>

            {/* Delete Error */}
            {deleteProductError && (
                <p className="text-sm text-red-600">
                    {deleteProductError}
                </p>
            )}

            {/* Products Table */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">

                <div className="p-4 border-b border-gray-200">
                    <p className="text-sm text-gray-600">
                        Total Products:{" "}
                        <span className="font-semibold text-gray-900">
                            {productPagination.totalElements}
                        </span>
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">

                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="px-4 py-3">Product</th>
                                <th className="px-4 py-3">Price</th>
                                <th className="px-4 py-3">Special Price</th>
                                <th className="px-4 py-3">Quantity</th>
                                <th className="px-4 py-3">Discount</th>
                                <th className="px-4 py-3 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200">

                            {adminProducts.map((product) => (
                                <tr key={product.productId}>

                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">

                                            <img
                                                src={product.image}
                                                alt={product.productName}
                                                className="w-12 h-12 object-contain rounded border"
                                            />

                                            <div>
                                                <p className="font-medium text-gray-900">
                                                    {product.productName}
                                                </p>

                                                <p className="text-xs text-gray-500">
                                                    ID: {product.productId}
                                                </p>
                                            </div>

                                        </div>
                                    </td>

                                    <td className="px-4 py-3">
                                        ₹{product.price}
                                    </td>

                                    <td className="px-4 py-3 font-medium">
                                        ₹{product.specialPrice}
                                    </td>

                                    <td className="px-4 py-3">
                                        {product.quantity}
                                    </td>

                                    <td className="px-4 py-3">
                                        {product.discount}%
                                    </td>

                                    <td className="px-4 py-3">
                                        <div className="flex justify-center gap-2">

                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded hover:bg-gray-100"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(product.productId)}
                                                disabled={deleteProductLoading}
                                               className="px-3 py-1.5 text-xs font-medium bg-red-950 text-red-100 rounded-md hover:bg-red-900 transition-colors"
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}

                            {adminProducts.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="text-center py-8 text-gray-500"
                                    >
                                        No products found.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between p-4 border-t border-gray-200">

                    <p className="text-sm text-gray-600">
                        Page {productPagination.currentPage + 1} of{" "}
                        {productPagination.totalPages}
                    </p>

                    <div className="flex gap-2">

                        <button
                            onClick={() =>
                                handlePageChange(
                                    productPagination.currentPage - 1
                                )
                            }
                            disabled={productPagination.currentPage === 0}
                            className="px-4 py-2 text-sm border rounded-md disabled:opacity-40 hover:bg-gray-50"
                        >
                            Previous
                        </button>

                        <button
                            onClick={() =>
                                handlePageChange(
                                    productPagination.currentPage + 1
                                )
                            }
                            disabled={
                                productPagination.currentPage >=
                                productPagination.totalPages - 1
                            }
                            className="px-4 py-2 text-sm border rounded-md disabled:opacity-40 hover:bg-gray-50"
                        >
                            Next
                        </button>

                    </div>
                </div>

            </div>

            {/* Edit Product Modal */}
            {selectedProduct && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

                    <div className="bg-white rounded-lg shadow-xl w-full max-w-xl max-h-[90vh] overflow-y-auto">

                        <div className="flex items-center justify-between p-5 border-b">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">
                                    Edit Product
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    Product ID: {selectedProduct.productId}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeEditModal}
                                disabled={updateProductLoading}
                                className="text-gray-500 hover:text-black text-2xl"
                            >
                                ×
                            </button>
                        </div>

                        <form
                            onSubmit={handleUpdate}
                            className="p-5 space-y-4"
                        >

                            {formError && (
                                <p className="text-sm text-red-600">
                                    {formError}
                                </p>
                            )}

                            {updateProductError && (
                                <p className="text-sm text-red-600">
                                    {updateProductError}
                                </p>
                            )}

                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Product Name
                                </label>

                                <input
                                    type="text"
                                    name="productName"
                                    value={formData.productName}
                                    onChange={handleChange}
                                    className="w-full border rounded-md px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    rows="3"
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="w-full border rounded-md px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Quantity
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    name="quantity"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    className="w-full border rounded-md px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Price (₹)
                                </label>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    className="w-full border rounded-md px-3 py-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Discount (%)
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    step="0.01"
                                    name="discount"
                                    value={formData.discount}
                                    onChange={handleChange}
                                    className="w-full border rounded-md px-3 py-2"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t">

                                <button
                                    type="button"
                                    onClick={closeEditModal}
                                    disabled={updateProductLoading}
                                    className="px-4 py-2 border rounded-md hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={updateProductLoading}
                                    className="px-5 py-2 bg-black text-white rounded-md hover:bg-gray-800 disabled:opacity-50"
                                >
                                    {updateProductLoading
                                        ? "Saving..."
                                        : "Save Changes"}
                                </button>

                            </div>

                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}

export default AdminProducts;
