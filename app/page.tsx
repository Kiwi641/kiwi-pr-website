import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-black text-white flex flex-col justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/75" />
      <div className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-3xl">
          <div className="w-16 h-0.5 bg-kiwi mb-10" />
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-8">
            KIWI<br />
            <span className="text-kiwi">PUBLIC</span><br />
            RELATIONS
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-xl leading-relaxed">
            K-brand social media marketing for global audiences.
          </p>
          <p className="text-base text-gray-500 mb-12 max-w-xl leading-relaxed">
            해외 홍보를 원하는 국내 스타트업, 중소기업의 파트너 키위코퍼레이션입니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/about"
              className="inline-block border border-white text-white px-8 py-3 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
            >
              Learn More
            </Link>
            <Link
              href="/inquiry"
              className="inline-block bg-kiwi text-white px-8 py-3 text-sm font-semibold hover:bg-kiwi-dark transition-colors"
            >
              문의하기
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
