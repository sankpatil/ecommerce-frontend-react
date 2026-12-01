
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    fetchAdminCategories,
    createCategory,
    updateCategory,
    deleteCategory
} from "../../redux/features/category/categoryThunks";

function AdminCategories() {
    const dispatch = useDispatch();

    const {
        categories,
        loading,
        error,
        totalPages,
        totalElements,
        currentPage
    } = useSelector((state) => state.category);

    const [categoryName, setCategoryName] = useState("");
    const [editingCategoryId, setEditingCategoryId] = useState(null);
    const [formError, setFormError] = useState("");
    const [formSuccess, setFormSuccess] = useState("");

    useEffect(() => {
        dispatch(fetchAdminCategories({ page: 0, size: 10 }));
    }, [dispatch]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const trimmedName = categoryName.trim();

        if (!trimmedName) {
            setFormError("Category name is required");
            return;
        }

        setFormError("");
        setFormSuccess("");

        try {
            if (editingCategoryId) {
                await dispatch(
                    updateCategory({
                        categoryId: editingCategoryId,
                        categoryData: { categoryName: trimmedName }
                    })
                ).unwrap();

                setFormSuccess("Category updated successfully");
            } else {
                await dispatch(
                    createCategory({ categoryName: trimmedName })
                ).unwrap();

                setFormSuccess("Category created successfully");

                // Refresh current page to get accurate pagination data
                dispatch(
                    fetchAdminCategories({
                        page: currentPage,
                        size: 10
                    })
                );
            }

            setCategoryName("");
            setEditingCategoryId(null);

        } catch (err) {
            setFormError(err || "Something went wrong");
        }
    };

    const handleEdit = (category) => {
        setEditingCategoryId(category.categoryId);
        setCategoryName(category.categoryName);
        setFormError("");
        setFormSuccess("");
    };

    const handleCancelEdit = () => {
        setEditingCategoryId(null);
        setCategoryName("");
        setFormError("");
        setFormSuccess("");
    };

    const handleDelete = async (categoryId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (!confirmed) return;

        try {
            await dispatch(deleteCategory(categoryId)).unwrap();

            setFormSuccess("Category deleted successfully");

            if (categories.length === 1 && currentPage > 0) {
                dispatch(
                    fetchAdminCategories({
                        page: currentPage - 1,
                        size: 10
                    })
                );
            } else {
                dispatch(
                    fetchAdminCategories({
                        page: currentPage,
                        size: 10
                    })
                );
            }

        } catch (err) {
            setFormError(err || "Failed to delete category");
        }
    };

    const handlePageChange = (page) => {
        dispatch(fetchAdminCategories({ page, size: 10 }));
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Category Management
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Manage your product categories
                    </p>
                </div>

                <div className="text-sm text-gray-600">
                    Total Categories: {totalElements}
                </div>
            </div>

            {/* Category Form */}
            <div className="bg-white border border-gray-200 rounded-lg p-5 mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    {editingCategoryId ? "Edit Category" : "Add New Category"}
                </h2>

                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="text"
                            value={categoryName}
                            onChange={(e) => setCategoryName(e.target.value)}
                            placeholder="Enter category name"
                            className="flex-1 border border-gray-300 rounded-md px-4 py-2.5 outline-none focus:ring-2 focus:ring-gray-800"
                        />

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-gray-900 text-white px-6 py-2.5 rounded-md hover:bg-black disabled:opacity-50"
                        >
                            {loading
                                ? "Please wait..."
                                : editingCategoryId
                                    ? "Update Category"
                                    : "Add Category"}
                        </button>

                        {editingCategoryId && (
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                className="border border-gray-300 px-5 py-2.5 rounded-md hover:bg-gray-100"
                            >
                                Cancel
                            </button>
                        )}
                    </div>

                    {formError && (
                        <p className="text-sm text-red-600 mt-3">
                            {formError}
                        </p>
                    )}

                    {formSuccess && (
                        <p className="text-sm text-green-700 mt-3">
                            {formSuccess}
                        </p>
                    )}
                </form>
            </div>

            {/* Categories Table */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">

                <div className="px-5 py-4 border-b border-gray-200">
                    <h2 className="font-semibold text-gray-900">
                        All Categories
                    </h2>
                </div>

                {loading && categories.length === 0 ? (
                    <p className="p-6 text-center text-gray-500">
                        Loading categories...
                    </p>
                ) : error ? (
                    <p className="p-6 text-center text-red-600">
                        {error}
                    </p>
                ) : categories.length === 0 ? (
                    <p className="p-6 text-center text-gray-500">
                        No categories found
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-100 text-gray-600">
                                <tr>
                                    <th className="px-5 py-3">ID</th>
                                    <th className="px-5 py-3">Category Name</th>
                                    <th className="px-5 py-3 text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {categories.map((category) => (
                                    <tr
                                        key={category.categoryId}
                                        className="border-t border-gray-200 hover:bg-gray-50"
                                    >
                                        <td className="px-5 py-4 text-gray-500">
                                            {category.categoryId}
                                        </td>

                                        <td className="px-5 py-4 font-medium text-gray-900">
                                            {category.categoryName}
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(category)}
                                                    className="px-3 py-1.5 text-xs font-medium bg-gray-900 text-white rounded-md hover:bg-black"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(category.categoryId)}
                                                    disabled={loading}
                                                    className="px-3 py-1.5 text-xs font-medium bg-red-950 text-red-100 rounded-md hover:bg-red-900 disabled:opacity-50"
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
                )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-3 mt-6">
                    <button
                        disabled={currentPage === 0 || loading}
                        onClick={() => handlePageChange(currentPage - 1)}
                        className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-40"
                    >
                        Previous
                    </button>

                    <span className="text-sm text-gray-600">
                        Page {currentPage + 1} of {totalPages}
                    </span>

                    <button
                        disabled={currentPage >= totalPages - 1 || loading}
                        onClick={() => handlePageChange(currentPage + 1)}
                        className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            )}

        </div>
    );
}

export default AdminCategories;
