import Link from "next/link";

const packages = [
  {
    name: "Post Focused",
    tagline: "Build your brand image",
    description:
      "Suitable for a company that wants to establish a strong, consistent brand image through polished visual content.",
    contents: "3 posts / week  +  1 reel / week",
    price: "500,000",
    features: [
      "Weekly contents proposal (Monday AM)",
      "Proposal finalised by Monday PM",
      "Content delivered by Wednesday PM",
      "Content confirmed and uploaded",
      "Monthly performance report",
      "Monthly meeting (biweekly if needed)",
    ],
    highlight: false,
  },
  {
    name: "Reels Focused",
    tagline: "Grow your audience",
    description:
      "Suitable for a company that already has a brand image but wants to gain new audiences through short-form video.",
    contents: "3 reels / week  +  1 post / week",
    price: "500,000",
    features: [
      "Weekly contents proposal (Monday AM)",
      "Proposal finalised by Monday PM",
      "Content delivered by Wednesday PM",
      "Content confirmed and uploaded",
      "Monthly performance report",
      "Monthly meeting (biweekly if needed)",
    ],
    highlight: true,
  },
  {
    name: "Start-up Intensive",
    tagline: "Launch your presence",
    description:
      "Suitable for a very early-stage start-up that has a product but lacks a marketing strategy and target audience.",
    contents: "7 reels / week  +  3 posts / week",
    price: "1,000,000",
    features: [
      "Weekly contents proposal (Monday AM)",
      "Proposal finalised by Monday PM",
      "Content delivered by Wednesday PM",
      "Content confirmed and uploaded",
      "Monthly performance report",
      "Biweekly meeting (weekly if needed)",
    ],
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="w-12 h-0.5 bg-kiwi mb-6" />
      <h1 className="text-4xl md:text-5xl font-black mb-4">Pricing</h1>
      <p className="text-gray-500 mb-16 max-w-2xl leading-relaxed">
        Transparent pricing for every stage of your brand&apos;s growth. All packages
        follow the same structured weekly workflow — so your content is always
        planned, approved, and delivered on time.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            className={`border p-8 flex flex-col ${
              pkg.highlight ? "border-kiwi" : "border-gray-200"
            }`}
          >
            {pkg.highlight && (
              <div className="text-xs font-bold text-kiwi uppercase tracking-widest mb-4">
                Most Popular
              </div>
            )}
            <h2 className="text-2xl font-black mb-1">{pkg.name}</h2>
            <p className="text-sm font-semibold text-kiwi mb-4">{pkg.tagline}</p>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              {pkg.description}
            </p>
            <div className="text-xs font-semibold bg-gray-100 px-3 py-2 mb-7 tracking-wide">
              {pkg.contents}
            </div>

            <ul className="space-y-2.5 mb-10 flex-1">
              {pkg.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                  <span className="text-kiwi shrink-0 mt-0.5">✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="border-t border-gray-200 pt-6">
              <div className="text-3xl font-black">₩{pkg.price}</div>
              <div className="text-sm text-gray-400 mt-0.5">per month</div>
            </div>
          </div>
        ))}
      </div>

      <div className="border border-gray-200 bg-gray-50 p-6 mb-10">
        <p className="text-sm text-gray-600 leading-relaxed">
          <span className="font-semibold text-gray-900">Note: </span>
          Pricing may vary based on initial consultation meetings and package
          personalisation. Contact us to discuss a plan tailored to your
          specific needs.
        </p>
      </div>

      <Link
        href="/inquiry"
        className="inline-block bg-black text-white px-8 py-3 text-sm font-semibold hover:bg-kiwi transition-colors"
      >
        문의하기
      </Link>
    </div>
  );
}
