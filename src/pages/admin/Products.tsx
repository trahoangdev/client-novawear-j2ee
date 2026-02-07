import { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2, Eye } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Product } from "@/types/product";
import { PageResponse } from "@/types/admin";
import { ApiResponse } from "@/types/api";
import { formatVND } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const AdminProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { token } = useAuth();
    const { toast } = useToast();

    const fetchProducts = async () => {
        if (!token) return;
        try {
            const response = await fetch("/api/admin/products?size=100", { // Temporary loading all
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data: ApiResponse<PageResponse<Product>> = await response.json();
            if (data.success && data.data) {
                setProducts(data.data.content);
            }
        } catch (error) {
            console.error("Error fetching products:", error);
            toast({
                title: "Lỗi",
                description: "Không thể tải danh sách sản phẩm",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [token]);

    const handleDelete = async (id: number | string) => {
        if (!confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;

        try {
            const response = await fetch(`/api/admin/products/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data: ApiResponse<void> = await response.json();
            if (data.success) {
                toast({
                    title: "Thành công",
                    description: "Đã xóa sản phẩm",
                });
                fetchProducts(); // Refresh list
            } else {
                toast({
                    title: "Lỗi",
                    description: data.message || "Không thể xóa sản phẩm",
                    variant: "destructive",
                });
            }
        } catch (error) {
            toast({
                title: "Lỗi",
                description: "Lỗi kết nối",
                variant: "destructive",
            });
        }
    };

    if (isLoading) return <div>Đang tải...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Quản lý Sản phẩm</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Thêm mới
                </Button>
            </div>

            <div className="bg-background rounded-lg border border-border shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[80px]">ID</TableHead>
                            <TableHead className="w-[80px]">Ảnh</TableHead>
                            <TableHead>Tên sản phẩm</TableHead>
                            <TableHead>Danh mục</TableHead>
                            <TableHead>Giá</TableHead>
                            <TableHead>Kho</TableHead>
                            <TableHead className="text-right">Hành động</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-10">
                                    Chưa có sản phẩm nào
                                </TableCell>
                            </TableRow>
                        ) : (
                            products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>{product.id}</TableCell>
                                    <TableCell>
                                        <div className="w-10 h-10 rounded bg-secondary overflow-hidden">
                                            {product.imageUrls && product.imageUrls.length > 0 ? (
                                                <img
                                                    src={product.imageUrls[0]}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">No img</div>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium">{product.name}</TableCell>
                                    <TableCell>{product.categoryName || product.category}</TableCell>
                                    <TableCell>{formatVND(product.price)}</TableCell>
                                    <TableCell>{product.stock}</TableCell>
                                    <TableCell className="text-right space-x-2">
                                        <Button variant="ghost" size="icon">
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon">
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-destructive hover:text-destructive"
                                            onClick={() => handleDelete(product.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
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

export default AdminProducts;
