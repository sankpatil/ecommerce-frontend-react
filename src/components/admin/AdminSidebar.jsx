
import { NavLink } from "react-router-dom";

const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "▦" },
    { name: "Orders", path: "/admin/orders", icon: "▤" },
    { name: "Sellers", path: "/admin/sellers", icon: "♙" },
    { name: "Products", path: "/admin/products", icon: "▣" },
    { name: "Categories", path: "/admin/categories", icon: "▧" },
];

function AdminSidebar() {
    return (
        <aside className="flex min-h-screen w-64 flex-col border-r border-gray-200 bg-white text-black">

            <div className="border-b border-gray-200 px-6 py-6">
                <h2 className="text-xl font-bold tracking-wide text-black">
                    SP E-Commerce
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                    Admin Panel
                </p>
            </div>

            <nav className="flex-1 space-y-2 px-4 py-6">

                <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Main Menu
                </p>

                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                                isActive
                                    ? "bg-black text-white"
                                    : "text-gray-600 hover:bg-gray-100 hover:text-black"
                            }`
                        }
                    >
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.name}</span>
                    </NavLink>
                ))}

            </nav>

            <div className="border-t border-gray-200 px-6 py-4">
                <p className="text-xs text-gray-500">
                    SP E-Commerce Admin
                </p>
            </div>

        </aside>
    );
}

export default AdminSidebar;
