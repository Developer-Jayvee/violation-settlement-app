"use client";

import {
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    Title,
    Tooltip,
    type ChartData,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { lineChartOptions } from "@/src/config/chart";
import { useDashboardCounts } from "@/src/hooks/queries/dashboard.query";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

type CountRow = Record<string, unknown>;

const LABEL_KEYS = ["month", "month_name", "period", "date", "label", "name", "status", "type"];
const VALUE_KEYS = ["count", "total", "value", "violations", "violation_count", "amount"];
const ARRAY_KEYS = ["monthly_counts", "monthly_data", "counts", "results", "items", "data"];

function isRecord(value: unknown): value is CountRow {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getNumericValue(value: unknown): number | undefined {
    return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function getChartData(payload: unknown): ChartData<"line"> | null {
    let source = payload;

    if (isRecord(source)) {
        const payloadRecord = source;
        const nestedArray = ARRAY_KEYS.map((key) => payloadRecord[key]).find(Array.isArray);
        if (nestedArray) source = nestedArray;
    }

    if (Array.isArray(source)) {
        if (source.every((value) => typeof value === "number")) {
            return {
                labels: source.map((_, index) => `Month ${index + 1}`),
                datasets: [{
                    label: "Violations",
                    data: source as number[],
                    borderColor: "#24549a",
                    backgroundColor: "rgba(36, 84, 154, 0.12)",
                    pointBackgroundColor: "#24549a",
                    pointBorderColor: "#ffffff",
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    fill: true,
                    tension: 0.3,
                }],
            };
        }

        const rows = source.filter(isRecord);
        if (rows.length === 0) return null;

        const labels = rows.map((row, index) => {
            const label = LABEL_KEYS.map((key) => row[key]).find(
                (value) => typeof value === "string" || typeof value === "number",
            );
            return label === undefined ? `Month ${index + 1}` : String(label);
        });
        const preferredValueKey = VALUE_KEYS.find((key) => rows.some((row) => getNumericValue(row[key]) !== undefined));
        const valueKeys = preferredValueKey
            ? [preferredValueKey]
            : [...new Set(rows.flatMap((row) => Object.keys(row)))].filter((key) =>
                rows.some((row) => getNumericValue(row[key]) !== undefined),
            );

        if (valueKeys.length === 0) return null;

        return {
            labels,
            datasets: valueKeys.map((key, index) => ({
                label: key.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
                data: rows.map((row) => getNumericValue(row[key]) ?? 0),
                borderColor: index === 0 ? "#24549a" : "#60a5fa",
                backgroundColor: index === 0 ? "rgba(36, 84, 154, 0.12)" : "rgba(96, 165, 250, 0.12)",
                pointRadius: 4,
                fill: index === 0,
                tension: 0.3,
            })),
        };
    }

    if (isRecord(source)) {
        const entries = Object.entries(source).flatMap(([label, value]) => {
            const numericValue = getNumericValue(value);
            return numericValue === undefined ? [] : [{ label, value: numericValue }];
        });
        if (entries.length === 0) return null;

        return {
            labels: entries.map(({ label }) => label),
            datasets: [{
                label: "Violations",
                data: entries.map(({ value }) => value),
                borderColor: "#24549a",
                backgroundColor: "rgba(36, 84, 154, 0.12)",
                pointRadius: 4,
                fill: true,
                tension: 0.3,
            }],
        };
    }

    return null;
}

export default function ViolationMonthlyStats() {
    const { data, isPending, isError, refetch } = useDashboardCounts();
    const chartData = getChartData(data?.data);

    return (
        <section aria-labelledby="monthly-stats-heading" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5">
                <h2 className="text-base font-semibold text-slate-900" id="monthly-stats-heading">Monthly violation counts</h2>
                <p className="mt-1 text-sm text-slate-500">Overview based on your latest dashboard data.</p>
            </div>
            {isPending ? (
                <div aria-live="polite" className="flex h-72 items-center justify-center text-sm text-slate-500">Loading dashboard data…</div>
            ) : isError ? (
                <div aria-live="polite" className="flex h-72 flex-col items-center justify-center gap-3 text-center">
                    <p className="text-sm text-slate-600">Unable to load dashboard counts right now.</p>
                    <button className="text-sm font-medium text-blue-700 underline underline-offset-4" onClick={() => void refetch()} type="button">
                        Try again
                    </button>
                </div>
            ) : chartData ? (
                <div className="h-72" role="img" aria-label="Chart of dashboard violation counts">
                    <Line data={chartData} options={lineChartOptions} />
                </div>
            ) : (
                <div aria-live="polite" className="flex h-72 items-center justify-center text-sm text-slate-500">
                    No count data is available yet.
                </div>
            )}
        </section>
    );
}