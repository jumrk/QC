"use client";
import Image from "next/image";
import React from "react";
import ScrollReveal from "./ScrollReveal";
import PrimaryButton from "./Button";

const BRAND = "#7b2c1f";

function Header() {
  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-sm">
      <ScrollReveal>
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo + 名称 */}
          <div className="flex items-center gap-2">
            <div
              className="h-10 w-10 rounded-lg flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: BRAND }}
            >
              <Image
                src="/logoQC.jpeg"
                width={28}
                height={28}
                alt="品牌标识"
                className="object-contain"
              />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-[#111]">
                海外贷款咨询服务
              </p>
              <p className="text-xs text-[#555]">在线对接 · 信息保密</p>
            </div>
          </div>

          {/* 导航 */}
          <nav className="hidden md:flex items-center gap-5 text-sm">
            <a
              href="#intro"
              className="text-[#333] hover:text-[#7b2c1f] transition-colors"
            >
              服务介绍
            </a>
            <a
              href="#audience"
              className="text-[#333] hover:text-[#7b2c1f] transition-colors"
            >
              适用人群
            </a>
            <a
              href="#steps"
              className="text-[#333] hover:text-[#7b2c1f] transition-colors"
            >
              办理流程
            </a>
            <a
              href="#faq"
              className="text-[#333] hover:text-[#7b2c1f] transition-colors"
            >
              常见问题
            </a>
            <a
              href="#contact"
              className="text-[#333] hover:text-[#7b2c1f] transition-colors"
            >
              联系方式
            </a>
          </nav>

          <PrimaryButton />
        </div>
      </ScrollReveal>
    </header>
  );
}

export default Header;
