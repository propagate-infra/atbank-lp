const navItems = ["TOP", "PRODUCTS", "COMPANY"];

export function Footer() {
  return (
    <footer className="bg-white text-[#2d2f34]">
      <div className="mx-auto flex max-w-[980px] flex-col px-5 py-[44px] md:px-0 md:py-[50px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <img
            src="/images/040-3da8930f-logo_edited.png"
            alt="AT BANK"
            className="hidden h-[45px] w-[242px] object-contain md:block"
          />
          <img
            src="/images/085-435e58a3-logo_edited.png"
            alt="AT BANK"
            className="mx-auto h-[31px] w-[170px] object-contain md:hidden"
          />
          <nav className="hidden gap-[74px] text-[13px] leading-[26px] text-[#1c254c] md:flex">
            {navItems.map((item) => (
              <a href={item === "TOP" ? "#" : `#${item.toLowerCase()}`} key={item}>
                {item}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-[42px] text-[12px] leading-[1.8] md:mt-[55px] md:text-[13px]">
          名古屋市中区栄三丁目2-3 日興證券ビル
        </p>
        <p className="mt-[24px] text-[11px] leading-[1.8] md:mt-[48px] md:text-[13px]">©AT BANK Inc.</p>
      </div>
    </footer>
  );
}
