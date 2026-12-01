
import { Outlet } from "react-router-dom";
import SellerSidebar from "./SellerSidebar";
;

function SellerLayout() {
    return (
        <div className="flex min-h-screen bg-slate-50">

            <SellerSidebar />

            <div className="flex min-w-0 flex-1 flex-col">

            

                <main className="flex-1 overflow-y-auto">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default SellerLayout;
