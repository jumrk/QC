"use client";
import React from "react";
import ScrollReveal from "./ScrollReveal";

const BRAND = "#7b2c1f";

function AudienceSection() {
  return (
    <section id="audience" className="w-full bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-14">
        {/* 标题区 */}
        <ScrollReveal className="text-center mb-8 md:mb-10">
          <p
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium mb-3"
            style={{ backgroundColor: "#fff0ea", color: BRAND }}
          >
            适用人群
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-[#111] mb-2">
            这些人在海外更需要贷款咨询
          </h2>
          <p className="text-sm text-[#555] max-w-2xl mx-auto">
            不同国家、停留身份和收入形式会影响可申请的贷款渠道，我们先帮你筛一遍，减少走弯路。
          </p>
        </ScrollReveal>

        {/* 卡片区 */}
        <div className="grid md:grid-cols-3 gap-5">
          <ScrollReveal>
            <div className="rounded-xl border border-[#f2d3c9] bg-white p-5 flex flex-col gap-3">
              <div
                className="h-9 w-9 rounded-md flex items-center justify-center text-white text-sm font-semibold"
                style={{ backgroundColor: BRAND }}
              >
                1
              </div>
              <h3 className="text-sm font-semibold text-[#111]">
                在海外留学/进修的学生
              </h3>
              <p className="text-xs text-[#555] leading-relaxed">
                学费、生活费临时吃紧，需要小额分期，但当地银行流程复杂或资料不全。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="rounded-xl border border-[#f2d3c9] bg-white p-5 flex flex-col gap-3">
              <div
                className="h-9 w-9 rounded-md flex items-center justify-center text-white text-sm font-semibold"
                style={{ backgroundColor: BRAND }}
              >
                2
              </div>
              <h3 className="text-sm font-semibold text-[#111]">
                在国外工作的华人/越南人
              </h3>
              <p className="text-xs text-[#555] leading-relaxed">
                有稳定收入但不方便提供当地信用记录，希望走线上渠道、中文沟通更顺畅。
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={180}>
            <div className="rounded-xl border border-[#f2d3c9] bg-white p-5 flex flex-col gap-3">
              <div
                className="h-9 w-9 rounded-md flex items-center justify-center text-white text-sm font-semibold"
                style={{ backgroundColor: BRAND }}
              >
                3
              </div>
              <h3 className="text-sm font-semibold text-[#111]">
                需要跨境资金周转的人
              </h3>
              <p className="text-xs text-[#555] leading-relaxed">
                在多个国家往返、短期有资金缺口，需要先匹配能支持该国家的合作放贷方。
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* 提示 */}
        <p className="mt-6 text-[11px] text-[#777] text-center">
          如果您的情况不在以上类别，也可以先提交资料，我们会帮您确认是否在支持范围。
        </p>
      </div>
    </section>
  );
}

export default AudienceSection;
