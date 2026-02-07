import { Link, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    Package,
    ListOrdered,
    LogOut
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

const Sidebar = () => {
    const location = useLocation();
    const { logout } = useAuth();

    const isActive = (path: string) => location.pathname === path;

    const links = [
        { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
        { name: "Sản phẩm", path: "/admin/products", icon: ShoppingBag },
        { name: "Danh mục", path: "/admin/categories", icon: ListOrdered },
        { name: "Đơn hàng", path: "/admin/orders", icon: Package },
        { name: "Khách hàng", path: "/admin/users", icon: Users },
    ];

    return (
        <div className="h-screen w-64 bg-background border-r border-border flex flex-col fixed left-0 top-0">
            <div className="p-6 border-b border-border">
                <Link to="/admin" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center">
                        <span className="text-background font-bold text-lg">N</span>
                    </div>
                    <span className="font-bold text-xl">Novawear Admin</span>
                </Link>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {links.map((link) => {
                    const Icon = link.icon;
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive(link.path)
                                    ? "bg-foreground text-background"
                                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                }`}
                        >
                            <Icon className="w-5 h-5" />
                            <span className="font-medium">{link.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-border">
                <Button
                    variant="outline"
                    className="w-full justify-start gap-3"
                    onClick={logout}
                >
                    <LogOut className="w-5 h-5" />
                    Đăng xuất
                </Button>
            </div>
        </div>
    );
};

export default Sidebar;
