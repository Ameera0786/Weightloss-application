import { useEffect, useState } from "react";
import { apiRequest } from "../api";

function Workouts() {
    const [workouts, setWorkouts] = useState([]);
    const [workoutName, setWorkoutName] = useState("");
    const [duration, setDuration] = useState("");
    const [workoutDate, setWorkoutDate] = useState(
        new Date().getFullYear() + "-" +
        String(new Date().getMonth() + 1).padStart(2, "0") + "-" +
        String(new Date().getDate()).padStart(2, "0")
    );
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        loadWorkouts();
    }, []);

    async function loadWorkouts() {
        try {
            const data = await apiRequest("/workouts/");
            setWorkouts(data);
        } catch (err) {
            setError(err.message);
        }
    }

    function clearForm() {
        setWorkoutName("");
        setDuration("");
        setWorkoutDate(
            new Date().getFullYear() + "-" +
            String(new Date().getMonth() + 1).padStart(2, "0") + "-" +
            String(new Date().getDate()).padStart(2, "0")
        );
        setDescription("");
        setEditingId(null);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (!workoutName.trim() || !duration || !workoutDate) {
            setError("Please fill in all required fields.");
            return;
        }

        if (Number(duration) <= 0) {
            setError("Workout duration must be greater than zero.");
            return;
        }

        const workoutData = {
            workout_name: workoutName.trim(),
            duration: Number(duration),
            workout_date: workoutDate,
            description: description
        };

        try {
            if (editingId) {
                await apiRequest(
                    `/workouts/${editingId}`,
                    "PUT",
                    workoutData
                );
            } else {
                await apiRequest(
                    "/workouts/",
                    "POST",
                    workoutData
                );
            }

            clearForm();
            await loadWorkouts();
        } catch (err) {
            setError(err.message);
        }
    }

    function handleEdit(workout) {
        setEditingId(workout.workout_id);
        setWorkoutName(workout.workout_name);
        setDuration(workout.duration);
        setWorkoutDate(
            String(workout.workout_date).split("T")[0]
        );
        setDescription(workout.description || "");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    async function handleDelete(id) {
        if (!window.confirm("Are you sure you want to delete this workout?")) {
            return;
        }

        try {
            await apiRequest(`/workouts/${id}`, "DELETE");
            await loadWorkouts();
        } catch (err) {
            setError(err.message);
        }
    }

    // Generate the latest 14 calendar dates, including dates with no workouts
    const dailyTotals = Array.from({ length: 14 }, (_, index) => {
        const date = new Date();
        date.setHours(0, 0, 0, 0);
        date.setDate(date.getDate() - (13 - index));

        const dateString =
            date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");

        const total = workouts.reduce((sum, workout) => {
            const workoutDay = String(workout.workout_date).split("T")[0];

            if (workoutDay === dateString) {
                return sum + Number(workout.duration);
            }

            return sum;
        }, 0);

        return {
            date: dateString,
            label: `${date.getMonth() + 1}/${date.getDate()}`,
            duration: total
        };
    });

    const maxDailyDuration = Math.max(
        ...dailyTotals.map(day => day.duration),
        1
    );

    // Add together all minutes for each workout type across every date
    const workoutTotals = Object.values(
        workouts.reduce((groups, workout) => {
            const name = workout.workout_name.trim();

            if (!groups[name]) {
                groups[name] = {
                    name: name,
                    duration: 0
                };
            }

            groups[name].duration += Number(workout.duration);

            return groups;
        }, {})
    ).sort((a, b) => b.duration - a.duration);

    const maxWorkoutDuration = Math.max(
        ...workoutTotals.map(workout => workout.duration),
        1
    );

    // Group workout history by date and workout name
    const groupedWorkouts = Object.values(
        workouts.reduce((groups, workout) => {
            const date = String(workout.workout_date).split("T")[0];
            const name = workout.workout_name.trim();
            const key = `${date}_${name.toLowerCase()}`;

            if (!groups[key]) {
                groups[key] = {
                    date,
                    name,
                    duration: 0,
                    entries: []
                };
            }

            groups[key].duration += Number(workout.duration);
            groups[key].entries.push(workout);

            return groups;
        }, {})
    ).sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
        <div className="section">
            <h2>Workout Tracking</h2>
            <p>Keep track of your workouts and exercise progress.</p>

            {/* Workout Form */}
            <form className="entry-form" onSubmit={handleSubmit}>
                <h3>{editingId ? "Edit Workout" : "Log a Workout"}</h3>

                <label>Workout Name</label>
                <input
                    type="text"
                    placeholder="e.g. Walking, Running, Cycling"
                    value={workoutName}
                    onChange={(e) => setWorkoutName(e.target.value)}
                    required
                />

                <label>Duration (minutes)</label>
                <input
                    type="number"
                    min="1"
                    placeholder="Enter duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                />

                <label>Workout Date</label>
                <input
                    type="date"
                    value={workoutDate}
                    onChange={(e) => setWorkoutDate(e.target.value)}
                    required
                />

                <label>Description (optional)</label>
                <textarea
                    placeholder="Add details about your workout..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <div className="form-buttons">
                    <button type="submit">
                        {editingId ? "Update Workout" : "Save Workout"}
                    </button>

                    {editingId && (
                        <button type="button" onClick={clearForm}>
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            {error && <p className="error">{error}</p>}

            {/* Workout Charts */}
            <div className="workout-charts">

                {/* Chart 1: Daily Exercise Minutes */}
                <div className="workout-chart">
                    <h3>Daily Exercise Minutes</h3>
                    <p>Total exercise time per day over the last 14 days.</p>

                    <div className="daily-chart">
                        {dailyTotals.map(day => (
                            <div className="daily-chart-column" key={day.date}>
                                <strong className="daily-chart-value">
                                    {day.duration}
                                </strong>

                                <div className="daily-chart-track">
                                    <div
                                        className="daily-chart-fill"
                                        style={{
                                            height: `${(day.duration / maxDailyDuration) * 100}%`
                                        }}
                                    />
                                </div>

                                <span>{day.label}</span>
                            </div>
                        ))}
                    </div>

                    <p className="chart-note">Minutes per day</p>
                </div>

                {/* Chart 2: Total Minutes by Workout Type */}
                <div className="workout-chart">
                    <h3>Total Minutes by Workout Type</h3>
                    <p>Accumulated exercise time across all dates.</p>

                    {workoutTotals.length === 0 ? (
                        <p>Log a workout to see your workout totals.</p>
                    ) : (
                        <div className="workout-type-chart">
                            <div className="bar-chart">
                                {workoutTotals.map(workout => (
                                    <div
                                        className="bar-chart-item"
                                        key={workout.name}
                                    >
                                        <div className="bar-chart-label">
                                            <strong>{workout.name}</strong>
                                        </div>

                                        <div className="bar-chart-track">
                                            <div
                                                className="bar-chart-fill"
                                                style={{
                                                    width: `${(workout.duration / maxWorkoutDuration) * 100}%`
                                                }}
                                            />
                                        </div>

                                        <strong className="bar-chart-duration">
                                            {workout.duration} min
                                        </strong>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Workout History */}
            <div className="entry-list">
                <h3>Workout History</h3>

                {groupedWorkouts.length === 0 ? (
                    <p>No workouts logged yet.</p>
                ) : (
                    groupedWorkouts.map(group => (
                        <div className="entry-card" key={`${group.date}_${group.name.toLowerCase()}`}>
                            <div>
                                <h4>{group.name}</h4>
                                <p>{group.duration} minutes</p>
                                <p>{group.date}</p>

                                {group.entries.length > 1 && (
                                    <details>
                                        <summary>
                                            View {group.entries.length} individual entries
                                        </summary>

                                        {group.entries.map(workout => (
                                            <div
                                                key={workout.workout_id}
                                                style={{
                                                    padding: "12px 0",
                                                    borderTop: "1px solid #e5eae5"
                                                }}
                                            >
                                                <p>
                                                    {workout.duration} minutes
                                                </p>

                                                {workout.description && (
                                                    <p>{workout.description}</p>
                                                )}

                                                <div className="form-buttons">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleEdit(workout)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(workout.workout_id)
                                                        }
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </details>
                                )}
                            </div>

                            {group.entries.length === 1 && (
                                <div className="form-buttons">
                                    <button
                                        type="button"
                                        onClick={() => handleEdit(group.entries[0])}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleDelete(group.entries[0].workout_id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Workouts;