import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Package, ChevronRight, Search, Filter } from "lucide-react";
import { formatVND } from "@/lib/utils";

interface Order {
  id: string;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  total: number;
  items: {
    name: string;
    quantity: number;
    price: number;
    image: string;
  }[];
}

const mockOrders: Order[] = [
  {
    id: "ORD-2024-001",
    date: "2024-01-15",
    status: "delivered",
    total: 7475000,
    items: [
      { name: "Classic Hoodie", quantity: 1, price: 3725000, image: "/placeholder.svg" },
      { name: "Urban Polo", quantity: 1, price: 3750000, image: "/placeholder.svg" },
    ],
  },
  {
    id: "ORD-2024-002",
    date: "2024-01-20",
    status: "shipped",
    total: 4450000,
    items: [
      { name: "Minimal T-Shirt", quantity: 2, price: 2225000, image: "/placeholder.svg" },
    ],
  },
  {
    id: "ORD-2024-003",
    date: "2024-01-25",
    status: "processing",
    total: 11250000,
    items: [
      { name: "Premium Jacket", quantity: 1, price: 11250000, image: "/placeholder.svg" },
    ],
  },
];

const statusConfig = {
  pending: { label: "Chờ xác nhận", color: "bg-yellow-100 text-yellow-800" },
  processing: { label: "Đang xử lý", color: "bg-blue-100 text-blue-800" },
  shipped: { label: "Đang giao", color: "bg-purple-100 text-purple-800" },
  delivered: { label: "Đã giao", color: "bg-green-100 text-green-800" },
  cancelled: { label: "Đã hủy", color: "bg-red-100 text-red-800" },
};

const Orders = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [orders] = useState<Order[]>(mockOrders);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="container-shop py-8">
      <Link
        to="/profile"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Tài khoản
      </Link>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold">Đơn hàng của tôi</h1>
        <div className="flex gap-3">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Tìm đơn hàng..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-border focus:border-foreground focus:outline-none"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 rounded-lg bg-secondary border border-border focus:border-foreground focus:outline-none"
          >
            <option value="all">Tất cả</option>
            <option value="pending">Chờ xác nhận</option>
            <option value="processing">Đang xử lý</option>
            <option value="shipped">Đang giao</option>
            <option value="delivered">Đã giao</option>
            <option value="cancelled">Đã hủy</option>
          </select>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-16">
          <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">Không có đơn hàng</h2>
          <p className="text-muted-foreground mb-6">
            {searchQuery || filterStatus !== "all"
              ? "Không tìm thấy đơn hàng phù hợp"
              : "Bạn chưa có đơn hàng nào"}
          </p>
          <Link to="/products" className="btn-primary inline-block">
            Mua sắm ngay
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-secondary rounded-xl p-6 hover:bg-secondary/80 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold">{order.id}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        statusConfig[order.status].color
                      }`}
                    >
                      {statusConfig[order.status].label}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Ngày đặt: {new Date(order.date).toLocaleDateString("vi-VN")}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-lg">{formatVND(order.total)}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.items.length} sản phẩm
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 overflow-x-auto pb-2">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 shrink-0">
                    <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">x{item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <div className="flex gap-3">
                  {order.status === "delivered" && (
                    <button className="text-sm text-foreground hover:underline">
                      Đánh giá
                    </button>
                  )}
                  {order.status === "pending" && (
                    <button className="text-sm text-destructive hover:underline">
                      Hủy đơn
                    </button>
                  )}
                </div>
                <Link
                  to={`/orders/${order.id}`}
                  className="flex items-center gap-1 text-sm text-foreground hover:underline"
                >
                  Chi tiết
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
