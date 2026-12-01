
import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { FaBars, FaTimes } from "react-icons/fa";
import {
  FaArrowRightToBracket,
  FaCartShopping,
  FaUser,
  FaBoxOpen,
  FaChevronDown,
  FaRightFromBracket
} from "react-icons/fa6";

import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../redux/features/auth/authThunks";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const cartItemCount = useSelector(
    (state) => state.cart.cartItemCount
  );
  const isAdmin = user?.roles?.some(
    (role) => role?.authority === "Role_ADMIN"
  );
  const isSeller = user?.roles?.some(
    (role) => role?.authority === "Role_SELLER"
  );

  const closeMenu = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  // Desktop navigation styling
  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-200
        after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-neutral-950
        after:transition-all after:duration-300
        ${isActive
      ? "text-neutral-950 after:w-full"
      : "text-neutral-500 after:w-0 hover:text-neutral-950 hover:after:w-full"
    }`;

  // Mobile navigation styling
  const mobileLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-200
        ${isActive
      ? "bg-neutral-100 text-neutral-950"
      : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
    }`;

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();

      closeMenu();

      toast.success("Logged out successfully!");

      navigate("/login");
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Logout failed. Please try again."
      );

      console.log("Logout failed:", error);
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-[2px] md:hidden"
        />
      )}

      <header className="relative z-40 px-3 pt-2 sm:px-6 lg:px-12">
        <nav
          aria-label="Primary navigation"
          className="relative mx-auto max-w-[1440px] rounded-full border border-neutral-200/80 bg-white/95 shadow-[0_4px_24px_rgba(0,0,0,0.06)] backdrop-blur-md"
        >
          <div className="grid h-[68px] grid-cols-2 items-center px-4 sm:px-8 md:grid-cols-3">

            {/* Logo */}
            <div className="flex items-center">
              <Link
                to="/"
                onClick={closeMenu}
                aria-label="SPORA Home"
                className="inline-flex items-baseline text-[28px] tracking-[-1.5px] text-neutral-950 sm:text-[30px]"
              >
                <span className="font-medium">spor</span>
                <span className="ml-[1px] font-serif font-normal italic text-neutral-500">
                  a
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden items-center justify-center gap-8 md:flex lg:gap-10">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>

              <NavLink to="/products" className={navLinkClass}>
                Products
              </NavLink>

              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>

              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </div>

            {/* Right Actions */}
            <div className="flex items-center justify-end gap-1.5 sm:gap-4">

              {/* Shopping Cart */}
              <Link
                to="/cart"
                onClick={closeMenu}
                aria-label={`Shopping Cart, ${cartItemCount} items`}
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-950"
              >
                <FaCartShopping size={18} />

                {cartItemCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-[10px] font-semibold text-white">
                    {cartItemCount > 99 ? "99+" : cartItemCount}
                  </span>
                )}
              </Link>

              {/* Authenticated User */}
              {isAuthenticated ? (
                <>
                  {/* Desktop Account Dropdown */}
                  <div className="relative hidden md:block">

                    <button
                      type="button"
                      onClick={() => setAccountOpen((prev) => !prev)}
                      aria-expanded={accountOpen}
                      className="flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-800 transition-all hover:border-neutral-950 hover:bg-neutral-50"
                    >
                      <FaUser size={13} />

                      <span>
                        {user?.username || "Account"}
                      </span>

                      <FaChevronDown
                        size={10}
                        className={`transition-transform duration-200 ${accountOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {/* Dropdown */}
                    {accountOpen && (
                      <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-52 overflow-hidden rounded-xl border border-neutral-200 bg-white p-2 shadow-[0_12px_35px_rgba(0,0,0,0.10)]">

                        <div className="border-b border-neutral-100 px-3 py-3">
                          <p className="text-xs text-neutral-400">
                            Signed in as
                          </p>

                          <p className="mt-1 truncate text-sm font-semibold text-neutral-900">
                            {user?.username}
                          </p>
                        </div>

                        <Link
                          to="/my-orders"
                          onClick={closeMenu}
                          className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                        >
                          <FaBoxOpen size={15} />
                          My Orders
                        </Link>

                        {isAdmin && (
                          <Link
                            to="/admin/dashboard"
                            onClick={closeMenu}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                          >
                            <FaUser size={15} />
                            Admin Dashboard
                          </Link>
                        )}
                        {isSeller && (
                          <Link
                            to="/seller/dashboard"
                            onClick={closeMenu}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                          >
                            <FaBoxOpen size={15} />
                            Seller Dashboard
                          </Link>
                        )}

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50"
                        >
                          <FaRightFromBracket size={15} />
                          Logout
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Mobile User and Logout */}
                  <div className="flex items-center gap-2 md:hidden">
                    <span className="max-w-[85px] truncate text-xs font-medium text-neutral-800 sm:max-w-none sm:text-sm">
                      {user?.username}
                    </span>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="rounded-full border border-neutral-200 px-3 py-2 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-950 hover:text-white"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                /* Login */
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="group inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3.5 py-2 text-xs font-semibold text-neutral-800 transition-all duration-200 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white sm:px-5 sm:py-2.5 sm:text-sm"
                >
                  <FaArrowRightToBracket
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                  <span>Login</span>
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={
                  menuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-950 md:hidden"
              >
                {menuOpen ? (
                  <FaTimes size={19} />
                ) : (
                  <FaBars size={19} />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Dropdown */}
          {menuOpen && (
            <div
              id="mobile-navigation"
              className="absolute left-0 right-0 top-[calc(100%+10px)] rounded-2xl border border-neutral-200 bg-white p-3 shadow-[0_12px_35px_rgba(0,0,0,0.10)] md:hidden"
            >
              <div className="flex flex-col gap-1">

                <NavLink
                  to="/"
                  end
                  className={mobileLinkClass}
                  onClick={closeMenu}
                >
                  Home
                </NavLink>

                <NavLink
                  to="/products"
                  className={mobileLinkClass}
                  onClick={closeMenu}
                >
                  Products
                </NavLink>

                <NavLink
                  to="/about"
                  className={mobileLinkClass}
                  onClick={closeMenu}
                >
                  About
                </NavLink>

                <NavLink
                  to="/contact"
                  className={mobileLinkClass}
                  onClick={closeMenu}
                >
                  Contact
                </NavLink>

                {/* Mobile My Orders */}
                {isAuthenticated && (
                  <>
                    <div className="my-2 border-t border-neutral-100" />

                    <NavLink
                      to="/my-orders"
                      className={mobileLinkClass}
                      onClick={closeMenu}
                    >
                      <FaBoxOpen size={15} />
                      My Orders
                    </NavLink>
                    {isAdmin && (
                      <NavLink
                        to="/admin/dashboard"
                        className={mobileLinkClass}
                        onClick={closeMenu}
                      >
                        <FaUser size={15} />
                        Admin Dashboard
                      </NavLink>
                    )}
                    {isSeller && (
                      <NavLink
                        to="/seller/dashboard"
                        className={mobileLinkClass}
                        onClick={closeMenu}
                      >
                        <FaBoxOpen size={15} />
                        Seller Dashboard
                      </NavLink>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}

export default Navbar;
