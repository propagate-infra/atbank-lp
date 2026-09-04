import { SectionTitle } from "./SectionTitle";

const news = [
  {
    image: "027-7e955763-ChatGPT_Image_2026_7_9__10_49_17.png",
    mobileImage: "073-4d27fdb7-ChatGPT_Image_2026_7_9__10_49_17.png",
    date: "2026.07.02",
    lines: ["美ST 7月17日発売に 弊社商品が紹介されました。"],
  },
  {
    image: "028-6238af56-ChatGPT_Image_2026_6_10__17_25_50.png",
    mobileImage: "074-ba3ca9d8-ChatGPT_Image_2026_6_10__17_25_50.png",
    date: "2026.06.10",
    lines: ["6月に株式増資を行いました。", "法人番号：T9010001204144", "会社設立：2019年9月20日 / 本社移転：2025年5月"],
  },
  {
    image: "029-c66da27b-ChatGPT_Image_2026_5_12__14_20_38.png",
    mobileImage: "075-2eb4d215-ChatGPT_Image_2026_5_12__14_20_38.png",
    date: "2026.05.12",
    lines: ["美ST 8月販売号に弊社商品掲載"],
  },
  {
    image: "030-7a12c725-ChatGPT_Image_2026_4_10__17_09_46.png",
    mobileImage: "076-51560be7-ChatGPT_Image_2026_4_10__17_09_46.png",
    date: "2026.04.10",
    lines: ["近日、花粉症対策ドリンク発売予定"],
  },
  {
    image: "031-c02bb943-Japan_Heart.png",
    mobileImage: "077-fb545246-Japan_Heart.png",
    date: "2026.03.05",
    lines: ["売上金の一部を Japan Heartに寄付しています。"],
  },
  {
    image: "032-3bc2c4fe-IMG_8871-NEWS.png",
    mobileImage: "078-1e0fb8a7-IMG_8871-NEWS.png",
    date: "2026.01.23",
    lines: ["エイジング・健康維持をトータルにサポートするインナーケアサプリ「LUQUER」を発売しました。"],
  },
  {
    image: "033-e2ac4103-gumi_edited_edited_edited_edited.png",
    mobileImage: "079-f26fcd88-gumi_edited_edited_edited_edited.png",
    date: "2025.09.11",
    lines: ["黒胡麻グミサプリが完成いたしました。", "もうまもなく発売予定です。"],
  },
  {
    image: "034-4af03541-11.png",
    mobileImage: "080-2a160544-11.png",
    date: "2025.08.20",
    lines: ["サイトをリニューアルいたしました。"],
  },
];

export function News() {
  return (
    <section className="bg-[#f3f5f7]">
      <div className="mx-auto max-w-[980px] px-5 py-[66px] md:px-0 md:py-[150px]">
        <div className="grid gap-8 md:grid-cols-[430px_1fr] md:gap-8">
          <div className="md:sticky md:top-8 md:self-start">
            <SectionTitle
              className="text-center text-[30px] md:text-left md:text-[60px]"
              segments={[
                { text: "N", color: "#f1ab18" },
                { text: "EW", color: "#e66e51" },
                { text: "S", color: "#d81e73" },
              ]}
            />
            <p className="mt-[29px] text-[12px] leading-[1.55] text-[#2d2f34] md:mt-[34px] md:text-[16px]">
              FEMLITやQOFELIA、黒胡麻ひとつをはじめとする製品に関する最新ニュースやイベント、企業からのお知らせをお届けします。
            </p>
            <p className="mt-3 text-[11px] leading-[1.65] text-[#2d2f34] md:text-[13px]">
              We deliver the latest news, events, and company announcements about products including FEMLIT and QOFELIA.
            </p>
          </div>
          <div className="space-y-[35px] md:space-y-[35px]">
            {news.map((item) => (
              <article key={item.date} className="grid gap-4 md:grid-cols-[194px_1fr] md:gap-[14px]">
                <img src={`/images/${item.image}`} alt="" className="hidden h-[120px] w-[194px] object-cover md:block" />
                <img src={`/images/${item.mobileImage}`} alt="" className="h-[150px] w-full object-cover md:hidden" />
                <div>
                  <div className="flex items-center gap-1 text-[13px]">
                    <span className="text-[#1c254c]">⚫︎</span>
                    <span className="text-[#1d1a1a]">お知らせ</span>
                    <span className="ml-4 text-[13px] text-[#595959] md:text-[11px]">{item.date}</span>
                  </div>
                  <div className="mt-4 space-y-2 text-[12px] leading-[1.8] text-[#2d2f34]">
                    {item.lines.map((line, index) => (
                      <p key={`${item.date}-${index}`}>{line}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
