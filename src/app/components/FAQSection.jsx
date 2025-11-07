"use client";
import React from "react";
import ScrollReveal from "./ScrollReveal";

const BRAND = "#7b2c1f";

function FAQSection() {
  return (
    <section id="faq" className="w-full bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-14">
        <ScrollReveal className="text-center mb-8 md:mb-10">
          <p
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium mb-3"
            style={{ backgroundColor: "#fff0ea", color: BRAND }}
          >
            常见问题
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-[#111] mb-2">
            有问题先看看这里
          </h2>
          <p className="text-sm text-[#555] max-w-2xl mx-auto">
            以下是大家在海外咨询贷款时最经常问到的几项，如果您的情况比较特殊可以直接联系我们。
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-5">
          <ScrollReveal>
            <div className="rounded-xl border border-[#f2d3c9] bg-white p-5">
              <h3 className="text-sm font-semibold text-[#111] mb-2">
                你们是贷款公司还是中介？
              </h3>
              <p className="text-xs text-[#555] leading-relaxed">
                我们的角色是“贷款咨询与对接”，负责确认您的需求并匹配合适的放贷机构，最终放款由合作方执行。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <div className="rounded-xl border border-[#f2d3c9] bg-white p-5">
              <h3 className="text-sm font-semibold text-[#111] mb-2">
                需要先交钱才能帮我做吗？
              </h3>
              <p className="text-xs text-[#555] leading-relaxed">
                不需要。初步咨询和匹配阶段不收取前期费用，只有在您确认与合作机构办理时才会有对应的费用说明。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={140}>
            <div className="rounded-xl border border-[#f2d3c9] bg-white p-5">
              <h3 className="text-sm font-semibold text-[#111] mb-2">
                我在的国家不在你们列出的名单里怎么办？
              </h3>
              <p className="text-xs text-[#555] leading-relaxed">
                也可以先提交资料。我们会根据您所在国家的监管和合作渠道情况来判断是否可以做，如果不能做也会回复。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="rounded-xl border border-[#f2d3c9] bg-white p-5">
              <h3 className="text-sm font-semibold text-[#111] mb-2">
                信息会不会泄露给别人？
              </h3>
              <p className="text-xs text-[#555] leading-relaxed">
                不会。您提供的国家、联系方式、贷款需求仅用于贷款评估与对接，我们不会公开或出售给无关第三方。
              </p>
            </div>
          </ScrollReveal>
        </div>

        <p className="mt-6 text-[11px] text-[#777] text-center">
          以上说明为一般情况，最终条款与费用以实际对接的放贷机构为准。
        </p>
      </div>
    </section>
  );
}

export default FAQSection;
