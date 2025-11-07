"use client";
import React from "react";

const BRAND = "#7b2c1f";

function PrimaryButton({
  href = "https://bjsrdb.com/",
  children = "查看方案",
  className = "",
  newTab = true,
}) {
  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={
        "inline-flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium shadow-sm " +
        className
      }
      style={{
        backgroundColor: BRAND,
        borderColor: BRAND,
        color: "#fff",
      }}
    >
      {children}
      <span aria-hidden="true">→</span>
    </a>
  );
}

export default PrimaryButton;
