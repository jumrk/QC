"use client";
import React from "react";
import ScrollReveal from "./ScrollReveal";

const BRAND = "#7b2c1f";

function ContactSection() {
  return (
    <section id="contact" className="w-full bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-14">
        <ScrollReveal className="text-center mb-8 md:mb-10">
          <p
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium mb-3"
            style={{ backgroundColor: "#fff0ea", color: BRAND }}
          >
            联系方式
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-[#111] mb-2">
            留下联系方式，我们来对接
          </h2>
          <p className="text-sm text-[#555] max-w-2xl mx-auto">
            您可以直接加微信，也可以先提交表单。我们会在工作时间内尽快与您确认所在国家和贷款需求。
          </p>
        </ScrollReveal>

        <div className="flex justify-center">
          <ScrollReveal delay={120}>
            <div className="rounded-xl border border-[#f2d3c9] bg-[#fff7f4] p-6">
              <h3 className="text-sm font-semibold text-[#111] mb-4">
                公司信息 & 说明
              </h3>
              <p className="text-xs text-[#555] leading-relaxed mb-3">
                本页面为贷款咨询与渠道匹配服务，最终放款、利率、费用及放款时间以实际对接的合作机构为准。
              </p>
              <ul className="text-xs text-[#444] space-y-2">
                <li>服务方：海外贷款咨询中心</li>
                <li>服务时间：周一至周六 9:00 - 18:00（GMT+7）</li>
              </ul>
              <p className="text-[11px] text-[#7b2c1f] mt-4 leading-relaxed">
                我们不会向无关方公开您的个人资料，只会在为您匹配贷款方案时向相关机构说明必要信息。
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
