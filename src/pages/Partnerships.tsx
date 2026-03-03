import { Building2, FlaskConical, GraduationCap, Stethoscope } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/card";

const PARTNERS = [
  { name: "PharmaCorp Global", category: "글로벌 제약사" },
  { name: "BioGen Research", category: "바이오텍" },
  { name: "MedTech Solutions", category: "의료기기" },
  { name: "Seoul National University", category: "연구기관" },
  { name: "European Life Sciences", category: "글로벌 제약사" },
  { name: "Pacific Bio Ventures", category: "투자사" },
  { name: "Asia Health Partners", category: "헬스케어" },
  { name: "Nordic Pharma Alliance", category: "글로벌 제약사" },
];

const RESULTS = [
  { icon: Building2, label: "글로벌 파트너사", value: "30+" },
  { icon: FlaskConical, label: "공동 연구 프로젝트", value: "50+" },
  { icon: GraduationCap, label: "학술 협력 기관", value: "15+" },
  { icon: Stethoscope, label: "임상 협력 병원", value: "20+" },
];

const Partnerships = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary text-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNHYtNGgtMnY0aC00djJoNHY0aDJ2LTRoNHYtMmgtNHptMC0zMFYwaC0ydjRoLTR2Mmg0djRoMnYtNGg0VjRoLTR6bS0zMCAwVjBoLTJ2NGgtNHYyaDR2NGgydi00aDRWNGgtNHpNMzYgNjR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bS0zMCAwdi00aC0ydjRoLTR2Mmg0djRoMnYtNGg0di0yaC00eiIgeDEyPSIxIiB5MTI9IjEiIG9wYWNpdHk9IjAuMDUiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] mix-blend-overlay"></div>
        <div className="relative z-10 mx-auto max-w-content px-4 py-16 md:px-6 lg:px-8 md:py-24">
          <h1 className="text-display">Partnerships</h1>
          <p className="mt-4 max-w-text text-body-lg opacity-80">
            상호 신뢰와 공동의 비전을 기반으로, 글로벌 파트너들과 함께 생명과학의 새로운 가능성을 열어갑니다.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <Section>
        <SectionHeader
          title="파트너십 철학"
          subtitle="진정한 파트너십은 서로의 강점을 결합하여 개별적으로는 달성할 수 없는 혁신을 이루는 것입니다. 우리는 투명한 소통과 장기적 관점에서의 가치 창출을 추구합니다."
        />
      </Section>

      {/* Partner Grid */}
      <Section className="bg-bg-subtle">
        <SectionHeader title="주요 파트너" subtitle="전 세계 유수의 기관들과 전략적 협력을 이어가고 있습니다." />
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {PARTNERS.map((p, i) => (
            <Card key={i} className="text-center group transition-shadow hover:shadow-2 cursor-pointer">
              <CardContent className="flex min-h-[96px] flex-col items-center justify-center p-4">
                <span className="text-body-sm font-semibold text-text group-hover:text-primary transition-colors">{p.name}</span>
                <span className="mt-1 text-caption text-text-subtle">{p.category}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Results */}
      <Section>
        <SectionHeader title="협력 성과" />
        <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">
          {RESULTS.map((r, i) => {
            const Icon = r.icon;
            return (
              <div key={i} className="text-center">
                <Icon className="mx-auto h-8 w-8 text-primary" />
                <p className="mt-3 text-h2 text-text">{r.value}</p>
                <p className="mt-1 text-body-sm text-text-muted">{r.label}</p>
              </div>
            );
          })}
        </div>
      </Section>
    </Layout>
  );
};

export default Partnerships;
