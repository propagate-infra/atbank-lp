import { SectionTitle } from "./SectionTitle";

const products = [
  {
    kana: "ルキュア",
    name: "LUQUER",
    image: "014-ef12fd1f-IMG_8871.png",
    mobileImage: "068-7127ec1d-IMG_8871.png",
    spec: "１箱 15本入り (リポソームルテイン+ ケルセチンと乳酸菌)",
    desc: ["エイジング・健康維持をトータルに", "サポートするインナーケアサプリ"],
    en: ["Inner care supplements for total aging", "and immune support."],
  },
  {
    kana: "コフェリア",
    name: "QOFELIA",
    image: "015-c80b2da6-item_edited.png",
    mobileImage: "069-42b90706-item_edited.png",
    spec: "１箱30本入り\n(リポソーム鉄＋免疫＋ フェムケアサプリメント)",
    desc: ["体の健康をトータルサポート", "サプリメント"],
    en: ["Supplements that provide total", "support for your health"],
  },
  {
    kana: "フェムリット",
    name: "FEMLIT",
    image: "016-67911b7e-item_edited.png",
    mobileImage: "070-c05ed8b9-item_edited.png",
    spec: "(プロテインゼリー)",
    desc: ["美しさと健康を支える手軽な", "プロテインゼリー"],
    en: ["A convenient protein jelly that", "supports beauty and health"],
  },
  {
    kana: "",
    name: "黒胡麻ひとつ",
    image: "017-f5058521-gumi_edited.png",
    mobileImage: "071-1617f121-gumi_edited.png",
    spec: "(黒胡麻グミサプリ)",
    desc: ["1粒でセサミン10mgを摂取できる", "黒胡麻グミ。"],
    en: ["Black sesame gummy candy that", "provides 10mg of sesamin in one piece."],
  },
  {
    kana: "ブルーミー",
    name: "BLOOMY",
    image: "018-e40285be-IMG_0389.png",
    mobileImage: "072-f42e782a-IMG_0389.png",
    spec: "1箱50ml×10本 (500ml) (花粉・アレルギー対策ドリンク)",
    desc: ["毎日の健康をサポートするドリンク"],
    en: ["A drink with plant-based lactic acid bacteria K-2 and vitamin D", "to support your daily health"],
  },
];

export function Products() {
  return (
    <section id="products" className="bg-[#1c254c] text-white md:bg-[#2d3d70]">
      <div className="mx-auto max-w-[980px] px-5 py-[50px] md:px-0 md:py-[106px]">
        <SectionTitle
          className="text-[30px] md:text-[60px]"
          segments={[
            { text: "PRO", color: "#f1ab18" },
            { text: "DU", color: "#e66e51" },
            { text: "CTS", color: "#d81e73" },
          ]}
        />
        <div className="mt-[21px] max-w-[875px] text-[13px] leading-[1.6] md:mt-[36px] md:text-[16px]">
          <p>
            当社のブランド<span className="text-[#f1ab18]">QOFLE</span>
            <span className="text-[#f1ab18]">(コフレ)</span>
            には宝石箱、小箱といった意味があり、美と健康に役立つものを商品に詰め込んでお客様にお届けするという想いで立ち上げました。
          </p>
          <p className="mt-4 text-[11px] md:text-[13px]">
            Our brand QOFLE (Coffret) means a jewel box or small box, and was established with the idea of delivering products packed with things useful for beauty and health to our customers.
          </p>
        </div>
        <div className="mt-[30px] grid gap-[32px] md:mt-[30px] md:grid-cols-4 md:gap-[16px]">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
        <div className="mt-[44px] grid gap-[32px] md:mt-[58px] md:grid-cols-4 md:gap-[16px]">
          <ProductCard product={products[4]} />
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <article className="flex flex-col items-center text-center">
      <div className="flex h-[190px] items-end justify-center md:h-[270px]">
        <img
          src={`/images/${product.image}`}
          alt=""
          className="hidden max-h-[270px] max-w-[175px] object-contain md:block"
        />
        <img
          src={`/images/${product.mobileImage}`}
          alt=""
          className="max-h-[192px] max-w-[140px] object-contain md:hidden"
        />
      </div>
      {product.kana && <p className="mt-[12px] text-[14px] leading-none md:text-[13px]">{product.kana}</p>}
      <h3 className="mt-3 font-oswald text-[24px] leading-none">{product.name}</h3>
      <p className="mt-4 min-h-[45px] whitespace-pre-line text-[13px] leading-[1.45] md:text-[13px]">{product.spec}</p>
      <p className="mt-4 text-[13px] leading-[1.75] md:text-[12px]">
        [GMP認証商品]
      </p>
      <p className="mt-4 text-[13px] leading-[1.75] md:text-[12px]">
        {product.desc.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <p className="mt-4 text-[13px] leading-[1.75] md:text-[12px]">
        {product.en.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <a className="mt-5 inline-flex h-[41px] w-[182px] items-center justify-center rounded-full border border-white text-[13px] leading-none text-white">
        詳細はこちら
      </a>
    </article>
  );
}
