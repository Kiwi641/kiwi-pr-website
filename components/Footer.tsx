import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          <div>
            <div className="border border-white px-3 py-1.5 flex flex-col items-center leading-tight mb-4">
              <span className="font-black text-lg tracking-widest">KIWI</span>
              <span className="text-[9px] tracking-widest uppercase text-gray-400">Public Relations</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              K-Brand Social Media Marketing<br />for Global Audiences
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-1">Navigation</p>
            <Link href="/about" className="text-sm text-gray-400 hover:text-white transition-colors">About Us</Link>
            <Link href="/faq" className="text-sm text-gray-400 hover:text-white transition-colors">FAQ</Link>
            <Link href="/pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</Link>
            <Link href="/inquiry" className="text-sm text-gray-400 hover:text-white transition-colors">문의</Link>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-800 space-y-3">
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-500">
            <span><span className="text-gray-400">사업자명</span> &nbsp;키위코퍼레이션 (Kiwi Corp.)</span>
            <span><span className="text-gray-400">대표자</span> &nbsp;김현준</span>
            <span><span className="text-gray-400">사업자등록번호</span> &nbsp;676-22-02321</span>
            <span><span className="text-gray-400">통신판매업 신고번호</span> &nbsp;2025-전주완산-0902</span>
            <span><span className="text-gray-400">Contact</span> &nbsp;marketing@kiwicorp.co.kr</span>
          </div>
          <p className="text-xs text-gray-600">© 2025 Kiwi Public Relations. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
