"use client";
import React from "react";
import ScrollReveal from "./ScrollReveal";
import PrimaryButton from "./Button";

const BRAND = "#7b2c1f";

function StepsSection() {
  return (
    <section id="steps" className="w-full bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-14">
        <ScrollReveal className="text-center mb-8 md:mb-10">
          <p
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium mb-3"
            style={{ backgroundColor: "#fff0ea", color: BRAND }}
          >
            办理流程
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-[#111] mb-2">
            全程线上三步完成初步对接
          </h2>
          <p className="text-sm text-[#555] max-w-2xl mx-auto">
            我们先收集基础资料，再帮您匹配贷款渠道，最后安排与合作放贷方联系，避免您自己反复询问。
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-5">
          <ScrollReveal>
            <div className="relative rounded-xl border border-[#f2d3c9] bg-white p-5 flex flex-col gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                style={{ backgroundColor: BRAND }}
              >
                1
              </div>
              <h3 className="text-sm font-semibold text-[#111]">
                填写基本信息
              </h3>
              <p className="text-xs text-[#555] leading-relaxed">
                留下所在国家/地区、职业或身份、预估贷款金额，以及方便联系的方式（微信/手机号）。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="relative rounded-xl border border-[#f2d3c9] bg-white p-5 flex flex-col gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                style={{ backgroundColor: BRAND }}
              >
                2
              </div>
              <h3 className="text-sm font-semibold text-[#111]">
                匹配合适方案
              </h3>
              <p className="text-xs text-[#555] leading-relaxed">
                根据您所在国家的可做渠道，初步评估可做额度、期限和大致利率，并说明需要补交的资料。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={180}>
            <div className="relative rounded-xl border border-[#f2d3c9] bg-white p-5 flex flex-col gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                style={{ backgroundColor: BRAND }}
              >
                3
              </div>
              <h3 className="text-sm font-semibold text-[#111]">
                对接放贷机构
              </h3>
              <p className="text-xs text-[#555] leading-relaxed">
                我们安排您与实际放贷的合作机构对接，最终利率、费用和放款时间以该机构说明为准。
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="flex w-full justify-center mt-2">
          <PrimaryButton />
        </div>
      </div>
    </section>
  );
}

export default StepsSection;
