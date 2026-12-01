
import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";

import ProductViewModal from "./ProductViewModal";
import Filter from "./Filter";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";

import {
    fetchProducts,
    fetchCategories,
    searchProducts,
    fetchProductsByCategory,
    searchProductsByCategory
} from "../../redux/features/product/productThunks";

function Products() {
    const dispatch = useDispatch();

    // Redux state
    const products = useSelector((state) => state.product.products);
    const loading = useSelector((state) => state.product.loading);

    const currentPage = useSelector(
        (state) => state.product.currentPage
    );

    const totalPages = useSelector(
        (state) => state.product.totalPages
    );

    const totalElements = useSelector(
        (state) => state.product.totalElements
    );

    const pageSize = useSelector(
        (state) => state.product.pageSize
    );

    // Local state
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [sortBy, setSortBy] = useState("");
    const [keyword, setKeyword] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");

    // Initial API calls
    useEffect(() => {
        dispatch(fetchProducts({ page: 0, size: 10 }));
        dispatch(fetchCategories());
    }, [dispatch]);

    // Fetch products according to active filters and pagination
    const loadProducts = (page = 0, size = pageSize) => {

        const trimmedKeyword = keyword.trim();

        if (trimmedKeyword && selectedCategory) {
            dispatch(
                searchProductsByCategory({
                    keyword: trimmedKeyword,
                    categoryId: selectedCategory,
                    page,
                    size
                })
            );
        } else if (trimmedKeyword) {
            dispatch(
                searchProducts({
                    keyword: trimmedKeyword,
                    page,
                    size
                })
            );
        } else if (selectedCategory) {
            dispatch(
                fetchProductsByCategory({
                    categoryId: selectedCategory,
                    page,
                    size
                })
            );
        } else {
            dispatch(fetchProducts({ page, size }));
        }
    };

    // Search products
    const handleSearch = () => {
        loadProducts(0, pageSize);
    };

    // Category change
    const handleCategoryChange = (categoryId) => {
        setSelectedCategory(categoryId);

        const trimmedKeyword = keyword.trim();

        if (trimmedKeyword && categoryId) {
            dispatch(
                searchProductsByCategory({
                    keyword: trimmedKeyword,
                    categoryId,
                    page: 0,
                    size: pageSize
                })
            );
        } else if (trimmedKeyword) {
            dispatch(
                searchProducts({
                    keyword: trimmedKeyword,
                    page: 0,
                    size: pageSize
                })
            );
        } else if (categoryId) {
            dispatch(
                fetchProductsByCategory({
                    categoryId,
                    page: 0,
                    size: pageSize
                })
            );
        } else {
            dispatch(fetchProducts({ page: 0, size: pageSize }));
        }
    };

    // Clear filters
    const handleClearFilters = () => {
        setKeyword("");
        setSelectedCategory("");
        setSortBy("");

        dispatch(fetchProducts({ page: 0, size: pageSize }));
    };

    // Change page
    const handlePageChange = (page) => {
        loadProducts(page, pageSize);
    };

    // Sort products on current page
    const sortedProducts = useMemo(() => {
        const sorted = [...products];

        switch (sortBy) {
            case "price-low-high":
                return sorted.sort(
                    (a, b) =>
                        (a.specialPrice ?? a.price) -
                        (b.specialPrice ?? b.price)
                );

            case "price-high-low":
                return sorted.sort(
                    (a, b) =>
                        (b.specialPrice ?? b.price) -
                        (a.specialPrice ?? a.price)
                );

            case "name-a-z":
                return sorted.sort((a, b) =>
                    a.productName.localeCompare(b.productName)
                );

            case "name-z-a":
                return sorted.sort((a, b) =>
                    b.productName.localeCompare(a.productName)
                );

            default:
                return sorted;
        }
    }, [products, sortBy]);

    return (
        <div className="w-full px-4 py-10 sm:px-8 lg:px-14">
            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                        Our Products
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Explore our collection and find the products you love.
                    </p>
                </div>

                {/* Filter and Sorting */}
                <Filter
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    keyword={keyword}
                    setKeyword={setKeyword}
                    selectedCategory={selectedCategory}
                    onCategoryChange={handleCategoryChange}
                    onSearch={handleSearch}
                    onClearFilters={handleClearFilters}
                />

                {/* Product Count */}
                {!loading && totalElements > 0 && (
                    <p className="mb-2 text-sm text-slate-500">
                        Showing {products.length} of {totalElements} products
                    </p>
                )}

                {/* Product Content */}
                {loading ? (
                    <div className="flex min-h-[300px] items-center justify-center">
                        <p className="text-base text-slate-500">
                            Loading products...
                        </p>
                    </div>
                ) : sortedProducts.length === 0 ? (
                    <div className="flex min-h-[300px] items-center justify-center">
                        <p className="text-base text-slate-500">
                            No products found.
                        </p>
                    </div>
                ) : (
                    <div className="min-h-[500px]">
                        <div className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">

                            {sortedProducts.map((item) => (
                                <ProductCard
                                    key={item.productId}
                                    product={item}
                                    onViewDetails={() =>
                                        setSelectedProduct(item)
                                    }
                                />
                            ))}

                        </div>
                    </div>
                )}

                {/* Pagination */}
                {!loading && totalPages > 1 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                )}

            </div>

            {/* Product Details Modal */}
            {selectedProduct && (
                <ProductViewModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </div>
    );
}

export default Products;
