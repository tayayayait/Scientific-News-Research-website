import { useState, FormEvent } from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Section } from "@/components/layout/Section";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newErrors: Record<string, string> = {};

    if (!formData.get("name")) newErrors.name = "이름을 입력해주세요.";
    if (!formData.get("email")) newErrors.email = "이메일을 입력해주세요.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.get("email") as string))
      newErrors.email = "올바른 이메일 형식을 입력해주세요.";
    if (!formData.get("subject")) newErrors.subject = "주제를 입력해주세요.";
    if (!formData.get("message")) newErrors.message = "내용을 입력해주세요.";
    if (!agreed) newErrors.agree = "개인정보 수집에 동의해주세요.";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    toast({
      title: "문의가 접수되었습니다",
      description: "빠른 시일 내에 답변 드리겠습니다.",
    });
    (e.target as HTMLFormElement).reset();
    setAgreed(false);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary text-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNHYtNGgtMnY0aC00djJoNHY0aDJ2LTRoNHYtMmgtNHptMC0zMFYwaC0ydjRoLTR2Mmg0djRoMnYtNGg0VjRoLTR6bS0zMCAwVjBoLTJ2NGgtNHYyaDR2NGgydi00aDRWNGgtNHpNMzYgNjR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bS0zMCAwdi00aC0ydjRoLTR2Mmg0djRoMnYtNGg0di0yaC00eiIgeDEyPSIxIiB5MTI9IjEiIG9wYWNpdHk9IjAuMDUiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] mix-blend-overlay"></div>
        <div className="relative z-10 mx-auto max-w-content px-4 py-16 md:px-6 lg:px-8 md:py-24">
          <h1 className="text-display">Contact Us</h1>
          <p className="mt-4 max-w-text text-body-lg opacity-80">
            문의 사항이 있으시면 아래 양식을 통해 연락해주세요. 빠르게 답변 드리겠습니다.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6" noValidate>
            <div className="space-y-1.5 min-h-[82px]">
              <Label htmlFor="name" className="text-body-sm text-text font-medium">이름 *</Label>
              <Input id="name" name="name" placeholder="홍길동" className={errors.name ? "border-error focus-visible:ring-error" : ""} />
              <p className="min-h-[20px] text-body-sm text-error">{errors.name ?? ""}</p>
            </div>
            <div className="space-y-1.5 min-h-[82px]">
              <Label htmlFor="email" className="text-body-sm text-text font-medium">이메일 *</Label>
              <Input id="email" name="email" type="email" placeholder="example@email.com" className={errors.email ? "border-error focus-visible:ring-error" : ""} />
              <p className="min-h-[20px] text-body-sm text-error">{errors.email ?? ""}</p>
            </div>
            <div className="space-y-1.5 min-h-[82px]">
              <Label htmlFor="subject" className="text-body-sm text-text font-medium">주제 *</Label>
              <Input id="subject" name="subject" placeholder="문의 주제를 입력해주세요" className={errors.subject ? "border-error focus-visible:ring-error" : ""} />
              <p className="min-h-[20px] text-body-sm text-error">{errors.subject ?? ""}</p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="message" className="text-body-sm text-text font-medium">내용 *</Label>
              <Textarea id="message" name="message" rows={6} placeholder="문의 내용을 입력해주세요" className={errors.message ? "border-error focus-visible:ring-error" : ""} />
              <p className="min-h-[20px] text-body-sm text-error">{errors.message ?? ""}</p>
            </div>
            <div className="space-y-1.5 pb-2">
              <div className="flex items-start gap-2">
                <Checkbox
                  id="agree"
                  checked={agreed}
                  onCheckedChange={(v) => setAgreed(v === true)}
                  className="mt-0.5"
                />
                <Label htmlFor="agree" className="text-body-sm font-normal text-text-muted leading-relaxed cursor-pointer select-none">
                  개인정보 수집 및 이용에 동의합니다.
                </Label>
              </div>
              {errors.agree && <p className="min-h-[20px] text-body-sm text-error">{errors.agree}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full sm:w-auto mt-2">
              문의 보내기
            </Button>
          </form>

          {/* Contact Info */}
          <div className="space-y-8 lg:col-span-2">
            <div className="rounded-lg border border-border p-6 bg-surface shadow-1">
              <h2 className="text-h3 text-text mb-6">연락처 정보</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-body-sm font-semibold text-text">주소</p>
                    <p className="text-body-sm text-text-muted mt-1">서울특별시 강남구 테헤란로 000, <br className="hidden sm:block md:hidden"/>00빌딩 00층</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-body-sm font-semibold text-text">이메일</p>
                    <p className="text-body-sm text-text-muted mt-1">info@globallifescience.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-body-sm font-semibold text-text">전화</p>
                    <p className="text-body-sm text-text-muted mt-1">+82-2-1234-5678</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default Contact;
