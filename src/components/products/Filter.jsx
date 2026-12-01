
import React from "react";
import { useSelector } from "react-redux";

function Filter({
    sortBy,
    setSortBy,
    keyword,
    setKeyword,
    selectedCategory,
    onCategoryChange,
    onSearch,
    onClearFilters
}) {

    const categories = useSelector(
        (state) => state.product.categories
    );

    return (
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">

            {/* Search */}
            <div className="flex h-10 flex-1 overflow-hidden rounded-md border border-slate-300 bg-white focus-within:border-slate-500">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") onSearch();
                    }}
                    className="min-w-0 flex-1 px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />

                <button
                    onClick={onSearch}
                    className="bg-slate-900 px-4 text-sm font-medium text-white transition hover:bg-slate-700"
                >
                    Search
                </button>
            </div>

            {/* Category */}
            <select
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-slate-500 sm:w-40"
            >
                <option value="">All Categories</option>

                {categories.map((category) => (
                    <option
                        key={category.categoryId}
                        value={category.categoryId}
                    >
                        {category.categoryName}
                    </option>
                ))}
            </select>

            {/* Sorting */}
            <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-slate-500 sm:w-40"
            >
                <option value="">Sort By</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="name-a-z">Name: A to Z</option>
                <option value="name-z-a">Name: Z to A</option>
            </select>

            {/* Clear Filters */}
            <button
                onClick={onClearFilters}
                className="h-10 whitespace-nowrap px-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
            >
                Clear Filters
            </button>

        </div>
    );
}

export default Filter;
