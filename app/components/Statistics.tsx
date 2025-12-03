"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  LineChart,
  BarChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import { getChartData } from "../actions/chartActions";
import { useChartConfigs } from "../hooks/useChartConfigs";
import * as htmlToImage from "html-to-image";
import { saveAs } from "file-saver";

interface ChartData {
  lineData: Array<{ name: string; value: number }>;
  barData: Array<{ name: string; value: number }>;
}

// ---- STATIC OBJECTS (prevents useless re-renders) ----
const defaultChartData: ChartData = {
  lineData: [
    { name: "Jan", value: 400 },
    { name: "Feb", value: 300 },
    { name: "Mar", value: 600 },
    { name: "Apr", value: 800 },
    { name: "May", value: 500 },
    { name: "Jun", value: 900 }
  ],
  barData: [
    { name: "Product A", value: 400 },
    { name: "Product B", value: 300 },
    { name: "Product C", value: 600 },
    { name: "Product D", value: 200 },
    { name: "Product E", value: 500 }
  ]
};

const CHART_MARGINS = { top: 5, right: 20, left: 0, bottom: 5 };

const TOOLTIP_STYLE = {
  backgroundColor: "#1a202c",
  border: "1px solid #2d3748",
  borderRadius: "0.5rem",
  color: "#e2e8f0"
};

// ---------------------------------------------------------

const Statistics = () => {
  const [chartData, setChartData] = useState(defaultChartData);
  const [loading, setLoading] = useState(true);
  const [isExporting, setIsExporting] = useState<string | null>(null);

  const lineChartRef = useRef<HTMLDivElement>(null);
  const barChartRef = useRef<HTMLDivElement>(null);

  const { configs, isLoading: loadingConfig } = useChartConfigs();

  const chartConfigs = {
    line: configs["line"] ?? {
      display_name: "Monthly Performance",
      chart_type: "line"
    },
    bar: configs["bar"] ?? {
      display_name: "Product Performance",
      chart_type: "bar"
    }
  };

  // ---- memoized export function ----
  const exportChartAsPng = useCallback(
    async (ref: React.RefObject<HTMLDivElement>, name: string) => {
      if (!ref.current) return;

      setIsExporting(name);

      try {
        const dataUrl = await htmlToImage.toPng(ref.current, {
          backgroundColor: "#0a1628",
          quality: 1,
          pixelRatio: 2
        });

        saveAs(dataUrl, `${name}-${new Date().toISOString().split("T")[0]}.png`);
      } catch (err) {
        console.error("Export error:", err);
      } finally {
        setIsExporting(null);
      }
    },
    []
  );

  // ---- fetch chart data ----
  useEffect(() => {
    (async () => {
      try {
        const data = await getChartData();
        setChartData(data);
      } catch (err) {
        console.error("Chart fetch error:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading || loadingConfig)
    return (
      <section className="min-h-screen w-full bg-[#0a1628] flex items-center justify-center">
        <div className="text-white">Loading charts...</div>
      </section>
    );

  const { lineData, barData } = chartData;

  return (
    <section
      id="Analytics"
      className="min-h-screen w-full bg-[#0a1628] flex items-center justify-center p-4"
    >
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">
          Statistics Overview
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ---------- LINE CHART ---------- */}
          <ChartCard
            title={chartConfigs.line.display_name}
            exporting={isExporting === "line"}
            onExport={() => exportChartAsPng(lineChartRef as React.RefObject<HTMLDivElement>, "line")}
          >
            <div className="h-80" ref={lineChartRef}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={CHART_MARGINS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                  <XAxis dataKey="name" stroke="#a0aec0" tick={{ fill: "#e2e8f0" }} />
                  <YAxis stroke="#a0aec0" tick={{ fill: "#e2e8f0" }} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="value"
                    name="Performance"
                    stroke="#60a5fa"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#3b82f6" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          {/* ---------- BAR CHART ---------- */}
          <ChartCard
            title={chartConfigs.bar.display_name}
            exporting={isExporting === "bar"}
            onExport={() => exportChartAsPng(barChartRef as React.RefObject<HTMLDivElement>, "bar")}
          >
            <div className="h-80" ref={barChartRef}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={CHART_MARGINS}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                  <XAxis dataKey="name" stroke="#a0aec0" tick={{ fill: "#e2e8f0" }} />
                  <YAxis stroke="#a0aec0" tick={{ fill: "#e2e8f0" }} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Legend />
                  <Bar dataKey="value" name="Products" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>
      </div>
    </section>
  );
};

// ---- REUSABLE CARD COMPONENT ----
const ChartCard = ({
  children,
  title,
  exporting,
  onExport
}: {
  children: React.ReactNode;
  title: string;
  exporting: boolean;
  onExport: () => void;
}) => (
  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-white/10">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <button
        onClick={onExport}
        disabled={exporting}
        className={`px-3 py-1 text-sm rounded ${
          exporting
            ? "bg-gray-600 text-gray-300 cursor-not-allowed"
            : "bg-cyan-600 hover:bg-cyan-500 text-white"
        }`}
      >
        {exporting ? "Exporting..." : "Export PNG"}
      </button>
    </div>
    {children}
  </div>
);

export default Statistics;
