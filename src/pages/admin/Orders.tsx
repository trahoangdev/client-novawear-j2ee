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
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ApiResponse } from "@/types/api";
import { PageResponse } from "@/types/admin";
import { formatVND } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface Order {
    id: number;
    orderNumber: string;
    totalPrice: number;
    status: string;
    shippingFullName: string;
    createdAt: string;
}

const AdminOrders = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { token } = useAuth();
    const { toast } = useToast();

    const fetchOrders = async () => {
        if (!token) return;
        try {
            const response = await fetch("/api/admin/orders", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data: ApiResponse<PageResponse<Order>> = await response.json();
            if (data.success && data.data) {
                setOrders(data.data.content);
            }
        } catch (error) {
            console.error("Error fetching orders:", error);
            toast({
                title: "Lỗi",
                description: "Không thể tải danh sách đơn hàng",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [token]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case "PENDING": return "bg-yellow-500";
            case "CONFIRMED": return "bg-blue-500";
            case "SHIPPED": return "bg-purple-500";
            case "DELIVERED": return "bg-green-500";
            case "CANCELLED": return "bg-red-500";
            default: return "bg-gray-500";
        }
    };

    if (isLoading) return <div>Đang tải...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Quản lý Đơn hàng</h1>
            </div>

            <div className="bg-background rounded-lg border border-border shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[80px]">ID</TableHead>
                            <TableHead>Mã đơn hàng</TableHead>
                            <TableHead>Khách hàng</TableHead>
                            <TableHead>Tổng tiền</TableHead>
                            <TableHead>Trạng thái</TableHead>
                            <TableHead>Ngày tạo</TableHead>
                            <TableHead className="text-right">Hành động</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-10">
                                    Chưa có đơn hàng nào
                                </TableCell>
                            </TableRow>
                        ) : (
                            orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell>{order.id}</TableCell>
                                    <TableCell className="font-mono">{order.orderNumber}</TableCell>
                                    <TableCell>{order.shippingFullName}</TableCell>
                                    <TableCell>{formatVND(order.totalPrice)}</TableCell>
                                    <TableCell>
                                        <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                                    </TableCell>
                                    <TableCell>{new Date(order.createdAt).toLocaleDateString("vi-VN")}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon">
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default AdminOrders;
