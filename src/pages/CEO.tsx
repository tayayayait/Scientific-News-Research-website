import { Quote } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/layout/Section";

const CEO = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-content px-4 py-16 md:px-8 md:py-24">
          <h1 className="text-display">CEO Message</h1>
          <p className="mt-4 max-w-text text-body-lg opacity-80">
            대표이사 인사말
          </p>
        </div>
      </section>

      {/* Profile */}
      <Section>
        <div className="flex flex-col items-start gap-10 md:flex-row">
          {/* Photo placeholder */}
          <div className="flex h-64 w-48 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
            <span className="text-sm">CEO 사진</span>
          </div>
          <div>
            <h2 className="text-headline">홍길동</h2>
            <p className="mt-1 text-body-lg text-muted-foreground">대표이사 / CEO</p>
            <p className="mt-4 max-w-text text-body text-muted-foreground leading-relaxed">
              서울대학교 약학대학을 졸업하고, 미국 하버드 의과대학에서 박사학위를 취득했습니다.
              글로벌 제약사에서 20년 이상의 신약 개발 경험을 보유하고 있으며,
              다수의 신약을 글로벌 시장에 출시한 바 있습니다.
            </p>
          </div>
        </div>
      </Section>

      {/* Message */}
      <Section className="bg-secondary">
        <div className="mx-auto max-w-text">
          <Quote className="h-10 w-10 text-primary opacity-30" />
          <div className="mt-6 space-y-6 text-body text-foreground leading-relaxed">
            <p>
              존경하는 고객, 파트너, 그리고 이해관계자 여러분께 인사드립니다.
            </p>
            <p>
              글로벌 생명과학 플랫폼은 '과학을 통한 인류 건강 증진'이라는 확고한 비전 아래,
              혁신적인 신약 개발과 전략적 파트너십을 통해 생명과학 산업의 미래를 만들어가고 있습니다.
            </p>
            <p>
              우리는 단순히 약을 개발하는 것이 아니라, 환자의 삶의 질을 근본적으로 개선하는 솔루션을 만들고자 합니다.
              이를 위해 세계 최고 수준의 연구 역량과 글로벌 네트워크를 구축하여,
              미충족 의료 수요를 해결하는 데 모든 역량을 집중하고 있습니다.
            </p>
            <p>
              특히, 오픈 이노베이션과 전략적 협업을 통해 혁신의 속도를 높이고,
              파트너와의 상호 성장을 추구하는 것이 우리의 핵심 철학입니다.
              함께 만들어가는 미래가 더 큰 가치를 창출한다고 믿기 때문입니다.
            </p>
            <p>
              글로벌 생명과학 플랫폼과 함께해주시는 모든 분들께 깊은 감사를 드리며,
              앞으로도 변함없는 관심과 성원을 부탁드립니다.
            </p>
            <p className="font-semibold">
              감사합니다.<br />
              대표이사 홍길동
            </p>
          </div>
        </div>
      </Section>

      {/* Vision */}
      <Section>
        <SectionHeader
          title="비전 & 리더십 철학"
          subtitle="과학적 탁월성, 윤리적 경영, 그리고 사람 중심의 리더십으로 지속 가능한 혁신을 이끕니다."
        />
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { title: "과학적 탁월성", desc: "세계 최고 수준의 연구 역량을 바탕으로 미충족 의료 수요를 해결합니다." },
            { title: "윤리적 경영", desc: "투명하고 책임감 있는 경영으로 모든 이해관계자의 신뢰를 얻습니다." },
            { title: "사람 중심 리더십", desc: "구성원의 성장이 곧 기업의 성장이라는 신념 아래, 인재를 존중하고 육성합니다." },
          ].map((v, i) => (
            <div key={i} className="rounded-lg border border-border p-6">
              <h3 className="text-title">{v.title}</h3>
              <p className="mt-2 text-body text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </Layout>
  );
};

export default CEO;
