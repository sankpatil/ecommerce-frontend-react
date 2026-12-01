
import React from "react";
import { Link } from "react-router-dom";
import {
    ShoppingBag,
    Mail,
    Phone,
    MapPin,
} from "lucide-react";

function Footer() {

    const disabledLinkClass =
        "cursor-not-allowed opacity-50";

    return (
        <footer className="border-t border-slate-200 bg-white">

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div>
                        <Link to="/" className="flex items-center gap-2">
                            <ShoppingBag className="h-7 w-7 text-slate-900" />

                            <span className="text-xl font-bold tracking-tight text-slate-900">
                                SP E-Commerce
                            </span>
                        </Link>

                        <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
                            Discover quality products at great prices.
                            Shop with confidence and enjoy a seamless
                            shopping experience.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                            Quick Links
                        </h3>

                        <ul className="mt-5 space-y-3 text-sm text-slate-500">
                            <li>
                                <Link to="/" className="transition hover:text-slate-900">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link to="/products" className="transition hover:text-slate-900">
                                    Shop Products
                                </Link>
                            </li>

                            <li>
                                <Link to="/cart" className="transition hover:text-slate-900">
                                    My Cart
                                </Link>
                            </li>

                            <li>
                                <Link to="/my-orders" className="transition hover:text-slate-900">
                                    My Orders
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Support */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                            Customer Support
                        </h3>

                        <ul className="mt-5 space-y-3 text-sm text-slate-500">
                            <li>
                                <Link to="/contact" className="transition hover:text-slate-900">
                                    Contact Us
                                </Link>
                            </li>

                            <li>
                                <span className={disabledLinkClass}>
                                    FAQs
                                </span>
                            </li>

                            <li>
                                <span className={disabledLinkClass}>
                                    Shipping Policy
                                </span>
                            </li>

                            <li>
                                <span className={disabledLinkClass}>
                                    Returns & Refunds
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                            Get in Touch
                        </h3>

                        <ul className="mt-5 space-y-4 text-sm text-slate-500">

                            <li className="flex items-start gap-3">
                                <Mail size={17} className="mt-0.5 shrink-0 text-slate-700" />
                                <span>support@sp-ecommerce.com</span>
                            </li>

                            <li className="flex items-start gap-3">
                                <Phone size={17} className="mt-0.5 shrink-0 text-slate-700" />
                                <span>Customer Support</span>
                            </li>

                            <li className="flex items-start gap-3">
                                <MapPin size={17} className="mt-0.5 shrink-0 text-slate-700" />
                                <span>India</span>
                            </li>

                        </ul>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">

                    <p className="text-center text-xs text-slate-500">
                        © {new Date().getFullYear()} SP E-Commerce.
                        All rights reserved.
                    </p>

                    <div className="flex items-center gap-5 text-xs text-slate-500">

                        <span className={disabledLinkClass}>
                            Privacy Policy
                        </span>

                        <span className={disabledLinkClass}>
                            Terms & Conditions
                        </span>

                    </div>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
