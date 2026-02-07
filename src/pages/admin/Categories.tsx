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
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ApiResponse } from "@/types/api";
import { PageResponse } from "@/types/admin";
import { useToast } from "@/hooks/use-toast";

interface Category {
    id: number;
    name: string;
    slug: string;
    description: string;
}

const AdminCategories = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { token } = useAuth();
    const { toast } = useToast();

    const fetchCategories = async () => {
        if (!token) return;
        try {
            const response = await fetch("/api/admin/categories", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data: ApiResponse<PageResponse<Category>> = await response.json();
            if (data.success && data.data) {
                setCategories(data.data.content);
            }
        } catch (error) {
            console.error("Error fetching categories:", error);
            toast({
                title: "Lỗi",
                description: "Không thể tải danh sách danh mục",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, [token]);

    const handleDelete = async (id: number) => {
        if (!confirm("Bạn có chắc chắn muốn xóa danh mục này?")) return;

        try {
            const response = await fetch(`/api/admin/categories/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data: ApiResponse<void> = await response.json();
            if (data.success) {
                toast({
                    title: "Thành công",
                    description: "Đã xóa danh mục",
                });
                fetchCategories();
            } else {
                toast({
                    title: "Lỗi",
                    description: data.message || "Không thể xóa danh mục",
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
                <h1 className="text-3xl font-bold tracking-tight">Quản lý Danh mục</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Thêm mới
                </Button>
            </div>

            <div className="bg-background rounded-lg border border-border shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[80px]">ID</TableHead>
                            <TableHead>Tên danh mục</TableHead>
                            <TableHead>Slug</TableHead>
                            <TableHead>Mô tả</TableHead>
                            <TableHead className="text-right">Hành động</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {categories.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-10">
                                    Chưa có danh mục nào
                                </TableCell>
                            </TableRow>
                        ) : (
                            categories.map((category) => (
                                <TableRow key={category.id}>
                                    <TableCell>{category.id}</TableCell>
                                    <TableCell className="font-medium">{category.name}</TableCell>
                                    <TableCell>{category.slug}</TableCell>
                                    <TableCell>{category.description}</TableCell>
                                    <TableCell className="text-right space-x-2">
                                        <Button variant="ghost" size="icon">
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-destructive hover:text-destructive"
                                            onClick={() => handleDelete(category.id)}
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

export default AdminCategories;
