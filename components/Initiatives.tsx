import { SectionTitle } from "./SectionTitle";

const items = [
  {
    num: "01",
    color: "#f0aa19",
    title: "国産原料・国内製造",
    body: [
      "私たちはにこだわり、によって、安心して続けられる製品づくりを追求しています。さらに、毎日続けたくなる「」にもこだわり、商品をお届けしています。",
      "厳選した国産原料と国内製造",
      "日本品質",
      "美味しさ",
      "品質・安全性・味のすべてに妥協しない",
    ],
    en: ["Made with carefully selected domestic ingredients and manufactured in Japan, with a commitment to quality, safety, and great taste.", "Made in Japan"],
    images: ["020-cd894057-112e09_31bba2065b4e4322bb0fb4114e25dc66_mv2.jpeg", "019-7a3d7993-icon_edited_edited.png"],
    mobileImages: ["060-f47a5ac5-112e09_31bba2065b4e4322bb0fb4114e25dc66_mv2.jpeg", "061-cb3e6c90-icon_edited_edited.png"],
  },
  {
    num: "02",
    color: "#e66c51",
    title: "GMP認定工場で製造",
    body: [
      "AT BANKの商品はでのみ製造しています。原料の受け入れから製造・出荷まで、のもとで生産し、しています。安心して続けていただける製品づくりのため、製造環境にもこだわっています。",
      "GMP認定工場",
      "厳格な品質管理",
      "安全性と品質を徹底的に追求",
    ],
    en: ["Manufactured exclusively in GMP-certified facilities under strict quality standards to ensure safety and reliability."],
    images: ["021-6178992d-ChatGPT_Image_2026_5_12__14_35_11.png"],
    mobileImages: ["062-8ff456c1-ChatGPT_Image_2026_5_12__14_35_11.png"],
    extra: ["022-1dc8824b-_____.jpg", "023-3aa183a6-___.jpg", "024-d3e0954e-___edited.png"],
    mobileExtra: ["063-d9eb9274-_____.jpg", "064-f828e3ca-___.jpg", "065-96af5cc6-___edited.png"],
  },
  {
    num: "03",
    color: "#d81e72",
    title: "Japan Heartへの寄付",
    body: [
      "売上の一部をへ寄付しています。お客様のご購入が、国内外でにつながります。商品を通じて、誰かの未来や笑顔を支える社会貢献活動にも取り組んでいます。",
      "Japan Heart",
      "医療支援を必要とする子どもたちやご家族への支援",
    ],
    en: [
      "Supporting Japan Heart",
      "A portion of our sales is donated to Japan Heart, helping support children and families in need of medical care and creating a brighter future through every purchase.",
    ],
    images: ["026-d00d4446-Japan_Heart.png", "025-da8aa1d3-AdobeStock_237143911.jpeg"],
    mobileImages: ["066-25a6e544-Japan_Heart.png", "067-dd0f262d-AdobeStock_237143911.jpeg"],
  },
];

export function Initiatives() {
  return (
    <section id="company" className="bg-[#f3f5f7] text-[#0f3562]">
      <div className="mx-auto max-w-[980px] px-5 py-[55px] md:px-0 md:py-[88px]">
        <div className="text-center">
          <SectionTitle
            className="text-[30px] md:text-[60px]"
            segments={[
              { text: "OUR", color: "#f1ab18" },
              { text: "3", color: "#fff" },
              { text: " I", color: "#e66c51" },
              { text: "NITI", color: "#e66d51" },
              { text: "ATIVES", color: "#d81e73" },
            ]}
          />
          <p className="mx-auto mt-[19px] max-w-[814px] text-[12px] font-bold leading-[1.75] text-[#1c254c] md:mt-[28px] md:text-[20px] md:leading-[2]">
            美しさと健康を支えるために、私たちは品質へのこだわりを何よりも大切にしています。原料選定から製造管理、そして社会貢献活動に至るまで、一つひとつに誠実に向き合い、信頼される製品づくりを追求しています。
          </p>
          <p className="mx-auto mt-3 max-w-[816px] text-[11px] leading-[1.7] text-[#1c254c] md:mt-5 md:text-[15px] md:leading-[2]">
            To support beauty and wellness, we place the highest value on quality in everything we do. From carefully selecting ingredients and maintaining rigorous manufacturing standards to contributing to society, we are committed to creating products that inspire trust and confidence.
          </p>
        </div>
        <div className="mt-[30px] space-y-[58px] md:mt-[58px] md:space-y-[48px]">
          {items.map((item) => (
            <InitiativeItem key={item.num} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InitiativeItem({ item }: { item: (typeof items)[number] }) {
  return (
    <article className="bg-white px-5 py-[30px] md:px-[121px] md:py-[32px]">
      <p className="text-center font-oswald text-[40px] leading-none md:text-[70px]" style={{ color: item.color }}>
        {item.num}
      </p>
      <h3 className="mt-[24px] text-center text-[22px] font-black leading-[1.25] md:text-[50px]">
        {item.title === "GMP認定工場で製造" ? (
          <>
            <span className="text-[#e66c51]">GMP認定</span>工場で製造
          </>
        ) : item.title === "Japan Heartへの寄付" ? (
          <>
            <span className="text-[#d81e72]">Japan Heart</span>への寄付
          </>
        ) : (
          item.title
        )}
      </h3>
      <div className="mt-[28px] grid gap-6 md:grid-cols-[1fr_358px] md:items-start md:gap-10">
        <div>
          <div className="space-y-2 text-[13px] font-bold leading-[1.6] md:text-[16px]">
            {item.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="mt-6 space-y-2 text-[14px] leading-[1.55] text-[#2d2f34] md:text-[13px] md:text-[#0f3562]">
            {item.en.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center gap-3">
          {item.images.map((image, index) => (
            <img
              key={image}
              src={`/images/${image}`}
              alt=""
              className={`${index === 1 && item.num === "01" ? "w-[134px]" : "w-full"} hidden object-contain md:block`}
            />
          ))}
          {item.mobileImages.map((image, index) => (
            <img
              key={image}
              src={`/images/${image}`}
              alt=""
              className={`${index === 1 && item.num === "01" ? "w-[90px]" : "w-full"} object-contain md:hidden`}
            />
          ))}
        </div>
      </div>
      {item.extra && (
        <>
          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {item.extra.map((image) => (
              <img key={image} src={`/images/${image}`} alt="" className="hidden h-[159px] w-full object-cover md:block" />
            ))}
            {item.mobileExtra?.map((image) => (
              <img key={image} src={`/images/${image}`} alt="" className="h-auto w-full object-cover md:hidden" />
            ))}
          </div>
          <div className="mt-7 bg-[#f1ab18] px-5 py-7 text-center md:px-12">
            <h4 className="text-[24px] font-black leading-none md:text-[60px]">
              GMP<span className="ml-2 text-[19px] text-white md:text-[35px]">認定とは</span>
            </h4>
            <p className="mt-5 text-left text-[12px] font-bold leading-[2] text-[#1c254c] md:text-[18px]">
              GMPとは、の略称です。 原料の受け入れから製造、出荷に至る全工程において、“製品の安定性を考慮して作られ、一定の品質が保たれるように定められた管理システム”の事です。
            </p>
            <p className="mt-2 text-left text-[12px] font-bold leading-[1.7] text-[#1c254c] md:text-[18px]">
              Good Manufacturing Practice（適正製造規範）
            </p>
          </div>
        </>
      )}
    </article>
  );
}
