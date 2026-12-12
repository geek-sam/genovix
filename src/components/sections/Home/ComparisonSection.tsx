import React from "react";

const beforeItems = [
  "Disconnected clinical research processes.",
  "Delays that slow clinical development.",
  "Limited collaboration between research teams and sites.",
  "Complex trial management and coordination.",
];

const afterItems = [
  "Integrated clinical research solutions.",
  "Accelerated pathways from discovery to development.",
  "Stronger partnerships across research teams and sites.",
  "Seamless coordination for more efficient clinical trials.",
];

// Shared responsive classes, so both cards always stay the same size.
const card =
  "absolute flex h-[min(600px,calc(100svh-32px))] w-[min(450px,calc(100vw-32px))] flex-col justify-between overflow-hidden rounded-[20px] p-5 md:w-[min(450px,44vw)] md:rounded-[32px] md:p-6 lg:p-10 [@media(max-height:500px)]:p-4";

const logoRow = "mt-2 flex items-center gap-2 [@media(max-height:500px)]:mt-1";

const logoMark =
  "flex h-8 w-8 items-center justify-center rounded-full md:h-9 md:w-9";

const wordmark =
  "text-[24px] font-semibold leading-none tracking-[-1.5px] md:text-[28px] md:tracking-[-1.8px]";

const headline =
  "mt-6 text-[clamp(24px,7.4vw,32px)] font-medium leading-[1.1] tracking-[-0.06em] md:mt-8 md:text-[clamp(26px,3.2vw,40px)] lg:mt-10 [@media(max-height:500px)]:mt-3 [@media(max-height:500px)]:text-[22px]";

const list =
  "flex flex-col gap-4 pt-4 lg:gap-5 lg:pt-6 [@media(max-height:700px)]:pt-4 [@media(max-height:700px)]:gap-3 [@media(max-height:500px)]:gap-2 [@media(max-height:500px)]:pt-2";

const bullet =
  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full lg:h-[31px] lg:w-[31px] [@media(max-height:500px)]:h-5 [@media(max-height:500px)]:w-5";

const icon = "h-4 w-4 lg:h-5 lg:w-5";

const itemText =
  "text-[14px] font-medium leading-[1.35] tracking-[-0.3px] md:text-[15px] lg:text-[18px] lg:leading-[1.4] lg:tracking-[-0.65px] [@media(max-height:700px)]:text-[14px] [@media(max-height:500px)]:text-[13px]";

const ComparisonSection: React.FC = () => {
  return (
    <section
      data-comparison
      className="absolute inset-0 z-20 overflow-hidden bg-[#fffefa]"
    >
      {/* Comparison Heading */}
      <div
        data-comparison-heading
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center"
      >
        <h2 className="flex flex-col items-center text-[clamp(28px,9vw,48px)] font-normal leading-[1.05] tracking-[-0.065em] text-[#202020] md:text-[clamp(48px,6.2vw,92px)]">
          <span
            data-heading-top
            className="block whitespace-nowrap will-change-transform"
          >
            What changes when
          </span>

          <span
            data-heading-bottom
            className="block whitespace-nowrap will-change-transform"
          >
            you work with us.
          </span>
        </h2>
      </div>

      {/* Comparison Cards Wrapper */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* BEFORE CARD */}
        <article
          data-before-card
          className={`${card} z-[2] bg-[#e9e8e3] text-[#222] shadow-[0_20px_80px_rgba(0,0,0,0.10)]`}
        >
          {/* Header */}
          <div>
            <span className="text-[12px] font-medium text-[#73736D]">
              Before
            </span>

            {/* Genovix Logo */}
            <div className={logoRow}>
              <div className={`${logoMark} bg-[#ac7fb9]`}>
                <p className="text-[18px] text-white md:text-[20px]">✿</p>
              </div>

              <span className={`${wordmark} text-[#242424]`}>
                Genovix<sup className="text-[10px] ml-0.5 align-super">TM</sup>
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${headline} text-[#252525]`}>
              Fragmented research.
              <br />
              Uncertain outcomes.
            </h2>
          </div>

          {/* Checklist */}
          <div className={list}>
            {beforeItems.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className={`${bullet} bg-[#252525]`}>
                  <svg
                    className={icon}
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 5L19 19M19 5L5 19"
                      stroke="white"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <p className={`${itemText} text-[#292929]`}>{item}</p>
              </div>
            ))}
          </div>
        </article>

        {/* AFTER CARD */}
        <article
          data-after-card
          className={`${card} z-[1] bg-[#ac7fb9] text-white shadow-[0_20px_80px_rgba(0,0,0,0.12)]`}
        >
          {/* Header */}
          <div>
            <span className="text-[12px] font-medium text-white/75">After</span>

            {/* Genovix Logo */}
            <div className={logoRow}>
              <div className={`${logoMark} bg-[#FBFBF8]`}>
                <p className="text-[18px] text-[#ac7fb9] md:text-[20px]">✿</p>
              </div>

              <span className={`${wordmark} text-white`}>
                Genovix<sup className="text-[10px] ml-0.5 align-super">TM</sup>
              </span>
            </div>

            {/* Headline */}
            <h2 className={`${headline} text-white`}>
              Connected research.
              <br />
              Meaningful progress.
            </h2>
          </div>

          {/* Checklist */}
          <div className={list}>
            {afterItems.map((item) => (
              <div key={item} className="flex items-center gap-3">
                {/* Check Icon */}
                <div className={`${bullet} bg-[#F5F4E9]`}>
                  <svg
                    className={icon}
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12.5L10 17L19 7"
                      stroke="#252525"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <p className={`${itemText} text-white`}>{item}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
};

export default ComparisonSection;
