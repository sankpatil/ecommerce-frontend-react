
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    fetchAllSellers,
    createSeller
} from "../../redux/features/admin/adminThunks";

function AdminSellers() {
    const dispatch = useDispatch();

    const {
        sellers,
        sellersLoading,
        sellersError,
        creatingSeller,
        createSellerError
    } = useSelector((state) => state.admin);

    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    useEffect(() => {
        dispatch(fetchAllSellers());
    }, [dispatch]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = await dispatch(createSeller(formData));

        if (createSeller.fulfilled.match(result)) {
            setFormData({
                username: "",
                email: "",
                password: ""
            });

            setShowForm(false);
        }
    };

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Sellers Management
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Manage all sellers across your platform.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                >
                    {showForm ? "Close Form" : "+ Add Seller"}
                </button>

            </div>

            {/* Create Seller Form */}
            {showForm && (
                <div className="bg-white border border-gray-200 rounded-xl p-6">

                    <h2 className="text-lg font-semibold text-gray-900 mb-5">
                        Create New Seller
                    </h2>

                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 md:grid-cols-2 gap-5"
                    >

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Username
                            </label>

                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                minLength={3}
                                maxLength={20}
                                required
                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-gray-400"
                                placeholder="Enter username"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-gray-400"
                                placeholder="Enter email address"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength={6}
                                maxLength={120}
                                required
                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-gray-400"
                                placeholder="Enter password"
                            />
                        </div>

                        {createSellerError && (
                            <p className="md:col-span-2 text-sm text-red-600">
                                {createSellerError}
                            </p>
                        )}

                        <div className="md:col-span-2 flex justify-end gap-3">

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={creatingSeller}
                                className="bg-black text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 disabled:opacity-50"
                            >
                                {creatingSeller ? "Creating..." : "Create Seller"}
                            </button>

                        </div>

                    </form>
                </div>
            )}

            {/* Sellers Count */}
            <div className="bg-white border border-gray-200 rounded-xl p-5">
                <p className="text-sm text-gray-500">
                    Total Sellers
                </p>

                <p className="text-3xl font-bold text-gray-900 mt-2">
                    {sellers.length}
                </p>
            </div>

            {/* Sellers Table */}
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

                <div className="p-5 border-b border-gray-200">
                    <h2 className="font-semibold text-gray-900">
                        All Sellers
                    </h2>
                </div>

                {sellersLoading ? (
                    <div className="p-8 text-center text-gray-500">
                        Loading sellers...
                    </div>
                ) : sellersError ? (
                    <div className="p-8 text-center text-red-600">
                        {sellersError}
                    </div>
                ) : sellers.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        No sellers found.
                    </div>
                ) : (
                    <div className="overflow-x-auto">

                        <table className="w-full text-sm text-left">

                            <thead className="bg-gray-50 text-gray-600">
                                <tr>
                                    <th className="px-6 py-4 font-medium">
                                        Seller ID
                                    </th>

                                    <th className="px-6 py-4 font-medium">
                                        Username
                                    </th>

                                    <th className="px-6 py-4 font-medium">
                                        Email
                                    </th>

                                    <th className="px-6 py-4 font-medium">
                                        Role
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">

                                {sellers.map((seller) => (
                                    <tr
                                        key={seller.userId}
                                        className="hover:bg-gray-50"
                                    >
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            #{seller.userId}
                                        </td>

                                        <td className="px-6 py-4 text-gray-700">
                                            {seller.username}
                                        </td>

                                        <td className="px-6 py-4 text-gray-700">
                                            {seller.email}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
                                                SELLER
                                            </span>
                                        </td>
                                    </tr>
                                ))}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>

        </div>
    );
}

export default AdminSellers;
