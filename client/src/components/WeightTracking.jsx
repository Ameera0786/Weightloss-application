import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import WeightChart from "./WeightChart";
import WeightHistory from "./WeightHistory";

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

    useEffect(() => { loadWeights(); }, []);

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const data = {
            weight: Number(weight),
            entry_date: entryDate
        };

        const existingEntry = weights.find(
            (entry) =>
                String(entry.entry_date).split("T")[0] === entryDate &&
                entry.entry_id !== editingId
        );

        try {
            if (existingEntry) {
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

            <WeightChart weights={weights} />

            <WeightHistory
                weights={weights}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default WeightTracking;