import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import AdminHeader from "./AdminHeader";

const AdminLayout = () => {
    return (
        <div className="flex bg-background min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-64 transition-all duration-300">
                <AdminHeader />
                <main className="flex-1 p-6 bg-secondary/20 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
