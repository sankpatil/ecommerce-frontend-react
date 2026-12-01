
import { Outlet } from "react-router-dom";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";

function MainLayout() {
    return (
        <div className="min-h-screen bg-[#f5f5f5]">
            <Navbar />

            <main>
                <Outlet />
            </main>
            <Footer/>
        </div>
    );
}

export default MainLayout;
