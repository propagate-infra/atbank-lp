export function ShopBanner({ className = "" }: { className?: string }) {
  return (
    <div className={`md:hidden ${className}`}>
      <div className="relative mx-auto h-[257px] w-full max-w-[320px] overflow-hidden">
        <img
          src="/images/046-208cb4fe-ChatGPT_Image_2026_7_9__13_59_26-removebg-preview.png"
          alt=""
          className="absolute left-0 top-8 h-[77px] w-[316px] object-contain"
        />
        <img
          src="/images/049-e01099ee-ChatGPT_Image_2026_7_9__14_02_51-removebg-preview_edited.png"
          alt=""
          className="absolute left-11 top-[51px] h-[15px] w-[230px] object-contain"
        />
        <p className="absolute left-10 top-[72px] w-60 text-center text-[15px] font-bold leading-none text-[#1c254c]">
          公式オンラインショップはこちら▼
        </p>
        <img
          src="/images/047-a9aaa300-ChatGPT_Image_2026_7_9__13_41_01-removebg-preview.png"
          alt=""
          className="absolute left-0 top-[104px] h-[153px] w-[316px] object-contain"
        />
        <img
          src="/images/048-7ccd3691-e1b349_909406f3a3ca479580fecf6187505bab_mv2.jpeg"
          alt=""
          className="absolute left-[19px] top-[120px] h-[121px] w-[283px] rounded object-cover"
        />
      </div>
    </div>
  );
}
