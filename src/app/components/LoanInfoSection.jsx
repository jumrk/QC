"use client";
import React from "react";
import ScrollReveal from "./ScrollReveal";

const BRAND = "#7b2c1f";

function LoanInfoSection() {
  return (
    <section id="loan-info" className="w-full bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-14">
        <ScrollReveal className="text-center mb-8 md:mb-10">
          <p
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium mb-3"
            style={{ backgroundColor: "#fff0ea", color: BRAND }}
          >
            贷款基本信息
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-[#111] mb-2">
            先看清楚大致的额度与期限范围
          </h2>
          <p className="text-sm text-[#555] max-w-2xl mx-auto">
            不同国家、身份、合作方的产品会有差异，下列内容为常见区间，最终以实际匹配的机构为准。
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-5">
          <ScrollReveal>
            <div className="rounded-xl border border-[#f2d3c9] bg-white p-5 flex flex-col gap-2">
              <h3 className="text-sm font-semibold" style={{ color: BRAND }}>
                贷款期限
              </h3>
              <p className="text-sm text-[#111]">2 个月 – 60 个月</p>
              <p className="text-xs text-[#666] leading-relaxed">
                具体期限需看所在国家和合作放贷方的要求，部分地区可能只提供中短期。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="rounded-xl border border-[#f2d3c9] bg-white p-5 flex flex-col gap-2">
              <h3 className="text-sm font-semibold" style={{ color: BRAND }}>
                利率 / APR 上限
              </h3>
              <p className="text-sm text-[#111]">年化不高于 36%（示例值）</p>
              <p className="text-xs text-[#666] leading-relaxed">
                实际年化利率会根据国家、风险等级、借款金额而变化。如所在地区有更低上限，将以当地规定为准。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={180}>
            <div className="rounded-xl border border-[#f2d3c9] bg-white p-5 flex flex-col gap-2">
              <h3 className="text-sm font-semibold" style={{ color: BRAND }}>
                费用示例
              </h3>
              <p className="text-sm text-[#111]">
                示例：借 50,000,000 VND，12 个月，APR 18%
              </p>
              <p className="text-xs text-[#666] leading-relaxed">
                预计总成本 = 借款本金 + 利息 + 合作机构必要费用。
                实际金额会在对接时单独说明。
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-6 rounded-lg bg-[#fff4ef] border border-[#f2d3c9] px-4 py-3 text-xs text-[#5a291f]">
          *
          上述内容仅作参考示例，用于帮助您了解常见贷款区间；我们在收到您的国家/地区与需求后，才会匹配最接近的产品并说明所有费用。
        </div>
      </div>
    </section>
  );
}

export default LoanInfoSection;
