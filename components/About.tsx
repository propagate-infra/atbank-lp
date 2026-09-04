import { SectionTitle } from "./SectionTitle";
import { ShopBanner } from "./ShopBanner";

export function About() {
  return (
    <section className="bg-[#1c254c] md:bg-[#2d3d70]">
      <ShopBanner />
      <div className="relative mx-auto flex max-w-[980px] px-5 pb-[59px] pt-[29px] text-white md:min-h-[726px] md:px-0 md:py-[100px]">
        <div className="max-w-[530px]">
          <SectionTitle
            className="text-[30px] md:text-[60px]"
            segments={[
              { text: "ABO", color: "#f1ab18" },
              { text: "UT", color: "#e66e51" },
              { text: "US", color: "#d81e73" },
            ]}
          />
          <h2 className="mt-[17px] whitespace-pre-line text-[16px] font-bold leading-[1.2] md:mt-[38px] md:text-[40px]">
            美と健康を支える パートナーとして
          </h2>
          <p className="mt-[14px] font-oswald text-[15px] leading-none md:mt-4 md:text-[30px]">
            Your Partner in Beauty and Wellness
          </p>
          <div className="mt-[32px] space-y-3 text-[12px] leading-[1.45] md:mt-[54px] md:space-y-4 md:text-[16px] md:leading-[1.4]">
            <p>AT BANK株式会社は、美と健康を支えるサプリメントや健康食品の企画・開発を行っています。</p>
            <p>忙しい毎日の中でも手軽に続けられる製品づくりを通じて、お客様の健やかな生活をサポートします。</p>
            <p>Supporting Beauty and Wellness We create supplements and health products for a healthier everyday life.</p>
          </div>
        </div>
        <img
          src="/images/039-ab1d756c-e1b349_909406f3a3ca479580fecf6187505bab_mv2.jpeg"
          alt=""
          className="absolute right-[-210px] top-[42px] hidden h-[167px] w-[388px] rounded object-cover md:block"
        />
        <img
          src="/images/005-f3c577fe-icon_edited.png"
          alt=""
          className="absolute bottom-8 right-11 hidden h-[313px] w-[230px] object-contain md:block"
        />
        <img
          src="/images/006-cdc4697a-icon_edited_edited.png"
          alt=""
          className="absolute bottom-[193px] right-[170px] hidden h-[87px] w-[98px] object-contain md:block"
        />
        <img
          src="/images/050-3347c42d-icon_edited_edited.png"
          alt=""
          className="absolute bottom-[214px] right-[30px] h-[131px] w-24 object-contain md:hidden"
        />
      </div>
    </section>
  );
}
