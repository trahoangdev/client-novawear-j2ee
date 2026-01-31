import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Truck, Shield, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

type Step = "shipping" | "payment" | "review";

const Checkout = () => {
  const { items, selectedItems, totalPrice, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState<Step>("shipping");
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    district: "",
    note: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<"cod" | "momo" | "paypal" | "card">("cod");

  const selectedCartItems = items.filter((item) => selectedItems.includes(item.id));
  const shippingFee = totalPrice > 500 ? 0 : 30;
  const finalTotal = totalPrice + shippingFee;

  const steps = [
    { id: "shipping", label: "Giao hàng", icon: Truck },
    { id: "payment", label: "Thanh toán", icon: CreditCard },
    { id: "review", label: "Xác nhận", icon: Check },
  ];

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.address || !shippingInfo.city) {
      toast({
        title: "Lỗi",
        description: "Vui lòng điền đầy đủ thông tin giao hàng",
        variant: "destructive",
      });
      return;
    }
    setCurrentStep("payment");
  };

  const handlePaymentSubmit = () => {
    setCurrentStep("review");
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Mock order processing
    setTimeout(() => {
      clearCart();
      toast({
        title: "Đặt hàng thành công!",
        description: "Cảm ơn bạn đã mua hàng. Chúng tôi sẽ liên hệ sớm.",
      });
      navigate("/orders");
      setIsProcessing(false);
    }, 2000);
  };

  if (selectedCartItems.length === 0) {
    return (
      <div className="container-shop py-16 text-center animate-fade-in">
        <h1 className="text-2xl font-bold mb-4">Không có sản phẩm để thanh toán</h1>
        <p className="text-muted-foreground mb-8">Vui lòng chọn sản phẩm từ giỏ hàng</p>
        <Link to="/cart" className="btn-primary inline-block">
          Về giỏ hàng
        </Link>
      </div>
    );
  }

  return (
    <div className="container-shop py-8 animate-fade-in">
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Giỏ hàng
      </Link>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = step.id === currentStep;
          const isPast = steps.findIndex((s) => s.id === currentStep) > index;
          
          return (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                  isActive
                    ? "bg-foreground text-background"
                    : isPast
                    ? "bg-green-100 text-green-800"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium hidden sm:inline">{step.label}</span>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-8 h-0.5 mx-2 ${isPast ? "bg-green-500" : "bg-border"}`} />
              )}
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {currentStep === "shipping" && (
            <form onSubmit={handleShippingSubmit} className="bg-secondary rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-6">Thông tin giao hàng</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    Họ và tên <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={shippingInfo.fullName}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                    placeholder="Nguyễn Văn A"
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-foreground focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Số điện thoại <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="tel"
                    value={shippingInfo.phone}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                    placeholder="0901234567"
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-foreground focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={shippingInfo.email}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-foreground focus:outline-none"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    Địa chỉ <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                    placeholder="Số nhà, tên đường"
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-foreground focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Tỉnh/Thành phố <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                    placeholder="Hồ Chí Minh"
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-foreground focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Quận/Huyện</label>
                  <input
                    type="text"
                    value={shippingInfo.district}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, district: e.target.value })}
                    placeholder="Quận 1"
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-foreground focus:outline-none"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Ghi chú</label>
                  <textarea
                    value={shippingInfo.note}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, note: e.target.value })}
                    placeholder="Ghi chú cho đơn hàng..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-foreground focus:outline-none resize-none"
                  />
                </div>
              </div>
              
              <button type="submit" className="mt-6 btn-primary w-full py-3">
                Tiếp tục
              </button>
            </form>
          )}

          {currentStep === "payment" && (
            <div className="bg-secondary rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-6">Phương thức thanh toán</h2>
              
              <div className="space-y-3">
                {[
                  { id: "cod", label: "Thanh toán khi nhận hàng (COD)", desc: "Thanh toán bằng tiền mặt khi nhận hàng" },
                  { id: "momo", label: "Ví MoMo", desc: "Thanh toán qua ví điện tử MoMo" },
                  { id: "paypal", label: "PayPal", desc: "Thanh toán qua PayPal" },
                  { id: "card", label: "Thẻ tín dụng/Ghi nợ", desc: "Visa, Mastercard, JCB" },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-start gap-4 p-4 rounded-lg cursor-pointer transition-colors ${
                      paymentMethod === method.id
                        ? "bg-foreground/5 border-2 border-foreground"
                        : "bg-background border-2 border-transparent hover:border-border"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id as typeof paymentMethod)}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-medium">{method.label}</p>
                      <p className="text-sm text-muted-foreground">{method.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setCurrentStep("shipping")}
                  className="flex-1 px-6 py-3 border border-border rounded-full hover:bg-background transition-colors"
                >
                  Quay lại
                </button>
                <button onClick={handlePaymentSubmit} className="flex-1 btn-primary py-3">
                  Tiếp tục
                </button>
              </div>
            </div>
          )}

          {currentStep === "review" && (
            <div className="bg-secondary rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-6">Xác nhận đơn hàng</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3">Thông tin giao hàng</h3>
                  <div className="bg-background rounded-lg p-4">
                    <p className="font-medium">{shippingInfo.fullName}</p>
                    <p className="text-sm text-muted-foreground">{shippingInfo.phone}</p>
                    <p className="text-sm text-muted-foreground">
                      {shippingInfo.address}, {shippingInfo.district}, {shippingInfo.city}
                    </p>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Phương thức thanh toán</h3>
                  <div className="bg-background rounded-lg p-4">
                    <p className="font-medium">
                      {paymentMethod === "cod" && "Thanh toán khi nhận hàng"}
                      {paymentMethod === "momo" && "Ví MoMo"}
                      {paymentMethod === "paypal" && "PayPal"}
                      {paymentMethod === "card" && "Thẻ tín dụng/Ghi nợ"}
                    </p>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Sản phẩm ({selectedCartItems.length})</h3>
                  <div className="space-y-3">
                    {selectedCartItems.map((item) => (
                      <div key={item.id} className="flex gap-4 bg-background rounded-lg p-4">
                        <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.selectedSize && `Size: ${item.selectedSize} • `}
                            Số lượng: {item.quantity}
                          </p>
                        </div>
                        <p className="font-medium">€ {(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setCurrentStep("payment")}
                  className="flex-1 px-6 py-3 border border-border rounded-full hover:bg-background transition-colors"
                >
                  Quay lại
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="flex-1 btn-primary py-3 disabled:opacity-50"
                >
                  {isProcessing ? "Đang xử lý..." : "Đặt hàng"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-secondary rounded-xl p-6 sticky top-24">
            <h2 className="font-semibold text-lg mb-4">Tóm tắt đơn hàng</h2>
            
            <div className="space-y-3 mb-6">
              {selectedCartItems.slice(0, 3).map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">x{item.quantity}</p>
                  </div>
                  <p className="text-sm font-medium">€ {item.price * item.quantity}</p>
                </div>
              ))}
              {selectedCartItems.length > 3 && (
                <p className="text-sm text-muted-foreground text-center">
                  +{selectedCartItems.length - 3} sản phẩm khác
                </p>
              )}
            </div>
            
            <div className="space-y-2 py-4 border-t border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tạm tính</span>
                <span>€ {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Phí vận chuyển</span>
                <span>{shippingFee === 0 ? "Miễn phí" : `€ ${shippingFee}`}</span>
              </div>
            </div>
            
            <div className="flex justify-between pt-4 border-t border-border">
              <span className="font-semibold">Tổng cộng</span>
              <span className="font-bold text-xl">€ {finalTotal.toLocaleString()}</span>
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span>Thanh toán an toàn & bảo mật</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Truck className="w-4 h-4" />
                <span>Miễn phí ship cho đơn trên €500</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
