import { ShopBanner } from "./ShopBanner";

const categories = [
  {
    image: "035-a64ca598-ee986c_6d91ba4a43e84f71a354c1ef38fc4b09_mv2.png",
    mobileImage: "081-971f663b-ee986c_6d91ba4a43e84f71a354c1ef38fc4b09_mv2.png",
    en: "Aging & Immune Support",
    ja: "インナーケアサプリ",
  },
  {
    image: "036-c8218d64-112e09_4d329237bfb14026a60dafdd99aadbf8_mv2.jpg",
    mobileImage: "082-50efcdce-112e09_4d329237bfb14026a60dafdd99aadbf8_mv2.jpg",
    en: "Iron products",
    ja: "鉄分商品",
  },
  {
    image: "037-1fad68e0-112e09_eb51c8743da5483da1cd83814efa0785_mv2.jpg",
    mobileImage: "083-f677a781-112e09_eb51c8743da5483da1cd83814efa0785_mv2.jpg",
    en: "Protein products",
    ja: "プロテイン商品",
  },
  {
    image: "038-a25fee41-112e09_5be9f3094763413190a2f9f0a72f12c2_mv2.png",
    mobileImage: "084-83c320d6-112e09_5be9f3094763413190a2f9f0a72f12c2_mv2.png",
    en: "B.S. gummy",
    ja: "黒胡麻グミサプリ",
  },
];

export function CategoryLinks() {
  return (
    <section className="bg-[#1c254c] md:bg-[#2d3d70]">
      <div className="mx-auto grid max-w-[980px] gap-3 px-5 pt-0 md:grid-cols-4 md:gap-3 md:px-0 md:py-9">
        {categories.map((category) => (
          <article key={category.en} className="relative h-[173px] overflow-hidden md:h-[267px]">
            <img src={`/images/${category.image}`} alt="" className="hidden h-full w-full object-cover md:block" />
            <img src={`/images/${category.mobileImage}`} alt="" className="h-full w-full object-cover md:hidden" />
            <div className="absolute inset-0 bg-black/15" />
            <div className="absolute left-[15px] top-[80px] text-white md:left-[10px] md:top-[144px]">
              <h3 className="font-oswald text-[23px] leading-[1.05] md:text-[25px]">{category.en}</h3>
              <p className="mt-3 text-[13px] font-bold leading-none md:text-[16px]">{category.ja}</p>
            </div>
          </article>
        ))}
      </div>
      <ShopBanner className="bg-white pt-7" />
    </section>
  );
}
