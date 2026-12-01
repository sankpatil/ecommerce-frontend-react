
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import ProductCard from "./ProductCard";
import ProductViewModal from "./ProductViewModal";
import { fetchProducts } from "../../redux/features/product/productThunks";

function FeaturedProducts() {
    const dispatch = useDispatch();

    const products = useSelector((state) => state.product.products);
    const loading = useSelector((state) => state.product.loading);

    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        dispatch(fetchProducts({ page: 0, size: 4 }));
    }, [dispatch]);

    return (
        <section className="bg-[#f5f5f5] px-4 py-12 sm:px-6 sm:py-16 lg:px-12 lg:py-20">
            <div className="mx-auto max-w-[1440px]">

                {/* Section Header */}
                <div className="mb-9 flex flex-col gap-5 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">

                    <div>
                        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500 sm:text-[11px]">
                            DISCOVER SPORA
                        </p>

                        <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
                            Featured Products
                        </h2>
                    </div>

                    <Link
                        to="/products"
                        className="group inline-flex w-fit items-center gap-3 border-b border-neutral-900 pb-2 text-xs font-semibold uppercase tracking-[0.1em] text-neutral-900 transition-colors duration-300 hover:border-neutral-500 hover:text-neutral-500"
                    >
                        Explore All Products

                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                        </span>
                    </Link>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div className="flex min-h-[300px] items-center justify-center">
                        <p className="text-sm font-medium text-neutral-500">
                            Loading products...
                        </p>
                    </div>
                ) : products.length === 0 ? (
                    <div className="flex min-h-[300px] items-center justify-center">
                        <p className="text-sm text-neutral-500">
                            No products available at the moment.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                        {products.slice(0, 4).map((product) => (
                            <ProductCard
                                key={product.productId}
                                product={product}
                                onViewDetails={() => setSelectedProduct(product)}
                            />
                        ))}
                    </div>
                )}

            </div>

            {/* Product Details Modal */}
            {selectedProduct && (
                <ProductViewModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </section>
    );
}

export default FeaturedProducts;
