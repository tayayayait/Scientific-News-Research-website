import { Link } from "react-router-dom";
import { ArrowRight, FlaskConical, Globe, Handshake, TrendingUp, Network, BarChart3, Shield, Users, Activity } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section (AI Digital Style: White Base + Giant Typography) */}
      <section className="relative flex min-h-[calc(100vh-72px)] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white via-white to-[var(--color-bg-hero)] text-primary">
        {/* Geometric background pattern (CSS abstraction) */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.06] overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full border-[120px] border-primary" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full border-[80px] border-primary" />
          <div className="absolute top-[20%] right-[10%] w-[20vw] h-[20vw] rounded-full border-[40px] border-primary blur-3xl opacity-20" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-content flex-col items-center px-4 py-16 text-center md:px-8">
          <h1 className="text-hero animate-fade-in-up">
            WE ARE <br className="md:hidden" />
            <span className="text-primary hover:text-focus transition-colors">LIFE SCIENCE</span>
          </h1>
          
          <p className="mt-8 max-w-[800px] text-body-lg text-primary/80 animate-fade-in-up md:text-h4 font-medium [animation-delay:200ms]">
            글로벌 파트너십과 혁신적인 기술력으로 <br className="hidden md:block" />
            인류의 건강과 지속 가능한 미래를 선도하는 생명과학 플랫폼
          </p>
          
          <div className="mt-12 flex flex-wrap justify-center gap-4 animate-fade-in-up [animation-delay:400ms]">
            <Button asChild size="lg" className="h-14 px-8 text-btn text-white shadow-2 hover:shadow-3 transition-all rounded-pill">
              <Link to="/strategic-model">전략 모델 알아보기 <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-14 px-8 text-btn rounded-pill border-border-strong hover:bg-bg-subtle">
              <Link to="/contact">문의하기</Link>
            </Button>
          </div>

          {/* Hero Partner Logos Row */}
          <div className="mt-20 flex w-full flex-col items-center justify-center gap-6 border-t border-border-strong pt-12 animate-fade-in opacity-70 [animation-delay:600ms]">
            <p className="text-caption font-semibold tracking-wider text-text-muted uppercase">Trusted by Global Leaders</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 grayscale">
              {/* Mock logos using text or lucide icons for now */}
              <div className="flex items-center gap-2 font-bold text-h4"><FlaskConical className="h-6 w-6" /> BioGenX</div>
              <div className="flex items-center gap-2 font-bold text-h4"><Globe className="h-6 w-6" /> GlobalPharma</div>
              <div className="flex items-center gap-2 font-bold text-h4"><Activity className="h-6 w-6" /> MediCorp</div>
              <div className="flex items-center gap-2 font-bold text-h4 hidden md:flex"><Network className="h-6 w-6" /> NeuroCell</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Introduction Section */}
      <Section className="bg-bg-subtle py-16 md:py-32">
        <div className="mb-12 max-w-text">
          <h2 className="text-display text-primary">미래를 여는 혁신</h2>
          <p className="mt-4 text-body-lg text-text-muted">
            우리는 과학적 근거와 글로벌 네트워크를 기반으로, 데이터 기반의 신약 개발과 투명한 기술 라이선싱을 제공합니다.
          </p>
        </div>

        {/* 2 Row x 3 Col (lg:grid-cols-6) Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          
          {/* 1. Mission (Large Card) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface p-6 md:p-10 shadow-1 transition-all hover:-translate-y-1 hover:shadow-2">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md bg-primary-subtle text-primary">
                <Network className="h-6 w-6" />
              </div>
              <h3 className="text-h2">핵심 미션과 비전</h3>
              <p className="mt-4 text-body-lg text-text-muted">
                첨단 바이오 기술의 집약체로서 전 세계 연구 데이터와 자본을 유기적으로 연결하고, 가치 있는 생명과학 솔루션을 창출합니다. 지속 가능한 연구 생태계 조성이 우리의 목표입니다.
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
              <span className="text-btn text-primary font-bold">Innovation & Trust</span>
              <ArrowRight className="h-5 w-5 text-primary opacity-50" />
            </div>
          </div>

          {/* 2. Strategy (Large Card) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface p-6 md:p-10 shadow-1 transition-all hover:-translate-y-1 hover:shadow-2">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md bg-primary-subtle text-primary">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-h2">전략 모델</h3>
              <p className="mt-4 text-body-md text-text-muted">
                초기 물질 탐색부터 상용화에 이르는 Full-cycle 플랫폼을 운영합니다.
              </p>
              
              {/* Graphic Element */}
              <div className="mt-6 flex h-32 w-full items-end justify-between gap-2 overflow-hidden rounded-md bg-bg-subtle p-4">
                {[40, 60, 30, 80, 55, 90, 70].map((h, i) => (
                  <div key={i} className="w-full rounded-t-sm bg-primary/20 transition-all hover:bg-primary" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="mt-6">
              <Link to="/strategic-model" className="text-link font-semibold inline-flex items-center">
                전략 보기 <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* 3. Partnerships (Small Card) */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2 flex flex-col justify-between rounded-lg border border-border bg-surface p-6 shadow-1 transition-all hover:-translate-y-1 hover:shadow-2">
            <div>
              <Handshake className="mb-4 h-8 w-8 text-primary" />
              <h3 className="text-h3">Global Partners</h3>
              <p className="mt-2 text-body-sm text-text-muted">다양한 기관과의 협력</p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 opacity-70 grayscale">
              <div className="flex h-12 items-center justify-center rounded border border-border bg-bg-subtle text-caption font-bold">Pfizer</div>
              <div className="flex h-12 items-center justify-center rounded border border-border bg-bg-subtle text-caption font-bold">Novartis</div>
              <div className="flex h-12 items-center justify-center rounded border border-border bg-bg-subtle text-caption font-bold">Merck</div>
              <div className="flex h-12 items-center justify-center rounded border border-border bg-bg-subtle text-caption font-bold">Sanofi</div>
            </div>
          </div>

          {/* 4. Research Data (Small Card) */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2 flex flex-col justify-between rounded-lg border border-border bg-surface p-6 shadow-1 transition-all hover:-translate-y-1 hover:shadow-2">
            <div>
              <Activity className="mb-4 h-8 w-8 text-primary" />
              <h3 className="text-h3">R&D Impact</h3>
              <p className="mt-2 text-body-sm text-text-muted">파이프라인 진행률</p>
            </div>
            <div className="mt-6 flex flex-col items-center justify-center py-4">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-[6px] border-primary-subtle border-t-primary">
                <span className="text-h3 font-bold text-primary">87%</span>
              </div>
              <p className="mt-4 text-caption font-semibold text-text-muted">임상 2상 진입률</p>
            </div>
          </div>

          {/* 5. CEO / Trust (Small Card) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 flex flex-col justify-between rounded-lg border border-border bg-surface p-6 shadow-1 transition-all hover:-translate-y-1 hover:shadow-2">
            <div>
              <Shield className="mb-4 h-8 w-8 text-primary" />
              <h3 className="text-h3">Radical Transparency</h3>
              <p className="mt-2 text-body-sm text-text-muted">책임감 있는 투명성 추구</p>
            </div>
            <div className="mt-6 rounded-md bg-primary-subtle p-4">
              <p className="text-body-sm italic text-primary">
                "우리는 데이터의 투명성이 곧 윤리이자 최고의 효율임을 믿습니다. 모든 성과와 실패를 자산으로 만듭니다."
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-surface">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-caption font-bold text-primary">Dr. Sarah Kim</p>
                  <p className="text-[10px] text-primary/70">Chief Executive Officer</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </Section>

      {/* CTA Bottom Line */}
      <section className="bg-primary text-white">
        <div className="mx-auto flex max-w-content flex-col items-center px-4 py-20 text-center md:px-8">
          <h2 className="text-display">넥스트 스테이지를 향해</h2>
          <p className="mt-6 max-w-text text-body-lg text-white/80">
            당신의 혁신적인 아이디어 또는 물질이 글로벌 상용화에 도달할 수 있도록 플랫폼이 함께합니다.
          </p>
          <Button asChild size="lg" className="mt-10 h-14 rounded-pill bg-white px-8 text-btn text-primary hover:bg-slate-100">
            <Link to="/contact">협력 논의 시작하기</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
