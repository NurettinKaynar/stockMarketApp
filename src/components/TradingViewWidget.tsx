"use client";
import useTradingViewWidget from "@/hooks/useTradingViewWidget";
import { ITradingViewProps } from "@/lib/interfaces";
import clsx from "clsx";
import { memo } from "react";

function TradingViewWidget({
  title,
  scriptUrl,
  config,
  height = 600,
  className,
}: Readonly<ITradingViewProps>) {
  const containerRef = useTradingViewWidget(scriptUrl, config, height);
  return (
    <div className="w-full">
      {title && (
        <h3 className="font-semibold text-2xl text-gray-100 mb-5">{title}</h3>
      )}
      <div
        className={clsx("tradingview-widget-container", className)}
        ref={containerRef}
        style={{ height: "100%", width: "100%" }}>
        <div
          className="tradingview-widget-container__widget"
          style={{ height, width: "100%" }}
        />
      </div>
    </div>
  );
}

export default memo(TradingViewWidget);
