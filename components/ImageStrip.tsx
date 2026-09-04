const desktopImages = [
  "008-83180eb0-11062b_fc984e35a23643a086325bb0c6147a5b_mv2.jpeg",
  "009-3511a2f2-11062b_77d0f539040d4c14a3b2a5006a127871_mv2.jpg",
  "010-2413a6e5-11062b_a731b94bee30461ab8b968b3a6381307_mv2.jpeg",
  "011-ee893067-11062b_1881ef79d05e480fbc827c4de0e63bd6_mv2.jpg",
  "012-c1bdaa5f-11062b_3c4693822f974b788920794d6d085b60_mv2.jpg",
  "013-23723f88-11062b_4329faa8a7184c0a948d7a5d216a9682_mv2.jpg",
];

const mobileImages = [
  "051-243261ad-11062b_fc984e35a23643a086325bb0c6147a5b_mv2.jpeg",
  "052-0bd2cc66-11062b_77d0f539040d4c14a3b2a5006a127871_mv2.jpg",
  "053-30e5bc09-11062b_a731b94bee30461ab8b968b3a6381307_mv2.jpeg",
  "054-1f1204e3-11062b_1881ef79d05e480fbc827c4de0e63bd6_mv2.jpg",
  "055-2b9f7f1d-11062b_3c4693822f974b788920794d6d085b60_mv2.jpg",
  "056-2121af02-11062b_4329faa8a7184c0a948d7a5d216a9682_mv2.jpg",
];

export function ImageStrip() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="hidden h-[300px] items-center md:flex">
        <div className="flex -translate-x-[261px] gap-2">
          {[...desktopImages, ...desktopImages].map((image, index) => (
            <img key={`${image}-${index}`} src={`/images/${image}`} alt="" className="h-[299px] w-[449px] object-cover" />
          ))}
        </div>
      </div>
      <div className="flex h-[107px] items-center overflow-hidden md:hidden">
        <div className="flex -translate-x-[85px] gap-2">
          {[...mobileImages, ...mobileImages].map((image, index) => (
            <img key={`${image}-${index}`} src={`/images/${image}`} alt="" className="h-[105px] w-[158px] object-cover" />
          ))}
        </div>
      </div>
    </section>
  );
}
