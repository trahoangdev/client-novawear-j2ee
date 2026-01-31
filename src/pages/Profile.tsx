import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, User, Package, Heart, MapPin, CreditCard, Settings, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface UserData {
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

const Profile = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setFormData({
        name: userData.name || "",
        email: userData.email || "",
        phone: userData.phone || "",
      });
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    toast({
      title: "Đã đăng xuất",
      description: "Hẹn gặp lại bạn!",
    });
    navigate("/");
  };

  const handleSave = () => {
    const updatedUser = { ...user, ...formData };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEditing(false);
    toast({
      title: "Đã lưu",
      description: "Thông tin đã được cập nhật",
    });
  };

  const menuItems = [
    { id: "profile", icon: User, label: "Thông tin cá nhân" },
    { id: "orders", icon: Package, label: "Đơn hàng của tôi", link: "/orders" },
    { id: "wishlist", icon: Heart, label: "Sản phẩm yêu thích" },
    { id: "addresses", icon: MapPin, label: "Địa chỉ giao hàng" },
    { id: "payment", icon: CreditCard, label: "Phương thức thanh toán" },
    { id: "settings", icon: Settings, label: "Cài đặt" },
  ];

  if (!user) return null;

  return (
    <div className="container-shop py-8 animate-fade-in">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Về trang chủ
      </Link>

      <h1 className="text-2xl font-bold mb-8">Tài khoản của tôi</h1>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-secondary rounded-xl p-6">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
              <div className="w-16 h-16 bg-foreground rounded-full flex items-center justify-center">
                <span className="text-background font-bold text-2xl">
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </span>
              </div>
              <div>
                <h3 className="font-semibold">{user.name}</h3>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>

            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                if (item.link) {
                  return (
                    <Link
                      key={item.id}
                      to={item.link}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-background hover:text-foreground transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === item.id
                        ? "bg-background text-foreground"
                        : "text-muted-foreground hover:bg-background hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Đăng xuất
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-secondary rounded-xl p-6">
            {activeTab === "profile" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Thông tin cá nhân</h2>
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="text-sm text-foreground hover:underline"
                    >
                      Chỉnh sửa
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-sm font-medium mb-2">Họ và tên</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-foreground focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-foreground focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Số điện thoại</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-foreground focus:outline-none"
                      />
                    </div>
                    <div className="flex gap-3 pt-4">
                      <button onClick={handleSave} className="btn-primary">
                        Lưu thay đổi
                      </button>
                      <button
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-2.5 border border-border rounded-full hover:bg-background transition-colors"
                      >
                        Hủy
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Họ và tên</p>
                        <p className="font-medium">{user.name || "Chưa cập nhật"}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-medium">{user.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Số điện thoại</p>
                        <p className="font-medium">{formData.phone || "Chưa cập nhật"}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "wishlist" && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Sản phẩm yêu thích</h2>
                <p className="text-muted-foreground">Bạn chưa có sản phẩm yêu thích nào.</p>
              </div>
            )}

            {activeTab === "addresses" && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Địa chỉ giao hàng</h2>
                <p className="text-muted-foreground">Bạn chưa có địa chỉ nào được lưu.</p>
                <button className="mt-4 btn-primary">Thêm địa chỉ mới</button>
              </div>
            )}

            {activeTab === "payment" && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Phương thức thanh toán</h2>
                <p className="text-muted-foreground">Bạn chưa có phương thức thanh toán nào.</p>
                <button className="mt-4 btn-primary">Thêm thẻ mới</button>
              </div>
            )}

            {activeTab === "settings" && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Cài đặt</h2>
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 bg-background rounded-lg">
                    <span>Nhận thông báo qua email</span>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </label>
                  <label className="flex items-center justify-between p-4 bg-background rounded-lg">
                    <span>Nhận tin khuyến mãi</span>
                    <input type="checkbox" className="rounded" />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
