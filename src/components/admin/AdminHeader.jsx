
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../redux/features/auth/authThunks";
import { useNavigate } from "react-router-dom";

function AdminHeader() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user } = useSelector((state) => state.auth);

    const handleLogout = async () => {
        await dispatch(logoutUser());
        navigate("/login");
    };

    return (
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">

            <div>
                <h1 className="text-lg font-semibold text-slate-800">
                    Admin Panel
                </h1>
            </div>

            <div className="flex items-center gap-4">

                <div className="text-right">
                    <p className="text-sm font-semibold text-slate-800">
                        {user?.username || "Admin"}
                    </p>

                    <p className="text-xs text-slate-500">
                        Administrator
                    </p>
                </div>

                <button
                    onClick={handleLogout}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-red-600"
                >
                    Logout
                </button>

            </div>

        </header>
    );
}

export default AdminHeader;
