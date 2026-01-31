import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronDown, Search, MessageCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  {
    category: "Đơn hàng",
    question: "Làm thế nào để theo dõi đơn hàng của tôi?",
    answer: "Bạn có thể theo dõi đơn hàng bằng cách đăng nhập vào tài khoản và vào mục 'Đơn hàng của tôi'. Tại đây bạn sẽ thấy trạng thái và thông tin vận chuyển của đơn hàng.",
  },
  {
    category: "Đơn hàng",
    question: "Tôi có thể hủy hoặc thay đổi đơn hàng không?",
    answer: "Bạn có thể hủy đơn hàng trong vòng 30 phút sau khi đặt hàng. Sau thời gian này, đơn hàng sẽ được xử lý và không thể thay đổi. Vui lòng liên hệ hotline để được hỗ trợ.",
  },
  {
    category: "Vận chuyển",
    question: "Thời gian giao hàng là bao lâu?",
    answer: "Thời gian giao hàng tùy thuộc vào địa chỉ nhận hàng: Nội thành HCM và Hà Nội: 1-2 ngày. Các tỉnh thành khác: 3-5 ngày làm việc. Vùng sâu vùng xa: 5-7 ngày làm việc.",
  },
  {
    category: "Vận chuyển",
    question: "Phí vận chuyển được tính như thế nào?",
    answer: "Miễn phí vận chuyển cho đơn hàng từ €500. Đơn hàng dưới €500 sẽ chịu phí vận chuyển €30 cho toàn quốc.",
  },
  {
    category: "Thanh toán",
    question: "Các phương thức thanh toán được chấp nhận?",
    answer: "Chúng tôi chấp nhận: Thanh toán khi nhận hàng (COD), Ví MoMo, PayPal, Thẻ tín dụng/ghi nợ (Visa, Mastercard, JCB).",
  },
  {
    category: "Thanh toán",
    question: "Thanh toán online có an toàn không?",
    answer: "Tuyệt đối an toàn! Chúng tôi sử dụng cổng thanh toán được mã hóa SSL 256-bit và tuân thủ các tiêu chuẩn bảo mật quốc tế PCI DSS.",
  },
  {
    category: "Đổi trả",
    question: "Chính sách đổi trả như thế nào?",
    answer: "Bạn có thể đổi trả sản phẩm trong vòng 30 ngày kể từ ngày nhận hàng. Sản phẩm phải còn nguyên tem mác, chưa qua sử dụng. Chi phí vận chuyển đổi trả do khách hàng chịu, trừ trường hợp lỗi từ phía chúng tôi.",
  },
  {
    category: "Đổi trả",
    question: "Làm thế nào để yêu cầu đổi trả?",
    answer: "Để yêu cầu đổi trả, vui lòng liên hệ qua hotline hoặc email với mã đơn hàng và lý do đổi trả. Chúng tôi sẽ hướng dẫn bạn các bước tiếp theo.",
  },
  {
    category: "Sản phẩm",
    question: "Làm sao để chọn đúng size?",
    answer: "Mỗi sản phẩm đều có bảng size chi tiết. Bạn có thể tham khảo bảng size tại trang chi tiết sản phẩm. Nếu còn phân vân, hãy liên hệ với chúng tôi để được tư vấn.",
  },
  {
    category: "Sản phẩm",
    question: "Sản phẩm có được bảo hành không?",
    answer: "Tất cả sản phẩm được bảo hành 6 tháng cho các lỗi do nhà sản xuất như: đường chỉ bung, khóa kéo hỏng, vải bị phai màu bất thường.",
  },
  {
    category: "Tài khoản",
    question: "Làm thế nào để tạo tài khoản?",
    answer: "Bạn có thể tạo tài khoản bằng cách nhấn vào nút 'Đăng ký' và điền thông tin cần thiết. Bạn cũng có thể đăng ký nhanh bằng Google hoặc Facebook.",
  },
  {
    category: "Tài khoản",
    question: "Tôi quên mật khẩu, phải làm sao?",
    answer: "Nhấn vào 'Quên mật khẩu' tại trang đăng nhập, nhập email của bạn và chúng tôi sẽ gửi link đặt lại mật khẩu.",
  },
];

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [openItems, setOpenItems] = useState<number[]>([]);

  const categories = ["all", ...Array.from(new Set(faqData.map((faq) => faq.category)))];

  const filteredFAQs = faqData.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="bg-secondary py-16">
        <div className="container-shop">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Về trang chủ
          </Link>

          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Câu hỏi thường gặp</h1>
            <p className="text-muted-foreground mb-8">
              Tìm câu trả lời cho các câu hỏi phổ biến về đơn hàng, vận chuyển, thanh toán và nhiều hơn nữa.
            </p>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tìm kiếm câu hỏi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-full bg-background border border-border focus:border-foreground focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-shop py-12">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                activeCategory === cat
                  ? "bg-foreground text-background"
                  : "bg-secondary hover:bg-secondary/80"
              }`}
            >
              {cat === "all" ? "Tất cả" : cat}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Không tìm thấy câu hỏi phù hợp. Vui lòng thử từ khóa khác.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFAQs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-secondary rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-medium pr-4">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        openItems.includes(index) ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openItems.includes(index) && (
                    <div className="px-5 pb-5 pt-0">
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <div className="max-w-3xl mx-auto mt-16 bg-secondary rounded-2xl p-8 text-center">
          <MessageCircle className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Vẫn còn thắc mắc?</h2>
          <p className="text-muted-foreground mb-6">
            Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giúp đỡ bạn.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@novawear.com"
              className="btn-primary inline-block"
            >
              Gửi email
            </a>
            <a
              href="tel:1900123456"
              className="px-6 py-2.5 border border-border rounded-full hover:bg-background transition-colors"
            >
              Gọi 1900 123 456
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
