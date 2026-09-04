const navItems = ["TOP", "PRODUCTS", "COMPANY"];

export function Header() {
  return (
    <header className="bg-[#1c254c] text-white">
      <div className="mx-auto flex h-[65px] max-w-[980px] items-center justify-between px-2 md:h-[91px] md:px-0">
        <div>
          <p className="mb-1 text-[10px] leading-none md:text-[13px]">
            美と健康を、日本品質で支える | AT BANK株式会社
          </p>
          <img
            src="/images/001-abef7fff-logo_white_edited.png"
            alt="AT BANK"
            className="hidden h-10 w-[221px] object-contain md:block"
          />
          <img
            src="/images/042-62978004-logo_white_edited.png"
            alt="AT BANK"
            className="h-[30px] w-[170px] object-contain md:hidden"
          />
        </div>
        <nav className="hidden gap-[52px] text-[13px] leading-[26px] md:flex">
          {navItems.map((item) => (
            <a href={item === "TOP" ? "#" : `#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
