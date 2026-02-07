import { useState, useEffect } from "react";
import { formatVND } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { StatsResponse } from "@/types/admin";
import { ApiResponse } from "@/types/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ShoppingCart, TrendingUp } from "lucide-react";

const Dashboard = () => {
    const [stats, setStats] = useState<StatsResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { token } = useAuth();

    useEffect(() => {
        const fetchStats = async () => {
            if (!token) return;

            const now = new Date();
            // First day of current month
            const from = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
            // Today
            const to = now.toISOString().split('T')[0];

            try {
                const response = await fetch(`/api/admin/stats/revenue?from=${from}&to=${to}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data: ApiResponse<StatsResponse> = await response.json();
                if (data.success && data.data) {
                    setStats(data.data);
                }
            } catch (error) {
                console.error("Failed to fetch stats:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchStats();
    }, [token]);

    if (isLoading) {
        return <div>Đang tải dữ liệu...</div>;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Tổng quan</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Doanh thu tháng này</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatVND(stats?.totalRevenue || 0)}</div>
                        <p className="text-xs text-muted-foreground">
                            +20.1% so với tháng trước
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Tổng đơn hàng</CardTitle>
                        <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats?.totalOrders || 0}</div>
                        <p className="text-xs text-muted-foreground">
                            +180.1% so với tháng trước
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Top Sản Phẩm</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm">
                            {stats?.topProducts && stats.topProducts.length > 0 ? (
                                <ul className="space-y-2">
                                    {stats.topProducts.map((p) => (
                                        <li key={p.productId} className="flex justify-between">
                                            <span className="truncate max-w-[150px]">{p.productName}</span>
                                            <span className="font-bold">{p.quantitySold} cái</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <span className="text-muted-foreground">Chưa có dữ liệu</span>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
