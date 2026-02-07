import { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { ApiResponse } from "@/types/api";
import { PageResponse } from "@/types/admin";
import { useToast } from "@/hooks/use-toast";

interface UserResponse {
    id: number;
    email: string;
    fullName: string;
    phone: string;
    roles: string[];
    createdAt: string;
}

const AdminUsers = () => {
    const [users, setUsers] = useState<UserResponse[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { token } = useAuth();
    const { toast } = useToast();

    const fetchUsers = async () => {
        if (!token) return;
        try {
            const response = await fetch("/api/admin/users", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data: ApiResponse<PageResponse<UserResponse>> = await response.json();
            if (data.success && data.data) {
                setUsers(data.data.content);
            }
        } catch (error) {
            console.error("Error fetching users:", error);
            toast({
                title: "Lỗi",
                description: "Không thể tải danh sách người dùng",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [token]);

    if (isLoading) return <div>Đang tải...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Quản lý Khách hàng</h1>
            </div>

            <div className="bg-background rounded-lg border border-border shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[80px]">ID</TableHead>
                            <TableHead>Họ tên</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Số điện thoại</TableHead>
                            <TableHead>Vai trò</TableHead>
                            <TableHead>Ngày đăng ký</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-10">
                                    Chưa có người dùng nào
                                </TableCell>
                            </TableRow>
                        ) : (
                            users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>{user.id}</TableCell>
                                    <TableCell className="font-medium">{user.fullName}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{user.phone}</TableCell>
                                    <TableCell>
                                        <div className="flex gap-1">
                                            {user.roles.map(role => (
                                                <Badge key={role} variant={role === "ADMIN" ? "destructive" : "secondary"}>
                                                    {role}
                                                </Badge>
                                            ))}
                                        </div>
                                    </TableCell>
                                    <TableCell>{new Date(user.createdAt).toLocaleDateString("vi-VN")}</TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default AdminUsers;
