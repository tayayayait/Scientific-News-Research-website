# XML 예시: UI/UX 구현 상세서 구조

```xml
<?xml version="1.0" encoding="utf-8"?>
<uiUxSpec title="UI/UX 구현 상세서 (글로벌 생명과학 플랫폼 대표 웹사이트)" lang="ko" source="상세서.md">
  <section id="0" title="범위 및 공통 원칙" level="2" raw="0. 범위 및 공통 원칙">
    <table order="1">
      <columns>
        <column key="item">항목</column>
        <column key="value">값(HEX·px·ms)</column>
        <column key="usage">사용처</column>
        <column key="rule">규칙</column>
      </columns>
      <rows>
        <row index="1">
          <item>톤앤매너</item>
          <value>White base + Deep Navy point</value>
          <usage>전체</usage>
          <rule>배경은 `#FFFFFF` 중심. 포인트는 `#0B1F3B`(딥 네이비)로 제한.</rule>
        </row>
        <row index="2">
          <item>정보 구조</item>
          <value>메시지 중심(전략/파트너십/신뢰)</value>
          <usage>Home/Strategic Model/Partnerships/CEO/Contact</usage>
          <rule>카드 나열형(쇼핑몰형) UI 금지. 섹션 제목과 본문 계층을 먼저 설계하고 컴포넌트는 그 다음 적용.</rule>
        </row>
        <row index="3">
          <item>그래픽 사용</item>
          <value>절제(추상 패턴 5~10% 불투명도)</value>
          <usage>Hero 배경, 섹션 디바이더</usage>
          <rule>DNA/세포/과도한 바이오 일러스트 최소화. 기하학(그리드/라인/점) 기반 패턴만 사용.</rule>
        </row>
        <row index="4">
          <item>이미지 스타일</item>
          <value>실제 사진 + 중성 보정</value>
          <usage>About/Partnerships/CEO</usage>
          <rule>과도한 필터 금지. 텍스트 위 배경 이미지는 명도 90% 이상(가독성 우선).</rule>
        </row>
        <row index="5">
          <item>아이콘 규칙</item>
          <value>SVG only, 24px 그리드</value>
          <usage>버튼/링크/알림/표</usage>
          <rule>이모지 아이콘 금지. 동일 아이콘 세트(예: Lucide/Heroicons)로 통일.</rule>
        </row>
        <row index="6">
          <item>상호작용 기준</item>
          <value>44x44px 최소 터치 타깃</value>
          <usage>모바일 전 영역</usage>
          <rule>`hover`에 의존하는 핵심 기능 금지(모바일에는 `active`/`focus`로 대응).</rule>
        </row>
        <row index="7">
          <item>상태 모델</item>
          <value>default/hover/active/focus/disabled/loading/error</value>
          <usage>모든 인터랙티브 컴포넌트</usage>
          <rule>어떤 상태에서도 레이아웃 점프(CLS) 발생 금지(스피너/에러 메시지 공간 사전 확보).</rule>
        </row>
        <row index="8">
          <item>접근성 우선순위</item>
          <value>WCAG AA(텍스트 대비 4.5:1)</value>
          <usage>전체</usage>
          <rule>포커스 링 항상 표시. 색만으로 의미 전달 금지(아이콘/텍스트 병행).</rule>
        </row>
        <row index="9">
          <item>모션 원칙</item>
          <value>150~300ms, reduced-motion 지원</value>
          <usage>토스트/모달/호버</usage>
          <rule>모션은 `opacity/transform`만 사용(레이아웃 영향 금지).</rule>
        </row>
      </rows>
    </table>
  </section>
  <section id="1" title="디자인 토큰(Design Tokens)" level="2" raw="1. 디자인 토큰(Design Tokens)">
    <subsection id="1-1" title="Color Tokens" level="3" raw="1-1. Color Tokens">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>`--color-bg`</item>
            <value>`#FFFFFF`</value>
            <usage>페이지 배경</usage>
            <rule>기본 배경. 섹션 분리는 `--color-bg-subtle`만 사용.</rule>
          </row>
          <row index="2">
            <item>`--color-bg-subtle`</item>
            <value>`#F8FAFC`</value>
            <usage>섹션 배경</usage>
            <rule>섹션 구분용. 카드/표는 `#FFFFFF` 유지.</rule>
          </row>
          <row index="3">
            <item>`--color-surface`</item>
            <value>`#FFFFFF`</value>
            <usage>Card/Modal/Drawer</usage>
            <rule>표면 색상은 흰색 고정(신뢰/명료).</rule>
          </row>
          <row index="4">
            <item>`--color-text`</item>
            <value>`#0F172A`</value>
            <usage>본문/제목</usage>
            <rule>기본 텍스트. 대비 4.5:1 이상 유지.</rule>
          </row>
          <row index="5">
            <item>`--color-text-muted`</item>
            <value>`#334155`</value>
            <usage>보조 설명</usage>
            <rule>본문 대비 1단계 약하게.</rule>
          </row>
          <row index="6">
            <item>`--color-text-subtle`</item>
            <value>`#64748B`</value>
            <usage>캡션/메타</usage>
            <rule>14px 이하 텍스트에는 사용 비율 제한(가독성 우선).</rule>
          </row>
          <row index="7">
            <item>`--color-border`</item>
            <value>`#E2E8F0`</value>
            <usage>기본 테두리</usage>
            <rule>1px 기본. 카드/입력/표에 공통 적용.</rule>
          </row>
          <row index="8">
            <item>`--color-border-strong`</item>
            <value>`#CBD5E1`</value>
            <usage>hover/active 테두리</usage>
            <rule>인터랙션 강조용.</rule>
          </row>
          <row index="9">
            <item>`--color-primary`</item>
            <value>`#0B1F3B`</value>
            <usage>Primary 버튼/핵심 링크</usage>
            <rule>포인트 컬러. 주요 CTA에만 사용.</rule>
          </row>
          <row index="10">
            <item>`--color-primary-hover`</item>
            <value>`#0F2A4A`</value>
            <usage>Primary hover</usage>
            <rule>배경/텍스트 대비 유지.</rule>
          </row>
          <row index="11">
            <item>`--color-primary-active`</item>
            <value>`#08162B`</value>
            <usage>Primary active</usage>
            <rule>눌림 상태(pressed).</rule>
          </row>
          <row index="12">
            <item>`--color-primary-subtle`</item>
            <value>`#EEF4FA`</value>
            <usage>Secondary hover 배경</usage>
            <rule>네이비 톤 틴트(매우 약하게).</rule>
          </row>
          <row index="13">
            <item>`--color-link`</item>
            <value>`#0B1F3B`</value>
            <usage>본문 링크</usage>
            <rule>기본 underline(아래줄) 사용.</rule>
          </row>
          <row index="14">
            <item>`--color-link-hover`</item>
            <value>`#0F2A4A`</value>
            <usage>링크 hover</usage>
            <rule>underline 두께/색으로 상태 표현.</rule>
          </row>
          <row index="15">
            <item>`--color-focus`</item>
            <value>`#2563EB`</value>
            <usage>포커스 링</usage>
            <rule>`2px` 링 + `2px` 오프셋 권장.</rule>
          </row>
          <row index="16">
            <item>`--color-overlay`</item>
            <value>`rgba(15, 23, 42, 0.55)`</value>
            <usage>Modal/Drawer 배경</usage>
            <rule>배경 클릭 차단. 대비 확보(내용 가독성).</rule>
          </row>
          <row index="17">
            <item>`--color-success`</item>
            <value>`#0F766E`</value>
            <usage>성공 상태</usage>
            <rule>토스트/상태 배지.</rule>
          </row>
          <row index="18">
            <item>`--color-warning`</item>
            <value>`#B45309`</value>
            <usage>경고 상태</usage>
            <rule>토스트/상태 배지.</rule>
          </row>
          <row index="19">
            <item>`--color-error`</item>
            <value>`#B91C1C`</value>
            <usage>오류 상태</usage>
            <rule>입력 오류/토스트/에러 배너.</rule>
          </row>
          <row index="20">
            <item>`--color-info`</item>
            <value>`#1D4ED8`</value>
            <usage>정보 상태</usage>
            <rule>토스트/링크 보조.</rule>
          </row>
          <row index="21">
            <item>`--color-skeleton-base`</item>
            <value>`#E2E8F0`</value>
            <usage>로딩 스켈레톤</usage>
            <rule>기본 블록.</rule>
          </row>
          <row index="22">
            <item>`--color-skeleton-highlight`</item>
            <value>`#F1F5F9`</value>
            <usage>로딩 스켈레톤</usage>
            <rule>쉬머 하이라이트.</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="1-2" title="Typography Tokens" level="3" raw="1-2. Typography Tokens">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>`--font-sans`</item>
            <value>`"Noto Sans KR", "Noto Sans", system-ui`</value>
            <usage>전체</usage>
            <rule>한/영 혼용을 전제로 단일 계열로 통일.</rule>
          </row>
          <row index="2">
            <item>`--font-weight-regular`</item>
            <value>`400`</value>
            <usage>본문</usage>
            <rule>기본 본문.</rule>
          </row>
          <row index="3">
            <item>`--font-weight-medium`</item>
            <value>`500`</value>
            <usage>보조 강조</usage>
            <rule>링크/메타 강조.</rule>
          </row>
          <row index="4">
            <item>`--font-weight-semibold`</item>
            <value>`600`</value>
            <usage>제목/버튼</usage>
            <rule>H2~H4, 버튼 라벨.</rule>
          </row>
          <row index="5">
            <item>`--font-weight-bold`</item>
            <value>`700`</value>
            <usage>히어로 타이틀</usage>
            <rule>Display/H1에 제한 사용.</rule>
          </row>
          <row index="6">
            <item>`Text/Display`</item>
            <value>`48px/56px/700`</value>
            <usage>Home Hero</usage>
            <rule>모바일(`&lt;=767px`)은 `36px/44px/700`.</rule>
          </row>
          <row index="7">
            <item>`Text/H1`</item>
            <value>`40px/48px/700`</value>
            <usage>페이지 타이틀</usage>
            <rule>모바일은 `32px/40px/700`.</rule>
          </row>
          <row index="8">
            <item>`Text/H2`</item>
            <value>`32px/40px/600`</value>
            <usage>섹션 타이틀</usage>
            <rule>모바일은 `28px/36px/600`.</rule>
          </row>
          <row index="9">
            <item>`Text/H3`</item>
            <value>`24px/32px/600`</value>
            <usage>카드 타이틀</usage>
            <rule>모바일은 `22px/30px/600`.</rule>
          </row>
          <row index="10">
            <item>`Text/H4`</item>
            <value>`20px/28px/600`</value>
            <usage>소제목</usage>
            <rule>고정.</rule>
          </row>
          <row index="11">
            <item>`Text/BodyL`</item>
            <value>`18px/28px/400`</value>
            <usage>긴 본문(소개)</usage>
            <rule>모바일은 `16px/26px/400`.</rule>
          </row>
          <row index="12">
            <item>`Text/BodyM`</item>
            <value>`16px/26px/400`</value>
            <usage>기본 본문</usage>
            <rule>최소 본문 크기(모바일 포함) `16px` 유지.</rule>
          </row>
          <row index="13">
            <item>`Text/BodyS`</item>
            <value>`14px/22px/400`</value>
            <usage>보조 설명</usage>
            <rule>긴 문장 금지(2줄 내).</rule>
          </row>
          <row index="14">
            <item>`Text/Caption`</item>
            <value>`12px/18px/400`</value>
            <usage>메타/라벨</usage>
            <rule>단독 본문으로 사용 금지.</rule>
          </row>
          <row index="15">
            <item>`Text/Button`</item>
            <value>`16px/20px/600`</value>
            <usage>버튼 라벨</usage>
            <rule>줄바꿈 금지(ellipsis 처리).</rule>
          </row>
          <row index="16">
            <item>줄 길이</item>
            <value>`65~75ch`</value>
            <usage>본문 영역</usage>
            <rule>긴 본문은 `max-width: 720px` 내로 제한.</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="1-3" title="Spacing Tokens (4px Scale)" level="3" raw="1-3. Spacing Tokens (4px Scale)">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>`--space-1`</item>
            <value>`4px`</value>
            <usage>내부 여백</usage>
            <rule>4px 배수만 사용.</rule>
          </row>
          <row index="2">
            <item>`--space-2`</item>
            <value>`8px`</value>
            <usage>아이콘-텍스트 간격</usage>
            <rule>기본 gap.</rule>
          </row>
          <row index="3">
            <item>`--space-3`</item>
            <value>`12px`</value>
            <usage>폼 도움말/캡션</usage>
            <rule>촘촘한 정보.</rule>
          </row>
          <row index="4">
            <item>`--space-4`</item>
            <value>`16px`</value>
            <usage>모바일 기본 패딩</usage>
            <rule>모바일 컨테이너 좌우 패딩.</rule>
          </row>
          <row index="5">
            <item>`--space-5`</item>
            <value>`20px`</value>
            <usage>카드 내부 패딩(모바일)</usage>
            <rule>콘텐츠 카드 기본.</rule>
          </row>
          <row index="6">
            <item>`--space-6`</item>
            <value>`24px`</value>
            <usage>카드 내부 패딩(데스크톱)</usage>
            <rule>콘텐츠 카드 기본.</rule>
          </row>
          <row index="7">
            <item>`--space-8`</item>
            <value>`32px`</value>
            <usage>섹션 간격(소)</usage>
            <rule>섹션 내부 블록 간.</rule>
          </row>
          <row index="8">
            <item>`--space-10`</item>
            <value>`40px`</value>
            <usage>섹션 간격(중)</usage>
            <rule>섹션 타이틀-콘텐츠.</rule>
          </row>
          <row index="9">
            <item>`--space-12`</item>
            <value>`48px`</value>
            <usage>섹션 패딩(모바일)</usage>
            <rule>모바일 섹션 상하.</rule>
          </row>
          <row index="10">
            <item>`--space-16`</item>
            <value>`64px`</value>
            <usage>섹션 패딩(태블릿)</usage>
            <rule>태블릿 섹션 상하.</rule>
          </row>
          <row index="11">
            <item>`--space-20`</item>
            <value>`80px`</value>
            <usage>섹션 패딩(데스크톱)</usage>
            <rule>데스크톱 섹션 상하.</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="1-4" title="Radius Tokens" level="3" raw="1-4. Radius Tokens">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>`--radius-xs`</item>
            <value>`4px`</value>
            <usage>배지/태그</usage>
            <rule>작은 요소에만 사용.</rule>
          </row>
          <row index="2">
            <item>`--radius-sm`</item>
            <value>`8px`</value>
            <usage>인풋/토스트</usage>
            <rule>기본 라운드.</rule>
          </row>
          <row index="3">
            <item>`--radius-md`</item>
            <value>`12px`</value>
            <usage>버튼/컨트롤</usage>
            <rule>기본 버튼/입력.</rule>
          </row>
          <row index="4">
            <item>`--radius-lg`</item>
            <value>`16px`</value>
            <usage>카드/모달</usage>
            <rule>주요 표면(신뢰감).</rule>
          </row>
          <row index="5">
            <item>`--radius-pill`</item>
            <value>`999px`</value>
            <usage>필터/칩</usage>
            <rule>pill 형태.</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="1-5" title="Shadow Tokens" level="3" raw="1-5. Shadow Tokens">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>`--shadow-0`</item>
            <value>`none`</value>
            <usage>기본</usage>
            <rule>기본은 그림자 최소화.</rule>
          </row>
          <row index="2">
            <item>`--shadow-1`</item>
            <value>`0 1px 2px rgba(15,23,42,0.06), 0 1px 1px rgba(15,23,42,0.04)`</value>
            <usage>Card(기본)</usage>
            <rule>얇은 깊이.</rule>
          </row>
          <row index="3">
            <item>`--shadow-2`</item>
            <value>`0 6px 18px rgba(15,23,42,0.10), 0 2px 6px rgba(15,23,42,0.06)`</value>
            <usage>Card hover/Toast</usage>
            <rule>hover에서만 강화.</rule>
          </row>
          <row index="4">
            <item>`--shadow-3`</item>
            <value>`0 18px 50px rgba(15,23,42,0.18), 0 6px 18px rgba(15,23,42,0.10)`</value>
            <usage>Modal/Drawer</usage>
            <rule>오버레이 컴포넌트 전용.</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="1-6" title="Motion Tokens" level="3" raw="1-6. Motion Tokens">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>`--duration-fast`</item>
            <value>`150ms`</value>
            <usage>hover/press</usage>
            <rule>색/테두리/그림자 전환.</rule>
          </row>
          <row index="2">
            <item>`--duration-base`</item>
            <value>`200ms`</value>
            <usage>토글/포커스</usage>
            <rule>기본 전환.</rule>
          </row>
          <row index="3">
            <item>`--duration-slow`</item>
            <value>`300ms`</value>
            <usage>모달/드로어</usage>
            <rule>오버레이 진입/이탈.</rule>
          </row>
          <row index="4">
            <item>`--ease-standard`</item>
            <value>`cubic-bezier(0.2, 0, 0, 1)`</value>
            <usage>전체</usage>
            <rule>표준 이징.</rule>
          </row>
          <row index="5">
            <item>스켈레톤 쉬머</item>
            <value>`1200ms`</value>
            <usage>로딩</usage>
            <rule>`prefers-reduced-motion`에서는 쉬머 비활성(고정 색).</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="1-7" title="Z-Index Scale" level="3" raw="1-7. Z-Index Scale">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>`--z-base`</item>
            <value>`0`</value>
            <usage>기본 레이어</usage>
            <rule>기본 문서 흐름.</rule>
          </row>
          <row index="2">
            <item>`--z-header`</item>
            <value>`50`</value>
            <usage>Sticky Header</usage>
            <rule>헤더는 콘텐츠 위.</rule>
          </row>
          <row index="3">
            <item>`--z-dropdown`</item>
            <value>`60`</value>
            <usage>메뉴/셀렉트</usage>
            <rule>헤더 위에 뜨도록.</rule>
          </row>
          <row index="4">
            <item>`--z-toast`</item>
            <value>`70`</value>
            <usage>Toast</usage>
            <rule>드로어/모달 아래로 두지 않음.</rule>
          </row>
          <row index="5">
            <item>`--z-overlay`</item>
            <value>`80`</value>
            <usage>오버레이 배경</usage>
            <rule>오버레이 레이어.</rule>
          </row>
          <row index="6">
            <item>`--z-drawer`</item>
            <value>`90`</value>
            <usage>Drawer</usage>
            <rule>모달보다 아래.</rule>
          </row>
          <row index="7">
            <item>`--z-modal`</item>
            <value>`100`</value>
            <usage>Modal</usage>
            <rule>최상위(툴팁 제외).</rule>
          </row>
          <row index="8">
            <item>`--z-tooltip`</item>
            <value>`110`</value>
            <usage>Tooltip</usage>
            <rule>최상단.</rule>
          </row>
        </rows>
      </table>
    </subsection>
  </section>
  <section id="2" title="레이아웃(Layout)" level="2" raw="2. 레이아웃(Layout)">
    <subsection id="2-1" title="Breakpoints" level="3" raw="2-1. Breakpoints">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>Mobile</item>
            <value>`0~767px`</value>
            <usage>모바일</usage>
            <rule>기본 디자인 기준 폭 `375px`.</rule>
          </row>
          <row index="2">
            <item>Tablet</item>
            <value>`768~1023px`</value>
            <usage>태블릿</usage>
            <rule>8컬럼 그리드 사용.</rule>
          </row>
          <row index="3">
            <item>Desktop</item>
            <value>`1024~1279px`</value>
            <usage>데스크톱</usage>
            <rule>12컬럼 그리드 사용.</rule>
          </row>
          <row index="4">
            <item>Wide</item>
            <value>`1280~1439px`</value>
            <usage>와이드</usage>
            <rule>컨테이너 최대폭 고정(가독성).</rule>
          </row>
          <row index="5">
            <item>XL</item>
            <value>`&gt;=1440px`</value>
            <usage>대형 모니터</usage>
            <rule>배경만 풀블리드, 텍스트 폭은 제한.</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="2-2" title="Container &amp; Grid" level="3" raw="2-2. Container &amp; Grid">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>컨테이너 최대폭</item>
            <value>`1200px`</value>
            <usage>본문 섹션</usage>
            <rule>좌우 정렬은 중앙. 배경은 100% 가능.</rule>
          </row>
          <row index="2">
            <item>텍스트 최대폭</item>
            <value>`720px`</value>
            <usage>긴 문단(소개/CEO)</usage>
            <rule>65~75ch 유지.</rule>
          </row>
          <row index="3">
            <item>좌우 패딩(M)</item>
            <value>`16px`</value>
            <usage>모바일 컨테이너</usage>
            <rule>`max(16px, safe-area)` 적용.</rule>
          </row>
          <row index="4">
            <item>좌우 패딩(T)</item>
            <value>`24px`</value>
            <usage>태블릿 컨테이너</usage>
            <rule>고정.</rule>
          </row>
          <row index="5">
            <item>좌우 패딩(D)</item>
            <value>`32px`</value>
            <usage>데스크톱 컨테이너</usage>
            <rule>고정.</rule>
          </row>
          <row index="6">
            <item>그리드 컬럼(M)</item>
            <value>`4 cols`</value>
            <usage>모바일</usage>
            <rule>gap `16px`.</rule>
          </row>
          <row index="7">
            <item>그리드 컬럼(T)</item>
            <value>`8 cols`</value>
            <usage>태블릿</usage>
            <rule>gap `20px`.</rule>
          </row>
          <row index="8">
            <item>그리드 컬럼(D)</item>
            <value>`12 cols`</value>
            <usage>데스크톱</usage>
            <rule>gap `24px`.</rule>
          </row>
          <row index="9">
            <item>카드 리스트 규칙</item>
            <value>`2~4 cols`</value>
            <usage>Strategic Domains/Partners</usage>
            <rule>모바일 1열 우선, 태블릿 2열, 데스크톱 3~4열(콘텐츠 밀도 기준).</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="2-3" title="Section Vertical Rhythm" level="3" raw="2-3. Section Vertical Rhythm">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>섹션 상하 패딩(M)</item>
            <value>`48px`</value>
            <usage>모바일 섹션</usage>
            <rule>Hero는 예외(더 큼).</rule>
          </row>
          <row index="2">
            <item>섹션 상하 패딩(T)</item>
            <value>`64px`</value>
            <usage>태블릿 섹션</usage>
            <rule>고정.</rule>
          </row>
          <row index="3">
            <item>섹션 상하 패딩(D)</item>
            <value>`80px`</value>
            <usage>데스크톱 섹션</usage>
            <rule>고정.</rule>
          </row>
          <row index="4">
            <item>섹션 타이틀-본문</item>
            <value>`24~32px`</value>
            <usage>섹션 내부</usage>
            <rule>타이틀 아래 보조문이 있으면 `16px`.</rule>
          </row>
          <row index="5">
            <item>카드 간격</item>
            <value>`16~24px`</value>
            <usage>카드 그리드</usage>
            <rule>브레이크포인트별 gap 사용.</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="2-4" title="Header/Footer Rules" level="3" raw="2-4. Header/Footer Rules">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>헤더 높이(D)</item>
            <value>`72px`</value>
            <usage>Desktop Header</usage>
            <rule>sticky. 스크롤 시 배경 `#FFFFFF` + 얇은 border.</rule>
          </row>
          <row index="2">
            <item>헤더 높이(M)</item>
            <value>`64px`</value>
            <usage>Mobile Header</usage>
            <rule>햄버거 메뉴 사용.</rule>
          </row>
          <row index="3">
            <item>헤더 고정 오프셋</item>
            <value>`84px`</value>
            <usage>앵커 이동</usage>
            <rule>앵커 링크 이동 시 헤더 높이 + 12px만큼 여유.</rule>
          </row>
          <row index="4">
            <item>푸터 패딩</item>
            <value>`48px`</value>
            <usage>Footer</usage>
            <rule>링크 그룹은 2~4열(브레이크포인트별).</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="2-5" title="Scroll/Fixed Behavior" level="3" raw="2-5. Scroll/Fixed Behavior">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>모달 오픈 시</item>
            <value>`body overflow: hidden`</value>
            <usage>Modal</usage>
            <rule>스크롤 위치 저장 후 복원.</rule>
          </row>
          <row index="2">
            <item>드로어 오픈 시</item>
            <value>`body overflow: hidden`</value>
            <usage>Drawer</usage>
            <rule>배경 스크롤 금지.</rule>
          </row>
          <row index="3">
            <item>오버레이 클릭</item>
            <value>`close 가능`</value>
            <usage>Modal/Drawer</usage>
            <rule>중요한 확인(modal confirm)은 오버레이 클릭 닫기 비활성.</rule>
          </row>
          <row index="4">
            <item>스크롤바 처리</item>
            <value>`layout shift 0px`</value>
            <usage>전체</usage>
            <rule>오버레이 등장 시 스크롤바 보정(가로 점프 금지).</rule>
          </row>
        </rows>
      </table>
    </subsection>
  </section>
  <section id="3" title="컴포넌트 규격(Component Specs)" level="2" raw="3. 컴포넌트 규격(Component Specs)">
    <subsection id="3-1" title="Button" level="3" raw="3-1. Button">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>크기(S)</item>
            <value>`h40px, px14px, r12px`</value>
            <usage>보조 버튼</usage>
            <rule>모바일 주요 액션에는 사용 지양.</rule>
          </row>
          <row index="2">
            <item>크기(M)</item>
            <value>`h44px, px18px, r12px`</value>
            <usage>기본 버튼</usage>
            <rule>최소 터치 타깃 충족(44px).</rule>
          </row>
          <row index="3">
            <item>크기(L)</item>
            <value>`h48px, px20px, r12px`</value>
            <usage>주요 CTA</usage>
            <rule>Hero/Contact CTA.</rule>
          </row>
          <row index="4">
            <item>아이콘 버튼</item>
            <value>`44x44px, icon 20px`</value>
            <usage>헤더/툴바</usage>
            <rule>`aria-label` 필수.</rule>
          </row>
          <row index="5">
            <item>라벨 규칙</item>
            <value>`1줄(ellipsis)`</value>
            <usage>전 버튼</usage>
            <rule>줄바꿈 금지. 길면 말줄임 + 툴팁(선택).</rule>
          </row>
        </rows>
      </table>
      <table order="2">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>Primary/default</item>
            <value>`bg #0B1F3B, text #FFFFFF`</value>
            <usage>주요 CTA</usage>
            <rule>border 없음.</rule>
          </row>
          <row index="2">
            <item>Primary/hover</item>
            <value>`bg #0F2A4A`</value>
            <usage>데스크톱</usage>
            <rule>hover는 `--duration-fast`.</rule>
          </row>
          <row index="3">
            <item>Primary/active</item>
            <value>`bg #08162B`</value>
            <usage>전 디바이스</usage>
            <rule>눌림 상태는 120ms 이상 유지.</rule>
          </row>
          <row index="4">
            <item>Primary/focus</item>
            <value>`ring 2px #2563EB`</value>
            <usage>키보드</usage>
            <rule>`outline-offset 2px`.</rule>
          </row>
          <row index="5">
            <item>Primary/disabled</item>
            <value>`bg #CBD5E1, text #64748B`</value>
            <usage>비활성</usage>
            <rule>`cursor: not-allowed`, `opacity 1` 유지(색으로 표현).</rule>
          </row>
          <row index="6">
            <item>Primary/loading</item>
            <value>`spinner 16px, disable`</value>
            <usage>비동기</usage>
            <rule>버튼 폭 고정(라벨 자리에 스피너).</rule>
          </row>
          <row index="7">
            <item>Primary/error</item>
            <value>`bg #B91C1C, text #FFFFFF`</value>
            <usage>실패 강조</usage>
            <rule>실패 상태를 버튼 자체로 보여야 할 때만 사용(기본은 토스트/인라인 메시지).</rule>
          </row>
          <row index="8">
            <item>Secondary/default</item>
            <value>`bg #FFFFFF, border 1px #0B1F3B, text #0B1F3B`</value>
            <usage>보조 CTA</usage>
            <rule>배경은 흰색 유지.</rule>
          </row>
          <row index="9">
            <item>Secondary/hover</item>
            <value>`bg #EEF4FA, border 1px #0F2A4A`</value>
            <usage>데스크톱</usage>
            <rule>hover에서만 틴트 배경.</rule>
          </row>
          <row index="10">
            <item>Secondary/active</item>
            <value>`bg #E5EEF8`</value>
            <usage>전 디바이스</usage>
            <rule>active는 더 진한 틴트.</rule>
          </row>
          <row index="11">
            <item>Secondary/focus</item>
            <value>`ring 2px #2563EB`</value>
            <usage>키보드</usage>
            <rule>테두리 유지 + 링 추가.</rule>
          </row>
          <row index="12">
            <item>Secondary/disabled</item>
            <value>`border 1px #E2E8F0, text #94A3B8`</value>
            <usage>비활성</usage>
            <rule>배경 `#F8FAFC` 허용.</rule>
          </row>
          <row index="13">
            <item>Secondary/loading</item>
            <value>`spinner 16px, disable`</value>
            <usage>비동기</usage>
            <rule>텍스트 투명(visibility hidden) 처리 권장.</rule>
          </row>
          <row index="14">
            <item>Secondary/error</item>
            <value>`border 1px #B91C1C, text #B91C1C`</value>
            <usage>실패 강조</usage>
            <rule>폼 제출 실패 등 국소 상황에만 사용.</rule>
          </row>
          <row index="15">
            <item>Tertiary/default</item>
            <value>`bg transparent, text #0B1F3B`</value>
            <usage>텍스트 버튼</usage>
            <rule>기본 underline 없음(링크와 구분).</rule>
          </row>
          <row index="16">
            <item>Tertiary/hover</item>
            <value>`bg #F1F5F9`</value>
            <usage>데스크톱</usage>
            <rule>hover 영역은 padding 포함.</rule>
          </row>
          <row index="17">
            <item>Tertiary/active</item>
            <value>`bg #E2E8F0`</value>
            <usage>전 디바이스</usage>
            <rule>눌림 배경.</rule>
          </row>
          <row index="18">
            <item>Tertiary/focus</item>
            <value>`ring 2px #2563EB`</value>
            <usage>키보드</usage>
            <rule>배경 변화 없이 링만.</rule>
          </row>
          <row index="19">
            <item>Tertiary/disabled</item>
            <value>`text #94A3B8`</value>
            <usage>비활성</usage>
            <rule>배경 변화 없음.</rule>
          </row>
          <row index="20">
            <item>Tertiary/loading</item>
            <value>`spinner 16px, disable`</value>
            <usage>비동기</usage>
            <rule>아이콘/라벨 위치 고정.</rule>
          </row>
          <row index="21">
            <item>Tertiary/error</item>
            <value>`text #B91C1C`</value>
            <usage>실패 강조</usage>
            <rule>링크/버튼 혼동 방지(underline 금지).</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="3-2" title="Input (Text Field)" level="3" raw="3-2. Input (Text Field)">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>높이</item>
            <value>`44px`</value>
            <usage>Contact/Admin 폼</usage>
            <rule>최소 터치 타깃.</rule>
          </row>
          <row index="2">
            <item>패딩</item>
            <value>`px14px`</value>
            <usage>입력 영역</usage>
            <rule>아이콘 있을 때 좌/우 `+24px`.</rule>
          </row>
          <row index="3">
            <item>테두리</item>
            <value>`1px #E2E8F0`</value>
            <usage>기본</usage>
            <rule>border는 항상 유지(상태 색으로만 변경).</rule>
          </row>
          <row index="4">
            <item>라운드</item>
            <value>`12px`</value>
            <usage>입력 영역</usage>
            <rule>`--radius-md`.</rule>
          </row>
          <row index="5">
            <item>폰트</item>
            <value>`16px/26px/400`</value>
            <usage>입력 텍스트</usage>
            <rule>모바일 16px 고정(확대 방지).</rule>
          </row>
          <row index="6">
            <item>라벨</item>
            <value>`14px/22px/500`</value>
            <usage>필드 상단</usage>
            <rule>placeholder를 라벨로 대체 금지.</rule>
          </row>
          <row index="7">
            <item>도움말/에러</item>
            <value>`12px/18px/400`</value>
            <usage>필드 하단</usage>
            <rule>에러 공간 사전 확보(레이아웃 점프 금지).</rule>
          </row>
        </rows>
      </table>
      <table order="2">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>Input/default</item>
            <value>`bg #FFFFFF, border #E2E8F0, text #0F172A`</value>
            <usage>기본</usage>
            <rule>placeholder `#94A3B8`.</rule>
          </row>
          <row index="2">
            <item>Input/hover</item>
            <value>`border #CBD5E1`</value>
            <usage>데스크톱</usage>
            <rule>hover는 border만 변경.</rule>
          </row>
          <row index="3">
            <item>Input/active</item>
            <value>`border #CBD5E1`</value>
            <usage>전 디바이스</usage>
            <rule>active는 hover와 동일(단순화).</rule>
          </row>
          <row index="4">
            <item>Input/focus</item>
            <value>`border #2563EB, ring 2px rgba(37,99,235,0.18)`</value>
            <usage>키보드/클릭</usage>
            <rule>포커스 링은 항상 표시.</rule>
          </row>
          <row index="5">
            <item>Input/disabled</item>
            <value>`bg #F1F5F9, text #64748B, border #E2E8F0`</value>
            <usage>비활성</usage>
            <rule>`cursor: not-allowed`.</rule>
          </row>
          <row index="6">
            <item>Input/loading</item>
            <value>`spinner 16px(right), disable`</value>
            <usage>비동기</usage>
            <rule>입력 불가 + 진행 표시.</rule>
          </row>
          <row index="7">
            <item>Input/error</item>
            <value>`border #B91C1C, ring 2px rgba(185,28,28,0.18)`</value>
            <usage>검증 오류</usage>
            <rule>에러 메시지 `#B91C1C`로 1줄 요약.</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="3-3" title="Textarea" level="3" raw="3-3. Textarea">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>최소 높이</item>
            <value>`120px`</value>
            <usage>문의 내용</usage>
            <rule>4~6줄 기준.</rule>
          </row>
          <row index="2">
            <item>리사이즈</item>
            <value>`vertical`</value>
            <usage>데스크톱</usage>
            <rule>모바일은 리사이즈 숨김 가능.</rule>
          </row>
          <row index="3">
            <item>패딩/테두리/라운드</item>
            <value>`Input과 동일`</value>
            <usage>전 폼</usage>
            <rule>Input 토큰 그대로 사용.</rule>
          </row>
          <row index="4">
            <item>글자 수 카운터</item>
            <value>`Caption 12px`</value>
            <usage>Contact/Admin</usage>
            <rule>우하단 표시(선택).</rule>
          </row>
        </rows>
      </table>
      <table order="2">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>Textarea/default</item>
            <value>`bg #FFFFFF, border #E2E8F0`</value>
            <usage>기본</usage>
            <rule>텍스트 `#0F172A`.</rule>
          </row>
          <row index="2">
            <item>Textarea/hover</item>
            <value>`border #CBD5E1`</value>
            <usage>데스크톱</usage>
            <rule>hover는 border만.</rule>
          </row>
          <row index="3">
            <item>Textarea/active</item>
            <value>`border #CBD5E1`</value>
            <usage>전 디바이스</usage>
            <rule>동일.</rule>
          </row>
          <row index="4">
            <item>Textarea/focus</item>
            <value>`border #2563EB, ring 2px rgba(37,99,235,0.18)`</value>
            <usage>포커스</usage>
            <rule>동일.</rule>
          </row>
          <row index="5">
            <item>Textarea/disabled</item>
            <value>`bg #F1F5F9, text #64748B`</value>
            <usage>비활성</usage>
            <rule>입력 불가.</rule>
          </row>
          <row index="6">
            <item>Textarea/loading</item>
            <value>`spinner 16px, disable`</value>
            <usage>비동기</usage>
            <rule>자동 저장 등에서 사용.</rule>
          </row>
          <row index="7">
            <item>Textarea/error</item>
            <value>`border #B91C1C, help #B91C1C`</value>
            <usage>오류</usage>
            <rule>에러 메시지 1개만(중복 금지).</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="3-4" title="Card" level="3" raw="3-4. Card">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>표면</item>
            <value>`bg #FFFFFF`</value>
            <usage>카드 전반</usage>
            <rule>섹션 배경과 대비로 구분.</rule>
          </row>
          <row index="2">
            <item>테두리</item>
            <value>`1px #E2E8F0`</value>
            <usage>카드 전반</usage>
            <rule>카드 구분선은 반드시 존재.</rule>
          </row>
          <row index="3">
            <item>라운드</item>
            <value>`16px`</value>
            <usage>콘텐츠 카드</usage>
            <rule>`--radius-lg`.</rule>
          </row>
          <row index="4">
            <item>패딩(M)</item>
            <value>`20px`</value>
            <usage>모바일</usage>
            <rule>`--space-5`.</rule>
          </row>
          <row index="5">
            <item>패딩(D)</item>
            <value>`24px`</value>
            <usage>데스크톱</usage>
            <rule>`--space-6`.</rule>
          </row>
          <row index="6">
            <item>그림자</item>
            <value>`--shadow-1`</value>
            <usage>기본</usage>
            <rule>hover에서만 `--shadow-2`.</rule>
          </row>
          <row index="7">
            <item>파트너 로고 카드</item>
            <value>`min 160x96px`</value>
            <usage>Partnerships</usage>
            <rule>로고는 중앙 정렬, 흰 배경 유지.</rule>
          </row>
        </rows>
      </table>
      <table order="2">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>Card/default</item>
            <value>`border #E2E8F0, shadow --shadow-1`</value>
            <usage>기본</usage>
            <rule>클릭 불가 카드도 동일.</rule>
          </row>
          <row index="2">
            <item>Card/hover</item>
            <value>`border #CBD5E1, shadow --shadow-2`</value>
            <usage>클릭 가능 카드</usage>
            <rule>hover 시 커서 `pointer`.</rule>
          </row>
          <row index="3">
            <item>Card/active</item>
            <value>`shadow --shadow-1`</value>
            <usage>클릭 가능 카드</usage>
            <rule>눌림은 그림자 약화로 표현.</rule>
          </row>
          <row index="4">
            <item>Card/focus</item>
            <value>`ring 2px #2563EB`</value>
            <usage>키보드</usage>
            <rule>카드가 링크/버튼 역할이면 포커스 링 적용.</rule>
          </row>
          <row index="5">
            <item>Card/disabled</item>
            <value>`opacity 0.55`</value>
            <usage>비활성</usage>
            <rule>hover/active 비활성.</rule>
          </row>
          <row index="6">
            <item>Card/loading</item>
            <value>`skeleton blocks`</value>
            <usage>로딩</usage>
            <rule>높이 고정 + 스켈레톤.</rule>
          </row>
          <row index="7">
            <item>Card/error</item>
            <value>`border 1px #B91C1C, bg #FEF2F2`</value>
            <usage>오류 강조</usage>
            <rule>오류 문구는 1줄, 링크는 1개만.</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="3-5" title="Modal" level="3" raw="3-5. Modal">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>너비(기본)</item>
            <value>`640px`</value>
            <usage>기본 모달</usage>
            <rule>`max-width: calc(100vw - 32px)`.</rule>
          </row>
          <row index="2">
            <item>너비(소/대)</item>
            <value>`480px / 800px`</value>
            <usage>간단/복잡</usage>
            <rule>용도에 따라 지정.</rule>
          </row>
          <row index="3">
            <item>최대 높이</item>
            <value>`80vh`</value>
            <usage>긴 콘텐츠</usage>
            <rule>body만 스크롤.</rule>
          </row>
          <row index="4">
            <item>패딩</item>
            <value>`24px`</value>
            <usage>내부</usage>
            <rule>헤더/바디/푸터 구분.</rule>
          </row>
          <row index="5">
            <item>라운드/그림자</item>
            <value>`16px / --shadow-3`</value>
            <usage>표면</usage>
            <rule>표면은 항상 흰색.</rule>
          </row>
          <row index="6">
            <item>오버레이</item>
            <value>`rgba(15,23,42,0.55)`</value>
            <usage>배경</usage>
            <rule>클릭 닫기 정책은 용도별 적용.</rule>
          </row>
          <row index="7">
            <item>애니메이션</item>
            <value>`200~300ms`</value>
            <usage>진입/이탈</usage>
            <rule>`opacity + transform(scale)`만 사용.</rule>
          </row>
          <row index="8">
            <item>키보드</item>
            <value>`ESC 닫기`</value>
            <usage>공통</usage>
            <rule>포커스 트랩 필수. 초기 포커스는 닫기 버튼 또는 첫 입력.</rule>
          </row>
        </rows>
      </table>
      <table order="2">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>Modal/default</item>
            <value>`surface #FFFFFF, overlay rgba(...,0.55)`</value>
            <usage>기본</usage>
            <rule>제목(H3) + 닫기 버튼(44x44).</rule>
          </row>
          <row index="2">
            <item>Modal/hover</item>
            <value>`N/A`</value>
            <usage>컨테이너</usage>
            <rule>모달 컨테이너는 hover 스타일 없음(내부 요소만 적용).</rule>
          </row>
          <row index="3">
            <item>Modal/active</item>
            <value>`N/A`</value>
            <usage>컨테이너</usage>
            <rule>드래그/리사이즈 기능 미제공(단순화).</rule>
          </row>
          <row index="4">
            <item>Modal/focus</item>
            <value>`focus trap on`</value>
            <usage>접근성</usage>
            <rule>포커스가 모달 밖으로 나가지 않음.</rule>
          </row>
          <row index="5">
            <item>Modal/disabled</item>
            <value>`actions disabled`</value>
            <usage>확인/저장 중</usage>
            <rule>푸터 버튼 disabled, 닫기는 허용(정책 선택).</rule>
          </row>
          <row index="6">
            <item>Modal/loading</item>
            <value>`spinner/skeleton`</value>
            <usage>데이터 로딩</usage>
            <rule>본문 영역에 로딩 표시, 레이아웃 고정.</rule>
          </row>
          <row index="7">
            <item>Modal/error</item>
            <value>`error banner #FEF2F2, text #B91C1C`</value>
            <usage>실패</usage>
            <rule>상단 배너 1개만. 재시도 버튼은 1개만 제공.</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="3-6" title="Drawer" level="3" raw="3-6. Drawer">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>위치</item>
            <value>`right`</value>
            <usage>Admin/Contact 상세</usage>
            <rule>기본은 우측 슬라이드.</rule>
          </row>
          <row index="2">
            <item>너비(D/T)</item>
            <value>`420px / 360px`</value>
            <usage>데스크톱/태블릿</usage>
            <rule>`max-width: 100vw`.</rule>
          </row>
          <row index="3">
            <item>너비(M)</item>
            <value>`100vw`</value>
            <usage>모바일</usage>
            <rule>상단 헤더 고정 + 본문 스크롤.</rule>
          </row>
          <row index="4">
            <item>패딩</item>
            <value>`24px`</value>
            <usage>내부</usage>
            <rule>모달과 동일 리듬.</rule>
          </row>
          <row index="5">
            <item>오버레이</item>
            <value>`rgba(15,23,42,0.55)`</value>
            <usage>배경</usage>
            <rule>클릭 닫기 허용(중요 작업은 confirm 사용).</rule>
          </row>
          <row index="6">
            <item>애니메이션</item>
            <value>`250~300ms`</value>
            <usage>진입/이탈</usage>
            <rule>`transform: translateX` + opacity.</rule>
          </row>
          <row index="7">
            <item>키보드</item>
            <value>`ESC 닫기`</value>
            <usage>공통</usage>
            <rule>포커스 트랩(드로어 내부).</rule>
          </row>
        </rows>
      </table>
      <table order="2">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>Drawer/default</item>
            <value>`surface #FFFFFF, shadow --shadow-3`</value>
            <usage>기본</usage>
            <rule>헤더(타이틀+닫기).</rule>
          </row>
          <row index="2">
            <item>Drawer/hover</item>
            <value>`N/A`</value>
            <usage>컨테이너</usage>
            <rule>컨테이너 hover 없음.</rule>
          </row>
          <row index="3">
            <item>Drawer/active</item>
            <value>`N/A`</value>
            <usage>컨테이너</usage>
            <rule>동일.</rule>
          </row>
          <row index="4">
            <item>Drawer/focus</item>
            <value>`focus trap on`</value>
            <usage>접근성</usage>
            <rule>첫 포커스 규칙은 모달과 동일.</rule>
          </row>
          <row index="5">
            <item>Drawer/disabled</item>
            <value>`actions disabled`</value>
            <usage>저장/전송 중</usage>
            <rule>내부 폼 컨트롤 disabled.</rule>
          </row>
          <row index="6">
            <item>Drawer/loading</item>
            <value>`skeleton`</value>
            <usage>로딩</usage>
            <rule>리스트/상세 로딩 시 사용.</rule>
          </row>
          <row index="7">
            <item>Drawer/error</item>
            <value>`error banner`</value>
            <usage>오류</usage>
            <rule>상단 배너 + 재시도(선택).</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="3-7" title="Toast" level="3" raw="3-7. Toast">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>위치(D)</item>
            <value>`top-right 24px`</value>
            <usage>데스크톱</usage>
            <rule>헤더/드롭다운과 겹침 주의(z-index).</rule>
          </row>
          <row index="2">
            <item>위치(M)</item>
            <value>`bottom 16px`</value>
            <usage>모바일</usage>
            <rule>safe-area 고려.</rule>
          </row>
          <row index="3">
            <item>너비</item>
            <value>`360px (max)`</value>
            <usage>공통</usage>
            <rule>모바일은 `calc(100vw - 32px)`.</rule>
          </row>
          <row index="4">
            <item>패딩/라운드</item>
            <value>`12px 16px / 12px`</value>
            <usage>공통</usage>
            <rule>2줄 메시지까지 허용.</rule>
          </row>
          <row index="5">
            <item>자동 닫힘</item>
            <value>`6000ms`</value>
            <usage>기본</usage>
            <rule>hover 시 타이머 일시정지.</rule>
          </row>
          <row index="6">
            <item>접근성</item>
            <value>`aria-live=polite`</value>
            <usage>공통</usage>
            <rule>오류 토스트는 `assertive`(선택).</rule>
          </row>
        </rows>
      </table>
      <table order="2">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>Toast/default</item>
            <value>`bg #FFFFFF, border 1px #E2E8F0, shadow --shadow-2`</value>
            <usage>기본</usage>
            <rule>좌측 아이콘 20px.</rule>
          </row>
          <row index="2">
            <item>Toast/hover</item>
            <value>`pause 6000ms timer`</value>
            <usage>데스크톱</usage>
            <rule>hover에서만 타이머 정지.</rule>
          </row>
          <row index="3">
            <item>Toast/active</item>
            <value>`N/A`</value>
            <usage>컨테이너</usage>
            <rule>클릭 가능한 액션 버튼만 active 적용.</rule>
          </row>
          <row index="4">
            <item>Toast/focus</item>
            <value>`ring 2px #2563EB`</value>
            <usage>키보드</usage>
            <rule>액션 버튼에 포커스 링.</rule>
          </row>
          <row index="5">
            <item>Toast/disabled</item>
            <value>`N/A`</value>
            <usage>공통</usage>
            <rule>토스트 컨테이너 disabled 사용 안 함.</rule>
          </row>
          <row index="6">
            <item>Toast/loading</item>
            <value>`progress bar 3000ms`</value>
            <usage>처리 중(선택)</usage>
            <rule>업로드 등에서만 사용.</rule>
          </row>
          <row index="7">
            <item>Toast/error</item>
            <value>`left border #B91C1C, icon #B91C1C`</value>
            <usage>오류</usage>
            <rule>에러 토스트는 1개만 동시 노출(스팸 방지).</rule>
          </row>
        </rows>
      </table>
    </subsection>
    <subsection id="3-8" title="Table (Admin/Inquiry List)" level="3" raw="3-8. Table (Admin/Inquiry List)">
      <table order="1">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>헤더 높이</item>
            <value>`44px`</value>
            <usage>표 헤더</usage>
            <rule>헤더 배경 `#F8FAFC`.</rule>
          </row>
          <row index="2">
            <item>행 높이</item>
            <value>`52px`</value>
            <usage>본문 행</usage>
            <rule>클릭/선택을 고려해 넉넉하게.</rule>
          </row>
          <row index="3">
            <item>셀 패딩</item>
            <value>`12px 16px`</value>
            <usage>셀</usage>
            <rule>텍스트는 한 줄 기본(ellipsis).</rule>
          </row>
          <row index="4">
            <item>테두리</item>
            <value>`1px #E2E8F0`</value>
            <usage>표 외곽/행</usage>
            <rule>행 구분선은 항상 표시.</rule>
          </row>
          <row index="5">
            <item>정렬</item>
            <value>`left`</value>
            <usage>텍스트</usage>
            <rule>숫자는 right 정렬(선택).</rule>
          </row>
          <row index="6">
            <item>정렬 아이콘</item>
            <value>`16px`</value>
            <usage>sortable 컬럼</usage>
            <rule>정렬 상태(asc/desc/none) 명확히.</rule>
          </row>
          <row index="7">
            <item>페이지네이션</item>
            <value>`h44px`</value>
            <usage>목록 하단</usage>
            <rule>10/20/50 rows(선택) 제공.</rule>
          </row>
        </rows>
      </table>
      <table order="2">
        <columns>
          <column key="item">항목</column>
          <column key="value">값(HEX·px·ms)</column>
          <column key="usage">사용처</column>
          <column key="rule">규칙</column>
        </columns>
        <rows>
          <row index="1">
            <item>Table/default</item>
            <value>`row bg #FFFFFF`</value>
            <usage>기본</usage>
            <rule>zebra는 기본 off(필요 시 `#F8FAFC`).</rule>
          </row>
          <row index="2">
            <item>Table/hover</item>
            <value>`row bg #F8FAFC`</value>
            <usage>데스크톱</usage>
            <rule>hover는 행 배경만.</rule>
          </row>
          <row index="3">
            <item>Table/active</item>
            <value>`row bg #EEF4FA`</value>
            <usage>선택 행</usage>
            <rule>선택은 체크박스+배경으로 이중 표시.</rule>
          </row>
          <row index="4">
            <item>Table/focus</item>
            <value>`ring 2px #2563EB`</value>
            <usage>키보드</usage>
            <rule>행 또는 셀에 포커스 스타일 제공.</rule>
          </row>
          <row index="5">
            <item>Table/disabled</item>
            <value>`opacity 0.6`</value>
            <usage>잠금</usage>
            <rule>일괄 작업 중 입력 방지.</rule>
          </row>
          <row index="6">
            <item>Table/loading</item>
            <value>`skeleton rows`</value>
            <usage>로딩</usage>
            <rule>5~10행 스켈레톤 표시, 높이 고정.</rule>
          </row>
          <row index="7">
            <item>Table/error</item>
            <value>`empty row + message`</value>
            <usage>오류</usage>
            <rule>표 영역 내 오류 메시지 + 재시도 버튼 1개.</rule>
          </row>
        </rows>
      </table>
    </subsection>
  </section>
  <section id="4" title="접근성(A11y) 체크리스트" level="2" raw="4. 접근성(A11y) 체크리스트">
    <table order="1">
      <columns>
        <column key="item">항목</column>
        <column key="value">값(HEX·px·ms)</column>
        <column key="usage">사용처</column>
        <column key="rule">규칙</column>
      </columns>
      <rows>
        <row index="1">
          <item>텍스트 대비</item>
          <value>`&gt;= 4.5:1`</value>
          <usage>전체 텍스트</usage>
          <rule>제목/큰 텍스트(&gt;=24px 또는 19px bold)는 `&gt;= 3:1` 허용.</rule>
        </row>
        <row index="2">
          <item>포커스 링</item>
          <value>`2px #2563EB + offset 2px`</value>
          <usage>링크/버튼/입력</usage>
          <rule>`:focus-visible` 사용(마우스 클릭 시 과도한 링 방지).</rule>
        </row>
        <row index="3">
          <item>터치 타깃</item>
          <value>`&gt;= 44x44px`</value>
          <usage>모바일 인터랙션</usage>
          <rule>아이콘 버튼/닫기 버튼 포함.</rule>
        </row>
        <row index="4">
          <item>키보드 내비게이션</item>
          <value>`Tab/Shift+Tab`</value>
          <usage>전체</usage>
          <rule>탭 순서가 시각적 순서와 동일.</rule>
        </row>
        <row index="5">
          <item>모달/드로어</item>
          <value>`focus trap, ESC close`</value>
          <usage>오버레이</usage>
          <rule>`aria-modal="true"`, 제목은 `aria-labelledby`.</rule>
        </row>
        <row index="6">
          <item>폼 라벨</item>
          <value>`label + for`</value>
          <usage>Contact/Admin</usage>
          <rule>placeholder로 라벨 대체 금지.</rule>
        </row>
        <row index="7">
          <item>에러 안내</item>
          <value>`텍스트 + 아이콘`</value>
          <usage>폼/토스트</usage>
          <rule>색만으로 오류 표시 금지.</rule>
        </row>
        <row index="8">
          <item>아이콘 버튼</item>
          <value>`aria-label`</value>
          <usage>헤더/툴바</usage>
          <rule>아이콘 의미를 문장으로 제공.</rule>
        </row>
        <row index="9">
          <item>이미지 대체텍스트</item>
          <value>`alt`</value>
          <usage>콘텐츠 이미지</usage>
          <rule>장식 이미지(의미 없음)는 빈 alt.</rule>
        </row>
        <row index="10">
          <item>링크 식별</item>
          <value>`underline`</value>
          <usage>본문 링크</usage>
          <rule>링크는 색 + underline으로 구분.</rule>
        </row>
        <row index="11">
          <item>모션 감소</item>
          <value>`prefers-reduced-motion`</value>
          <usage>애니메이션</usage>
          <rule>reduced-motion에서는 duration 0~50ms로 축소.</rule>
        </row>
      </rows>
    </table>
  </section>
  <section id="5" title="UI QA 체크리스트" level="2" raw="5. UI QA 체크리스트">
    <table order="1">
      <columns>
        <column key="item">항목</column>
        <column key="value">값(HEX·px·ms)</column>
        <column key="usage">사용처</column>
        <column key="rule">규칙</column>
      </columns>
      <rows>
        <row index="1">
          <item>반응형 확인</item>
          <value>`375/768/1024/1280/1440px`</value>
          <usage>전체 페이지</usage>
          <rule>각 폭에서 헤더/그리드/타이포 깨짐 없음.</rule>
        </row>
        <row index="2">
          <item>브라우저 호환</item>
          <value>`Chrome/Edge/Safari/Firefox 최신`</value>
          <usage>PC Web</usage>
          <rule>레이아웃/폼/모달 동작 동일.</rule>
        </row>
        <row index="3">
          <item>수평 스크롤</item>
          <value>`0px`</value>
          <usage>모바일</usage>
          <rule>어떤 페이지에서도 가로 스크롤 발생 금지.</rule>
        </row>
        <row index="4">
          <item>CLS(레이아웃 점프)</item>
          <value>`&lt; 0.1`</value>
          <usage>전체</usage>
          <rule>로딩/에러/이미지 로딩 시 영역 고정.</rule>
        </row>
        <row index="5">
          <item>이미지 최적화</item>
          <value>`WebP/AVIF + lazy`</value>
          <usage>콘텐츠 이미지</usage>
          <rule>히어로 핵심 이미지는 eager(선택).</rule>
        </row>
        <row index="6">
          <item>버튼 상태</item>
          <value>`7 states`</value>
          <usage>Button</usage>
          <rule>default/hover/active/focus/disabled/loading/error 모두 동작/스타일 확인.</rule>
        </row>
        <row index="7">
          <item>입력 검증</item>
          <value>`즉시/제출 시`</value>
          <usage>Contact/Admin</usage>
          <rule>에러 메시지는 필드 근처 1개만.</rule>
        </row>
        <row index="8">
          <item>모달/드로어</item>
          <value>`ESC/오버레이/포커스`</value>
          <usage>공통</usage>
          <rule>포커스 트랩, 닫기 정책 일관성 확인.</rule>
        </row>
        <row index="9">
          <item>토스트</item>
          <value>`자동 닫힘 6000ms`</value>
          <usage>피드백</usage>
          <rule>중복 토스트 스팸 방지(동일 메시지 합치기).</rule>
        </row>
        <row index="10">
          <item>표 기능</item>
          <value>`정렬/페이지/빈 상태`</value>
          <usage>Admin 목록</usage>
          <rule>로딩/에러/빈 상태 UI 포함.</rule>
        </row>
        <row index="11">
          <item>다국어(영문)</item>
          <value>`문장 길이 1.3x`</value>
          <usage>KO/EN</usage>
          <rule>영문 길이 증가 시 줄바꿈/오버플로 처리 확인.</rule>
        </row>
      </rows>
    </table>
  </section>
  <section id="assumptions" title="가정(Assumptions)" level="2" raw="가정(Assumptions)">
    <table order="1">
      <columns>
        <column key="item">항목</column>
        <column key="value">값(HEX·px·ms)</column>
        <column key="usage">사용처</column>
        <column key="rule">규칙</column>
      </columns>
      <rows>
        <row index="1">
          <item>폰트</item>
          <value>`Noto Sans KR 기반`</value>
          <usage>전체</usage>
          <rule>실제 브랜드 폰트가 있으면 동일 토큰 키로 교체.</rule>
        </row>
        <row index="2">
          <item>다크 모드</item>
          <value>`미제공`</value>
          <usage>전체</usage>
          <rule>요구 범위에 없으므로 라이트 모드만 정의.</rule>
        </row>
        <row index="3">
          <item>아이콘 세트</item>
          <value>`Lucide/Heroicons 중 1개`</value>
          <usage>전체</usage>
          <rule>구현 시 하나로 고정(혼용 금지).</rule>
        </row>
        <row index="4">
          <item>모달 닫기 정책</item>
          <value>`기본: overlay click close`</value>
          <usage>Modal/Drawer</usage>
          <rule>중요한 확인 플로우만 예외 처리.</rule>
        </row>
        <row index="5">
          <item>테이블 zebra</item>
          <value>`기본 off`</value>
          <usage>Admin Table</usage>
          <rule>데이터 밀도가 높으면 `#F8FAFC` zebra 옵션 적용.</rule>
        </row>
      </rows>
    </table>
  </section>
</uiUxSpec>
```
