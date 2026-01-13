import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// Define the type for your series and options
interface HeatmapSeries {
  name: string;
  data: number[];
}

interface HeatmapChartProps {
  heatmapSeriesTeamTrends: HeatmapSeries[];
    heatmapTeamTrendsOptions: any; // You can replace `any` with a more specific type based on your options structure
}

const DynamicReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const HeatmapChart: React.FC<HeatmapChartProps> = ({
  heatmapSeriesTeamTrends,
  heatmapTeamTrendsOptions,
}) => {
    const [series, setSeries] = useState<HeatmapSeries[]>(heatmapSeriesTeamTrends);

  useEffect(() => {
    // Update the chart series when heatmapSeriesTeamTrends changes
      setSeries(heatmapSeriesTeamTrends);
  }, [heatmapSeriesTeamTrends]);

  return (
    <DynamicReactApexChart
      options={heatmapTeamTrendsOptions}
      series={series}
      type="heatmap"
      height={350}
    />
  );
};

export default HeatmapChart;