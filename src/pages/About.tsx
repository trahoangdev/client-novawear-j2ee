import { Link } from "react-router-dom";
import { ArrowLeft, Award, Users, Globe, Heart } from "lucide-react";

const About = () => {
  const stats = [
    { number: "50K+", label: "Khách hàng hài lòng" },
    { number: "200+", label: "Sản phẩm chất lượng" },
    { number: "15+", label: "Quốc gia phục vụ" },
    { number: "5+", label: "Năm kinh nghiệm" },
  ];

  const values = [
    {
      icon: Award,
      title: "Chất lượng hàng đầu",
      description: "Chúng tôi cam kết mang đến những sản phẩm chất lượng cao nhất, được tuyển chọn kỹ lưỡng từ các thương hiệu uy tín.",
    },
    {
      icon: Users,
      title: "Khách hàng là trọng tâm",
      description: "Mọi quyết định của chúng tôi đều hướng đến việc mang lại trải nghiệm tốt nhất cho khách hàng.",
    },
    {
      icon: Globe,
      title: "Bền vững & Có trách nhiệm",
      description: "Chúng tôi cam kết với thời trang bền vững, sử dụng vật liệu thân thiện với môi trường.",
    },
    {
      icon: Heart,
      title: "Đam mê & Sáng tạo",
      description: "Đội ngũ của chúng tôi luôn đam mê và không ngừng sáng tạo để mang đến những xu hướng mới nhất.",
    },
  ];

  const team = [
    { name: "Nguyễn Văn A", role: "Founder & CEO", image: "/placeholder.svg" },
    { name: "Trần Thị B", role: "Head of Design", image: "/placeholder.svg" },
    { name: "Lê Văn C", role: "Marketing Director", image: "/placeholder.svg" },
    { name: "Phạm Thị D", role: "Customer Success", image: "/placeholder.svg" },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="bg-secondary py-16 md:py-24">
        <div className="container-shop">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Về trang chủ
          </Link>

          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Chúng tôi tin vào thời trang<br />
              <span className="text-muted-foreground">đơn giản nhưng tinh tế</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Novawear được thành lập với sứ mệnh mang đến những sản phẩm thời trang chất lượng cao, 
              thiết kế tối giản nhưng đầy phong cách cho người tiêu dùng Việt Nam và quốc tế.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container-shop py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Story */}
      <div className="bg-secondary py-16">
        <div className="container-shop">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Câu chuyện của chúng tôi</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Novawear ra đời từ niềm đam mê với thời trang và mong muốn mang đến những sản phẩm 
                  chất lượng với giá cả hợp lý cho mọi người.
                </p>
                <p>
                  Bắt đầu từ một cửa hàng nhỏ vào năm 2019, chúng tôi đã không ngừng phát triển 
                  và mở rộng để trở thành một trong những thương hiệu thời trang được yêu thích nhất.
                </p>
                <p>
                  Triết lý thiết kế của chúng tôi là "Less is More" - ít hơn nhưng tinh tế hơn. 
                  Mỗi sản phẩm đều được chăm chút từ chất liệu đến đường may, 
                  đảm bảo mang đến sự thoải mái và phong cách cho người mặc.
                </p>
              </div>
            </div>
            <div className="aspect-square bg-muted rounded-2xl">
              <img 
                src="/placeholder.svg" 
                alt="Our story" 
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="container-shop py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Giá trị cốt lõi</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, i) => {
            const Icon = value.icon;
            return (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Team */}
      <div className="bg-secondary py-16">
        <div className="container-shop">
          <h2 className="text-3xl font-bold text-center mb-12">Đội ngũ của chúng tôi</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <div key={i} className="text-center">
                <div className="aspect-square bg-muted rounded-2xl mb-4 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="container-shop py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Sẵn sàng khám phá?</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Khám phá bộ sưu tập mới nhất của chúng tôi và tìm phong cách phù hợp với bạn.
        </p>
        <Link to="/products" className="btn-primary inline-block">
          Xem sản phẩm
        </Link>
      </div>
    </div>
  );
};

export default About;
