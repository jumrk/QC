"use client";
import React from "react";

const BRAND = "#7b2c1f";

function Footer() {
  return (
    <footer
      className="w-full mt-10 border-t"
      style={{ borderColor: "#f2d3c9" }}
    >
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[11px] text-[#777]">
          © {new Date().getFullYear()} 海外贷款咨询服务. 保留所有权利.
        </p>
        <div className="flex items-center gap-4 text-[11px]">
          <a
            href="#"
            className="text-[#777] hover:text-[#111] transition-colors"
          >
            隐私政策
          </a>
          <a
            href="#"
            className="text-[#777] hover:text-[#111] transition-colors"
          >
            使用条款
          </a>
          <span className="text-[#bbb] hidden md:inline-block">|</span>
          <p className="text-[#a55a45] text-[11px] md:text-[11px] leading-none">
            本站仅提供贷款咨询与渠道对接，最终贷款条件以合作机构为准。
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
