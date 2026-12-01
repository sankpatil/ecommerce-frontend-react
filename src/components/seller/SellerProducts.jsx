import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
    fetchSellerProducts,
    updateSellerProduct,
    deleteSellerProduct
} from "../../redux/features/seller/sellerThunks";

function SellerProducts() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Seller Redux State
    const {
        sellerProducts,
        productsLoading,
        productsError,
        productPagination,
        updateProductLoading,
        deleteProductLoading
    } = useSelector((state) => state.seller);

    const {
        currentPage,
        totalPages,
        totalElements,
        pageSize
    } = productPagination;

    // Local Component State
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [formData, setFormData] = useState({
        productName: "",
        description: "",
        quantity: "",
        price: "",
        discount: ""
    });

    const [formError, setFormError] = useState("");

    // Fetch Seller Products
    useEffect(() => {
        dispatch(fetchSellerProducts({
            page: 0,
            size: 10
        }));
    }, [dispatch]);

    // Pagination
    const handlePageChange = (page) => {
        dispatch(fetchSellerProducts({
            page,
            size: pageSize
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
    const handleCloseModal = () => {
        setSelectedProduct(null);
        setFormError("");
    };

    // Handle Input Changes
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

        const quantity = Number(formData.quantity);
        const price = Number(formData.price);
        const discount = Number(formData.discount);

        if (
            !formData.productName.trim() ||
            !formData.description.trim()
        ) {
            setFormError("Product name and description are required.");
            return;
        }

        if (
            !Number.isInteger(quantity) ||
            quantity < 0
        ) {
            setFormError("Quantity must be a valid non-negative integer.");
            return;
        }

        if (!Number.isFinite(price) || price <= 0) {
            setFormError("Price must be greater than zero.");
            return;
        }

        if (
            !Number.isFinite(discount) ||
            discount < 0 ||
            discount > 100
        ) {
            setFormError("Discount must be between 0 and 100.");
            return;
        }

        const productData = {
            productName: formData.productName.trim(),
            description: formData.description.trim(),
            quantity,
            price,
            discount
        };

        try {
            await dispatch(
                updateSellerProduct({
                    productId: selectedProduct.productId,
                    productData
                })
            ).unwrap();

            handleCloseModal();
        } catch (error) {
            setFormError(
                typeof error === "string"
                    ? error
                    : "Failed to update product."
            );
        }
    };

    // Delete Product
    const handleDelete = async (productId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        try {
            await dispatch(deleteSellerProduct(productId)).unwrap();

            // If current page becomes empty, load previous page
            if (sellerProducts.length === 1 && currentPage > 0) {
                dispatch(fetchSellerProducts({
                    page: currentPage - 1,
                    size: pageSize
                }));
            }
        } catch (error) {
            alert(
                typeof error === "string"
                    ? error
                    : "Failed to delete product."
            );
        }
    };

    return (
        <div className="p-6">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        My Products
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage your products and inventory
                    </p>
                </div>

                <button
                    onClick={() => navigate("/seller/products/add")}
                    className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                >
                    + Add Product
                </button>

            </div>

            {/* Product Count */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-500">
                    Total Products
                </p>

                <p className="text-2xl font-semibold text-gray-900 mt-1">
                    {totalElements}
                </p>
            </div>

            {/* Loading */}
            {productsLoading && (
                <div className="text-center py-10 text-gray-500">
                    Loading your products...
                </div>
            )}

            {/* Error */}
            {!productsLoading && productsError && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
                    {productsError}
                </div>
            )}

            {/* Empty State */}
            {!productsLoading &&
                !productsError &&
                sellerProducts.length === 0 && (
                    <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
                        <h2 className="text-lg font-semibold text-gray-900">
                            No products found
                        </h2>

                        <p className="text-sm text-gray-500 mt-2">
                            You haven't added any products yet.
                        </p>

                        <button
                            onClick={() => navigate("/seller/products/add")}
                            className="mt-5 bg-black text-white px-5 py-2.5 rounded-lg text-sm hover:bg-gray-800"
                        >
                            Add Your First Product
                        </button>
                    </div>
                )}

            {/* Products Table */}
            {!productsLoading &&
                sellerProducts.length > 0 && (
                    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">

                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="px-5 py-4 font-medium text-gray-600">
                                            Product
                                        </th>

                                        <th className="px-5 py-4 font-medium text-gray-600">
                                            Price
                                        </th>

                                        <th className="px-5 py-4 font-medium text-gray-600">
                                            Special Price
                                        </th>

                                        <th className="px-5 py-4 font-medium text-gray-600">
                                            Quantity
                                        </th>

                                        <th className="px-5 py-4 font-medium text-gray-600">
                                            Discount
                                        </th>

                                        <th className="px-5 py-4 font-medium text-gray-600 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">

                                    {sellerProducts.map((product) => (
                                        <tr
                                            key={product.productId}
                                            className="hover:bg-gray-50"
                                        >

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">

                                                    <img
                                                        src={product.image}
                                                        alt={product.productName}
                                                        className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                                                    />

                                                    <div>
                                                        <p className="font-medium text-gray-900">
                                                            {product.productName}
                                                        </p>

                                                        <p className="text-xs text-gray-500 mt-1">
                                                            ID: {product.productId}
                                                        </p>
                                                    </div>

                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                ₹{product.price}
                                            </td>

                                            <td className="px-5 py-4 font-medium text-gray-900">
                                                ₹{product.specialPrice}
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                {product.quantity}
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                {product.discount}%
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">

                                                    <button
                                                        onClick={() => handleEdit(product)}
                                                        className="px-3 py-1.5 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(product.productId)}
                                                        disabled={deleteProductLoading}
                                                        className="px-3 py-1.5 border border-red-200 rounded-md text-red-600 hover:bg-red-50 disabled:opacity-50"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    ))}

                                </tbody>

                            </table>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex items-center justify-between border-t border-gray-200 px-5 py-4">

                                <p className="text-sm text-gray-500">
                                    Page {currentPage + 1} of {totalPages}
                                </p>

                                <div className="flex gap-2">

                                    <button
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 0}
                                        className="px-3 py-1.5 border border-gray-300 rounded-md text-sm disabled:opacity-40"
                                    >
                                        Previous
                                    </button>

                                    <button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage >= totalPages - 1}
                                        className="px-3 py-1.5 border border-gray-300 rounded-md text-sm disabled:opacity-40"
                                    >
                                        Next
                                    </button>

                                </div>
                            </div>
                        )}

                    </div>
                )}

            {/* Edit Product Modal */}
            {selectedProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

                    <div className="bg-white w-full max-w-lg rounded-xl shadow-xl max-h-[90vh] overflow-y-auto">

                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Edit Product
                            </h2>

                            <button
                                onClick={handleCloseModal}
                                className="text-gray-500 hover:text-black text-xl"
                            >
                                &times;
                            </button>
                        </div>

                        <form
                            onSubmit={handleUpdate}
                            className="p-6 space-y-4"
                        >

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Product Name
                                </label>

                                <input
                                    type="text"
                                    name="productName"
                                    value={formData.productName}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Quantity
                                    </label>

                                    <input
                                        type="number"
                                        name="quantity"
                                        value={formData.quantity}
                                        onChange={handleChange}
                                        min="0"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Price
                                    </label>

                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        min="0.01"
                                        step="0.01"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300"
                                    />
                                </div>

                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Discount (%)
                                </label>

                                <input
                                    type="number"
                                    name="discount"
                                    value={formData.discount}
                                    onChange={handleChange}
                                    min="0"
                                    max="100"
                                    step="0.01"
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300"
                                />
                            </div>

                            {formError && (
                                <p className="text-sm text-red-600">
                                    {formError}
                                </p>
                            )}

                            <div className="flex justify-end gap-3 pt-3">

                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={updateProductLoading}
                                    className="px-5 py-2 bg-black text-white rounded-lg text-sm hover:bg-gray-800 disabled:opacity-50"
                                >
                                    {updateProductLoading
                                        ? "Updating..."
                                        : "Update Product"}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}

export default SellerProducts;