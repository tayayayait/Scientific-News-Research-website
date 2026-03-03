import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-primary/20 bg-primary text-white">
      <div className="mx-auto max-w-content px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider opacity-70">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/ceo" className="opacity-80 transition-opacity hover:opacity-100 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm">CEO 인사말</Link></li>
              <li><Link to="/strategic-model" className="opacity-80 transition-opacity hover:opacity-100 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm">전략 모델</Link></li>
              <li><Link to="/partnerships" className="opacity-80 transition-opacity hover:opacity-100 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm">파트너십</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider opacity-70">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="opacity-80">신약 개발</span></li>
              <li><span className="opacity-80">바이오 컨설팅</span></li>
              <li><span className="opacity-80">기술 이전</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider opacity-70">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="opacity-80">info@globallifescience.com</span></li>
              <li><span className="opacity-80">+82-2-1234-5678</span></li>
              <li><Link to="/contact" className="opacity-80 transition-opacity hover:opacity-100 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm">문의하기</Link></li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider opacity-70">Address</h3>
            <p className="text-sm leading-relaxed opacity-80">
              서울특별시 강남구<br />
              테헤란로 000, 00빌딩 00층
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/20 pt-6 text-center text-xs opacity-60">
          <p>© {new Date().getFullYear()} Global Life Science Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
