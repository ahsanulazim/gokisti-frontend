import Image from "next/image";

const page = () => {
  return (
    <main>
      <div className="relative">
        <div className="absolute inset-0  flex items-start max-md:justify-center md:items-center">
          <div className="max-w-360 mx-auto px-5 text-white w-full max-md:mt-30">
            <div className="md:max-w-xl max-md:text-center space-y-3 md:space-y-5">
              <h1 className="text-3xl xs:text-5xl lg:text-7xl font-semibold tracking-tight text-pretty md:leading-15 lg:leading-20">
                মাত্র কয়েক মিনিটেই পান <span className="italic">দ্রুত</span>{" "}
                পার্সোনাল ও বিজনেস
                <span className="relative inline-block ml-3 md:ml-5 before:absolute before:-inset-1 before:block before:-skew-3 before:bg-main-secondary">
                  <span className="relative text-main">লোন</span>
                </span>
              </h1>
              <p className="max-sm:text-sm lg:text-lg text-pretty">
                সহজ শর্ত, স্বল্প সুদের হার এবং কোনো গোপন চার্জ ছাড়াই শতভাগ
                অনলাইন আবেদন প্রক্রিয়া ।
              </p>
              <div className="space-x-5">
                <div className="aura">
                  <button className="btn btn-main-secondary lg:btn-lg">
                    আবেদন করুন
                  </button>
                </div>
                <button className="btn lg:btn-lg btn-outline" data-theme="dark">
                  আবেদনের অবস্থা
                </button>
              </div>
            </div>
          </div>
        </div>
        <picture>
          <source media="(min-width: 768px)" srcSet="/branding/hero-2.jpg" />
          <img src="/branding/hero-3.jpg" className="w-full" alt="hero image" />
        </picture>
      </div>
    </main>
  );
};

export default page;
