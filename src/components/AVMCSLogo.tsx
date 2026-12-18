import React from "react";
import logo from "../assets/images/avmcslogo.png";

export const AVMCSLogo: React.FC<{ className?: string; [key: string]: unknown }> = ({
  className = "h-10 sm:h-12 w-auto",
}) => (
  <img
    src={logo}
    alt="Australian Visa & Migration Consultancy Services (AVMCS)"
    className={`object-contain ${className}`}
  />
);