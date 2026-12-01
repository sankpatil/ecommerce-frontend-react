
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { fetchCategories } from "../../redux/features/product/productThunks";

import {
    createSellerProduct,
    fetchSellerProducts
} from "../../redux/features/seller/sellerThunks";

function SellerProductForm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    // Product form state
    const [formData, setFormData] = useState({
        productName: "",
        description: "",
        quantity: "",
        price: "",
        discount: ""
    });

    const [categoryId, setCategoryId] = useState("");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");

    // Category Redux state
    const {
        categories,
        categoriesLoading,
        categoriesError
    } = useSelector((state) => state.product);

    // Seller Redux state
    const {
        createProductLoading,
        createProductError
    } = useSelector((state) => state.seller);

    const categoryList = Array.isArray(categories) ? categories : [];

    // Fetch categories
    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    // Image preview
    useEffect(() => {
        if (!image) {
            setImagePreview("");
            return;
        }

        const objectUrl = URL.createObjectURL(image);

        setImagePreview(objectUrl);

        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [image]);

    // Handle text input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));

        setSuccessMessage("");
    };

    // Handle category change
    const handleCategoryChange = (e) => {
        setCategoryId(e.target.value);

        setErrors((prev) => ({
            ...prev,
            categoryId: ""
        }));

        setSuccessMessage("");
    };

    // Handle image selection
    const handleImageChange = (e) => {
        const selectedImage = e.target.files?.[0];

        setSuccessMessage("");

        if (!selectedImage) {
            setImage(null);
            return;
        }

        if (!selectedImage.type.startsWith("image/")) {
            setImage(null);

            setErrors((prev) => ({
                ...prev,
                image: "Please select a valid image file"
            }));

            e.target.value = "";
            return;
        }

        setImage(selectedImage);

        setErrors((prev) => ({
            ...prev,
            image: ""
        }));
    };

    // Validate form
    const validateForm = () => {
        const newErrors = {};

        if (!categoryId) {
            newErrors.categoryId = "Please select a category";
        }

        if (!formData.productName.trim()) {
            newErrors.productName = "Product name is required";
        }

        if (!formData.description.trim()) {
            newErrors.description = "Description is required";
        }

        if (
            formData.quantity === "" ||
            !Number.isInteger(Number(formData.quantity)) ||
            Number(formData.quantity) < 0
        ) {
            newErrors.quantity = "Enter a valid quantity";
        }

        if (
            formData.price === "" ||
            !Number.isFinite(Number(formData.price)) ||
            Number(formData.price) <= 0
        ) {
            newErrors.price = "Price must be greater than 0";
        }

        if (
            formData.discount === "" ||
            !Number.isFinite(Number(formData.discount)) ||
            Number(formData.discount) < 0 ||
            Number(formData.discount) > 100
        ) {
            newErrors.discount = "Discount must be between 0 and 100";
        }

        if (!image) {
            newErrors.image = "Product image is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Reset form
    const resetForm = () => {
        setFormData({
            productName: "",
            description: "",
            quantity: "",
            price: "",
            discount: ""
        });

        setCategoryId("");
        setImage(null);
        setErrors({});

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Submit product
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSuccessMessage("");

        if (!validateForm()) {
            return;
        }

        const productData = {
            productName: formData.productName.trim(),
            description: formData.description.trim(),
            quantity: Number(formData.quantity),
            price: Number(formData.price),
            discount: Number(formData.discount)
        };

        try {
            await dispatch(
                createSellerProduct({
                    categoryId,
                    productData,
                    image
                })
            ).unwrap();

            setSuccessMessage("Product created successfully!");

            resetForm();

            // Refresh Seller Products
            dispatch(fetchSellerProducts({
                page: 0,
                size: 10
            }));

        } catch (error) {
            console.error("Product creation failed:", error);
        }
    };

    // Category loading
    if (categoriesLoading) {
        return (
            <div className="p-6 text-gray-600">
                Loading categories...
            </div>
        );
    }

    // Category error
    if (categoriesError) {
        return (
            <div className="p-6">
                <p className="text-red-600">
                    {categoriesError}
                </p>
            </div>
        );
    }

    return (
        <div className="p-6 space-y-6">

            {/* Page Header */}
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Add New Product
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Add a new product to your seller store.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/seller/products")}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-sm"
                >
                    Back to Products
                </button>
            </div>

            {/* Product Form */}
            <form
                onSubmit={handleSubmit}
                className="bg-white border border-gray-200 rounded-lg p-6 max-w-3xl space-y-6"
            >

                {/* Success Message */}
                {successMessage && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md text-sm">
                        {successMessage}
                    </div>
                )}

                {/* API Error */}
                {createProductError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
                        {createProductError}
                    </div>
                )}

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category <span className="text-red-500">*</span>
                    </label>

                    <select
                        value={categoryId}
                        onChange={handleCategoryChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gray-400"
                    >
                        <option value="">
                            Select a category
                        </option>

                        {categoryList.map((category) => (
                            <option
                                key={category.categoryId}
                                value={category.categoryId}
                            >
                                {category.categoryName}
                            </option>
                        ))}
                    </select>

                    {errors.categoryId && (
                        <p className="text-sm text-red-600 mt-1">
                            {errors.categoryId}
                        </p>
                    )}
                </div>

                {/* Product Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Product Name <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="text"
                        name="productName"
                        value={formData.productName}
                        onChange={handleChange}
                        placeholder="Enter product name"
                        className="w-full border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gray-400"
                    />

                    {errors.productName && (
                        <p className="text-sm text-red-600 mt-1">
                            {errors.productName}
                        </p>
                    )}
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description <span className="text-red-500">*</span>
                    </label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Enter product description"
                        rows="4"
                        className="w-full border border-gray-300 rounded-md px-3 py-2.5 resize-y focus:outline-none focus:ring-2 focus:ring-gray-400"
                    />

                    {errors.description && (
                        <p className="text-sm text-red-600 mt-1">
                            {errors.description}
                        </p>
                    )}
                </div>

                {/* Quantity */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quantity <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="number"
                        name="quantity"
                        min="0"
                        step="1"
                        value={formData.quantity}
                        onChange={handleChange}
                        placeholder="Enter product quantity"
                        className="w-full border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gray-400"
                    />

                    {errors.quantity && (
                        <p className="text-sm text-red-600 mt-1">
                            {errors.quantity}
                        </p>
                    )}
                </div>

                {/* Price */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Price (₹) <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="number"
                        name="price"
                        min="0.01"
                        step="0.01"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="Enter product price"
                        className="w-full border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gray-400"
                    />

                    {errors.price && (
                        <p className="text-sm text-red-600 mt-1">
                            {errors.price}
                        </p>
                    )}
                </div>

                {/* Discount */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Discount (%) <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="number"
                        name="discount"
                        min="0"
                        max="100"
                        step="0.01"
                        value={formData.discount}
                        onChange={handleChange}
                        placeholder="Enter discount percentage"
                        className="w-full border border-gray-300 rounded-md px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-gray-400"
                    />

                    {errors.discount && (
                        <p className="text-sm text-red-600 mt-1">
                            {errors.discount}
                        </p>
                    )}
                </div>

                {/* Image Upload */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Product Image <span className="text-red-500">*</span>
                    </label>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2.5"
                    />

                    {errors.image && (
                        <p className="text-sm text-red-600 mt-1">
                            {errors.image}
                        </p>
                    )}

                    {/* Image Preview */}
                    {imagePreview && (
                        <div className="mt-4">
                            <p className="text-sm font-medium text-gray-700 mb-2">
                                Image Preview
                            </p>

                            <div className="w-36 h-36 border border-gray-200 rounded-md p-2">
                                <img
                                    src={imagePreview}
                                    alt="Product Preview"
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            <p className="text-xs text-gray-500 mt-2">
                                {image?.name}
                            </p>
                        </div>
                    )}
                </div>

                {/* Submit Button */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">

                    <button
                        type="submit"
                        disabled={createProductLoading}
                        className="px-6 py-2.5 bg-black text-white rounded-md hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {createProductLoading
                            ? "Creating Product..."
                            : "Create Product"}
                    </button>

                    <button
                        type="button"
                        onClick={resetForm}
                        disabled={createProductLoading}
                        className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 disabled:opacity-50 transition-colors"
                    >
                        Reset
                    </button>

                </div>

            </form>
        </div>
    );
}

export default SellerProductForm;
