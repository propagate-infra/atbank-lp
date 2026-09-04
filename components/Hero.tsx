const tags = ["美容ケア", "健康維持", "鉄分補給", "エイジングケア"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fbf7f5] md:min-h-[578px]">
      <img
        src="/images/000-658ba0ff-112e09_08e17f7a48374eb99e2c064c9bb1ef5b_mv2.png"
        alt=""
        className="pointer-events-none absolute inset-x-0 top-[-91px] hidden h-[900px] w-full object-cover md:block"
      />
      <img
        src="/images/041-cd7c8892-112e09_08e17f7a48374eb99e2c064c9bb1ef5b_mv2.png"
        alt=""
        className="pointer-events-none absolute inset-x-0 top-[-65px] h-[772px] w-full object-cover md:hidden"
      />
      <div className="relative mx-auto flex max-w-[980px] flex-col px-5 pb-[16px] pt-5 md:min-h-[578px] md:px-0 md:pb-0 md:pt-[72px]">
        <div className="grid max-w-[280px] grid-cols-2 gap-x-8 gap-y-[18px] md:flex md:max-w-none md:gap-[39px]">
          {tags.map((tag) => (
            <span key={tag} className="text-[14px] font-bold leading-none text-white md:text-[16px]">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="mt-[54px] text-[29px] font-black leading-[1.3] text-[#0f3562] md:mt-[31px] md:text-[60px] md:leading-[1.3]">
          <span className="text-[#e66c51]">美しさ</span>も、<span className="text-[#e66c51]">健康</span>
          <br />
          も。 毎日続けたくなる
          <br />
          インナーケア。
        </h1>
        <div className="mt-[30px] grid grid-cols-3 gap-0 md:mt-[26px] md:w-[540px] md:gap-[18px]">
          {[
            ["国産品質", "日本品質への", "こだわり"],
            ["手軽に続く", "続けやすい インナーケア", ""],
            ["GMP認定", "徹底した", "品質管理"],
          ].map(([label, sub1, sub2], index) => (
            <div key={label} className="relative flex h-[107px] flex-col items-center justify-end text-center md:h-[186px]">
              <img
                src="/images/002-99a3b873-ChatGPT_Image_2026_6_10__14_33_28-removebg-preview.png"
                alt=""
                className="absolute top-0 hidden h-[186px] w-[186px] object-contain md:block"
              />
              <img
                src="/images/043-3e7e5485-ChatGPT_Image_2026_6_10__14_33_28-removebg-preview.png"
                alt=""
                className="absolute top-0 h-[123px] w-[123px] max-w-none object-contain md:hidden"
              />
              <img
                src="/images/003-82a98802-ChatGPT_Image_2026_6_10__14_39_29-removebg-preview.png"
                alt=""
                className="absolute top-[82px] hidden h-[29px] w-[142px] object-contain md:block"
              />
              <img
                src="/images/044-b1ed7b61-ChatGPT_Image_2026_6_10__14_39_29-removebg-preview.png"
                alt=""
                className="absolute top-[57px] h-[15px] w-[88px] object-contain md:hidden"
              />
              <p className="relative text-[16px] font-bold leading-none text-[#e66c51] md:text-[18px]">
                {index === 2 ? (
                  <>
                    GMP<span>認定</span>
                  </>
                ) : (
                  label
                )}
              </p>
              <p className="relative mt-3 whitespace-pre-line text-[10px] font-bold leading-[1.4] text-[#e66c51] md:text-[13px]">
                {sub1}
                {sub2 ? `\n${sub2}` : ""}
              </p>
            </div>
          ))}
        </div>
      </div>
      <img
        src="/images/004-66fe130e-497baf_193e21bee6a94f30af70c88f433a2205_mv2.png"
        alt=""
        className="absolute bottom-0 right-0 hidden h-[578px] w-[45vw] object-cover md:block"
      />
      <img
        src="/images/045-5298f404-497baf_193e21bee6a94f30af70c88f433a2205_mv2.png"
        alt=""
        className="relative h-[173px] w-full object-cover md:hidden"
      />
    </section>
  );
}
