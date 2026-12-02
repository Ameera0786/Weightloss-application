function WeightChart({ weights }) {
    const chartWeights = [...weights].sort(
        (a, b) => new Date(a.entry_date) - new Date(b.entry_date)
    );

    if (chartWeights.length < 2) {
        return (
            <div className="weight-chart">
                <h3>Your Progress</h3>
                <p>Add at least two weight entries to see your progress chart.</p>
            </div>
        );
    }

    const values = chartWeights.map((entry) => Number(entry.weight));

    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;

    const chartLeft = 65;
    const chartRight = 675;
    const chartTop = 35;
    const chartBottom = 245;
    const chartHeight = chartBottom - chartTop;

    const dates = chartWeights.map((entry) => {
        const [year, month, day] = String(entry.entry_date)
            .split("T")[0]
            .split("-")
            .map(Number);

        return new Date(year, month - 1, day).getTime();
    });

    const firstDate = dates[0];
    const lastDate = dates[dates.length - 1];
    const dateRange = lastDate - firstDate || 1;

    const points = values.map((value, index) => ({
        x: chartLeft +
            ((dates[index] - firstDate) / dateRange) *
            (chartRight - chartLeft),
        y: chartBottom -
            ((value - min) / range) * chartHeight,
        value,
        date: chartWeights[index].entry_date
    }));

    const ticks = Array.from({ length: 5 }, (_, index) => ({
        value: max - (index * range) / 4,
        y: chartTop + (index * chartHeight) / 4
    }));

    return (
        <div className="weight-chart">
            <h3>Your Progress</h3>

            <svg
                viewBox="0 0 700 320"
                className="chart"
                role="img"
                aria-label="Weight progress chart"
            >
                {ticks.map((tick, index) => (
                    <g key={index}>
                        <line
                            x1={chartLeft}
                            y1={tick.y}
                            x2={chartRight}
                            y2={tick.y}
                            stroke="#e2e9e1"
                            strokeDasharray="4 4"
                        />
                        <text
                            x="55"
                            y={tick.y + 4}
                            textAnchor="end"
                            fontSize="12"
                            fill="#718078"
                        >
                            {tick.value.toFixed(1)}
                        </text>
                    </g>
                ))}

                <polyline
                    points={points
                        .map((point) => `${point.x},${point.y}`)
                        .join(" ")}
                    fill="none"
                    stroke="#72977d"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                />

                {points.map((point, index) => (
                    <g key={index}>
                        <circle
                            cx={point.x}
                            cy={point.y}
                            r="5"
                            fill="#72977d"
                            stroke="white"
                            strokeWidth="2"
                        />

                        <text
                            x={point.x}
                            y={point.y - 12}
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="600"
                            fill="#344238"
                        >
                            {point.value} lbs
                        </text>

                        <text
                            x={point.x}
                            y="270"
                            textAnchor="end"
                            fontSize="11"
                            fill="#718078"
                            transform={`rotate(-35 ${point.x} 270)`}
                        >
                            {new Date(point.date).toLocaleDateString(
                                "en-US",
                                {
                                    month: "short",
                                    day: "numeric",
                                    timeZone: "UTC"
                                }
                            )}
                        </text>
                    </g>
                ))}

                <text
                    x="350"
                    y="310"
                    textAnchor="middle"
                    fontSize="12"
                    fill="#718078"
                >
                    Date
                </text>

                <text
                    x="15"
                    y="145"
                    textAnchor="middle"
                    fontSize="12"
                    fill="#718078"
                    transform="rotate(-90 15 145)"
                >
                    Weight (lbs)
                </text>
            </svg>
        </div>
    );
}

export default WeightChart;