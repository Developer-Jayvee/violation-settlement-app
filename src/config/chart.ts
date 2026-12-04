import type { ChartOptions } from "chart.js";

export const lineChartOptions: ChartOptions<"line"> = {
	responsive: true,
	maintainAspectRatio: false,
	plugins: {
		legend: { position: "bottom" },
		title: { display: false },
	},
	scales: {
		y: { beginAtZero: true, ticks: { precision: 0 } },
	},
};