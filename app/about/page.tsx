import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="max-w-3xl">
        <div className="w-12 h-0.5 bg-kiwi mb-6" />
        <h1 className="text-4xl md:text-5xl font-black mb-10">About Us</h1>

        <div className="mb-16 space-y-5">
          {[
            {
              label: "01",
              title: "회사 소개",
              body: "키위코퍼레이션은 영미권 국가의 시청자 및 고객층을 확보하고자 하는 국내 기업과 콘텐츠 크리에이터를 위해 소셜미디어 콘텐츠 제작 및 페이지 관리 서비스를 제공하는 해외 전문 마케팅 기업입니다.",
            },
            {
              label: "02",
              title: "강점",
              body: "키위코퍼레이션의 강점은 영미권 문화와 영어를 현지인 수준으로 이해하는 해외출신 프로젝트 매니저(PM)와 국내 기업 소셜미디어 운영 경험을 보유한 PD들의 밸런스입니다. 이를 통해 고객사의 브랜드 이미지를 훼손하지 않으면서도 해외 시청자에게 자연스럽게 어필하는 콘텐츠를 제작합니다.",
            },
            {
              label: "03",
              title: "제공 서비스",
              body: "기존 콘텐츠의 번역 및 현지화부터 숏폼 영상과 포스트의 신규 제작까지, 자문형 기본 서비스부터 촬영·편집·페이지 관리를 모두 포함한 통합 서비스까지 고객사에 맞춤화된 솔루션을 제공합니다.",
            },
          ].map((item) => (
            <div key={item.label} className="border border-gray-200 p-8">
              <div className="flex items-start gap-5">
                <span className="text-kiwi font-black text-base w-8 shrink-0 mt-0.5">
                  {item.label}
                </span>
                <div>
                  <h2 className="font-bold text-lg mb-3">{item.title}</h2>
                  <p className="text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border border-gray-200 p-7 hover:border-kiwi transition-colors group flex items-center justify-between gap-8">
          <div>
            <h3 className="font-bold text-lg mb-2 group-hover:text-kiwi transition-colors">
              회사 소개서
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Download our company profile to learn more about our services,
              team, and approach to international social media marketing.
            </p>
          </div>
          <a
            href="/company-profile.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-kiwi hover:underline shrink-0"
          >
            View Slideshow →
          </a>
        </div>
      </div>
    </div>
  );
}
