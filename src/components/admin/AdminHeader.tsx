import { useAuth } from "@/context/AuthContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const AdminHeader = () => {
    const { user } = useAuth();

    return (
        <header className="h-16 border-b border-border bg-background flex items-center justify-between px-6 sticky top-0 z-10 w-full">
            <h2 className="text-xl font-semibold">Admin Panel</h2>
            <div className="flex items-center gap-4">
                <span className="text-sm font-medium">Xin chào, {user?.fullName}</span>
                <Avatar>
                    <AvatarFallback>{user?.fullName?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
            </div>
        </header>
    );
};

export default AdminHeader;
