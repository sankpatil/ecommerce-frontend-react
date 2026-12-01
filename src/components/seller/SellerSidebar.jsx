
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Package } from "lucide-react";

function SellerSidebar() {
    const navItems = [
        {
            name: "Dashboard",
            path: "/seller/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "My Products",
            path: "/seller/products",
            icon: Package
        }
    ];

    return (
        <aside className="w-64 min-h-screen bg-white text-slate-800 flex flex-col border-r border-gray-200">

            {/* Brand */}
            <div className="px-6 py-6 border-b border-gray-200">
                <h2 className="text-xl font-bold tracking-wide text-slate-900">
                    SP E-Commerce
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                    Seller Panel
                </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-2">

                <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Menu
                </p>

                {navItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                                    isActive
                                        ? "bg-slate-100 text-slate-900"
                                        : "text-slate-600 hover:bg-gray-50 hover:text-slate-900"
                                }`
                            }
                        >
                            <Icon size={19} strokeWidth={1.8} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}

            </nav>

            {/* Footer */}
            <div className="px-6 py-5 border-t border-gray-200">
                <p className="text-sm font-medium text-slate-700">
                    Seller Account
                </p>

                <p className="text-xs text-slate-400 mt-1">
                    SP E-Commerce
                </p>
            </div>

        </aside>
    );
}

export default SellerSidebar;
