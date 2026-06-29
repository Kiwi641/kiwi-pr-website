export default function InquiryPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="w-12 h-0.5 bg-kiwi mb-6" />
      <h1 className="text-4xl md:text-5xl font-black mb-4">문의</h1>
      <p className="text-gray-500 mb-12 text-lg">
        아래 양식을 작성해 주시면 영업일 기준 1–2일 이내 답변 드립니다.
      </p>

      <iframe
        src="https://docs.google.com/forms/d/10rS2P9mn_5mvoUYjF8YBTxr6uYNH__201TGEUeJuSkA/viewform?embedded=true"
        width="100%"
        height="900"
        className="border-0"
        title="문의 양식"
      >
        Loading…
      </iframe>
    </div>
  );
}
