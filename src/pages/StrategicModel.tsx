import { FlaskConical, Globe, TrendingUp, ArrowRight, Microscope, Pill, HeartPulse } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Card, CardContent } from "@/components/ui/card";

const STRATEGIES = [
  {
    icon: FlaskConical,
    title: "신약 개발 파이프라인",
    description: "First-in-class 및 Best-in-class 신약 후보물질의 발굴부터 전임상, 임상시험까지 체계적으로 관리합니다.",
    details: ["타겟 발굴 및 검증", "리드 최적화", "전임상 개발", "글로벌 임상 시험"],
  },
  {
    icon: Globe,
    title: "글로벌 사업 개발",
    description: "전 세계 주요 시장에서의 라이선싱, 공동개발, 기술이전을 통해 파이프라인의 가치를 극대화합니다.",
    details: ["라이선스-인/아웃", "공동 연구개발", "지역별 상업화 전략", "규제 전략 지원"],
  },
  {
    icon: TrendingUp,
    title: "투자 및 포트폴리오 관리",
    description: "생명과학 분야의 유망 기업 및 기술에 대한 전략적 투자와 포트폴리오를 관리합니다.",
    details: ["시드~시리즈 투자", "기술 실사 및 평가", "포트폴리오 시너지", "EXIT 전략"],
  },
];

const PROCESS_STEPS = [
  { icon: Microscope, label: "연구 & 발굴", desc: "유망 기술 및 파이프라인 탐색" },
  { icon: FlaskConical, label: "검증 & 개발", desc: "과학적 검증과 최적화" },
  { icon: Pill, label: "임상 & 허가", desc: "글로벌 임상시험 및 규제 대응" },
  { icon: HeartPulse, label: "상업화 & 성장", desc: "시장 진출과 가치 극대화" },
];

const StrategicModel = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary text-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNHYtNGgtMnY0aC00djJoNHY0aDJ2LTRoNHYtMmgtNHptMC0zMFYwaC0ydjRoLTR2Mmg0djRoMnYtNGg0VjRoLTR6bS0zMCAwVjBoLTJ2NGgtNHYyaDR2NGgydi00aDRWNGgtNHpNMzYgNjR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bS0zMCAwdi00aC0ydjRoLTR2Mmg0djRoMnYtNGg0di0yaC00eiIgeDEyPSIxIiB5MTI9IjEiIG9wYWNpdHk9IjAuMDUiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')] mix-blend-overlay"></div>
        <div className="relative z-10 mx-auto max-w-content px-4 py-16 md:px-6 lg:px-8 md:py-24">
          <h1 className="text-display">Strategic Model</h1>
          <p className="mt-4 max-w-text text-body-lg opacity-80">
            과학적 혁신과 전략적 파트너십을 결합한 통합 플랫폼 모델로, 생명과학 가치 사슬 전반에서 지속 가능한 성장을 창출합니다.
          </p>
        </div>
      </section>

      {/* Strategy Cards */}
      <Section>
        <SectionHeader
          title="핵심 전략 영역"
          subtitle="세 가지 전략 축을 중심으로 글로벌 생명과학 시장에서 차별화된 가치를 제공합니다."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STRATEGIES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Card key={i} className="flex flex-col transition-shadow hover:shadow-2 cursor-pointer relative overflow-hidden group">
                <CardContent className="flex flex-1 flex-col p-6 relative z-10">
                  <Icon className="h-8 w-8 text-primary transition-transform duration-slow group-hover:scale-110" />
                  <h3 className="text-h3 text-text mt-4">{s.title}</h3>
                  <p className="mt-2 flex-1 text-body text-text-muted">{s.description}</p>
                  <ul className="mt-4 space-y-2">
                    {s.details.map((d, j) => (
                      <li key={j} className="flex items-center gap-2 text-body-sm text-text-muted">
                        <ArrowRight className="h-3 w-3 text-primary" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Business Process Flow */}
      <Section className="bg-bg-subtle">
        <SectionHeader
          title="비즈니스 프로세스"
          subtitle="발굴에서 상업화까지, 체계적인 프로세스를 통해 혁신을 실현합니다."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-surface shadow-2">
                  <Icon className="h-7 w-7" />
                </div>
                <h4 className="mt-4 text-h4 text-text">{step.label}</h4>
                <p className="mt-2 text-body-sm text-text-muted">{step.desc}</p>
                {i < PROCESS_STEPS.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-6 hidden h-5 w-5 text-text-subtle lg:block" />
                )}
              </div>
            );
          })}
        </div>
      </Section>
    </Layout>
  );
};

export default StrategicModel;
