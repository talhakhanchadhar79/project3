"use client";
import React from "react";

const AboutButton: React.FC = () => {
  const openLink = () => {
    window.open(
      "https://www.tiktok.com/@talha.khan.chadhar9?_r=1&_t=ZS-92KGqdRiuiO",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <button
      onClick={openLink}
      className="mt-1 px-2 py-2 bg-green-500 text-red rounded hover:bg-red-600"
    >
      see more
    </button>
  );
};

export default AboutButton;
