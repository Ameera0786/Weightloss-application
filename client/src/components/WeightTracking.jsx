import { useEffect, useState } from "react";
import { apiRequest } from "../api";

function WeightTracking() {
    const [weights, setWeights] = useState([]);
    const [weight, setWeight] = useState("");
    const [entryDate, setEntryDate] = useState(
        new Date().toISOString().split("T")[0]
    );
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");

    async function loadWeights() {
        try {
            const data = await apiRequest("/weight/");
            setWeights(data);
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        loadWeights();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const data = {
            weight: Number(weight),
            entry_date: entryDate
        };

        // Check whether this user already has an entry for this date.
        const existingEntry = weights.find(
            (entry) =>
                String(entry.entry_date).split("T")[0] === entryDate &&
                entry.entry_id !== editingId
        );

        try {
            if (existingEntry) {
                // If adding a new entry, offer to update the existing one.
                if (!editingId) {
                    const shouldUpdate = window.confirm(
                        "You already have a weight entry for this date. Would you like to update it?"
                    );

                    if (!shouldUpdate) return;

                    await apiRequest(
                        `/weight/${existingEntry.entry_id}`,
                        "PUT",
                        data
                    );

                    setWeight("");
                    setEditingId(null);
                    await loadWeights();
                    return;
                }

                // Don't allow editing an entry to a date that another entry uses.
                setError("You already have a weight entry for this date.");
                return;
            }

            if (editingId) {
                await apiRequest(`/weight/${editingId}`, "PUT", data);
            } else {
                await apiRequest("/weight/", "POST", data);
            }

            setWeight("");
            setEditingId(null);
            await loadWeights();

        } catch (err) {
            setError(err.message);
        }
    }

    function handleEdit(entry) {
        setWeight(entry.weight);
        setEntryDate(entry.entry_date.split("T")[0]);
        setEditingId(entry.entry_id);
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this weight entry?")) return;

        try {
            await apiRequest(`/weight/${id}`, "DELETE");
            await loadWeights();
        } catch (err) {
            setError(err.message);
        }
    }

    const chartWeights = [...weights].sort(
        (a, b) => new Date(a.entry_date) - new Date(b.entry_date)
    );

    return (
        <div className="section">
            <h2>Weight Tracking</h2>
            <p>Keep track of your progress over time.</p>

            <form onSubmit={handleSubmit} className="entry-form">
                <label>Weight</label>
                <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    placeholder="Enter weight"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                />

                <label>Date</label>
                <input
                    type="date"
                    value={entryDate}
                    onChange={(e) => setEntryDate(e.target.value)}
                    required
                />

                <button type="submit">
                    {editingId ? "Update Weight" : "Add Weight"}
                </button>

                {editingId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingId(null);
                            setWeight("");
                        }}
                    >
                        Cancel
                    </button>
                )}
            </form>

            {error && <p className="error">{error}</p>}

            <div className="weight-chart">
                <h3>Your Progress</h3>

                {chartWeights.length < 2 ? (
                    <p>Add at least two weight entries to see your progress chart.</p>
                ) : (
                    <svg
                        viewBox="0 0 700 320"
                        className="chart"
                        role="img"
                        aria-label="Weight progress chart"
                    >
                        {(() => {
                            const values = chartWeights.map((entry) =>
                                Number(entry.weight)
                            );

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

                            // Add some space above and below the data points.
                            const ticks = Array.from({ length: 5 }, (_, index) => {
                                const value = max - (index * range) / 4;
                                const y = chartTop + (index * chartHeight) / 4;
                                return { value, y };
                            });

                            return (
                                <>
                                    {/* Horizontal guide lines and weight labels */}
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

                                    {/* Line connecting the entries */}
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

                                    {/* Data points, weight labels, and dates */}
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
                                                    { month: "short", day: "numeric", timeZone: "UTC" }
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
                                </>
                            );
                        })()}
                    </svg>
                )}
            </div>

            <h3>Weight History</h3>

            {weights.length === 0 ? (
                <p>No weight entries yet.</p>
            ) : (
                <div className="entry-list">
                    {weights.map((entry) => (
                        <div className="entry-card" key={entry.entry_id}>
                            <div>
                                <strong>{entry.weight}</strong>
                                <span> lbs</span>
                                <p>{String(entry.entry_date).split("T")[0]}</p>
                            </div>

                            <div>
                                <button onClick={() => handleEdit(entry)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(entry.entry_id)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default WeightTracking;
