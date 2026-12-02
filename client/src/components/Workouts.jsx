import { useEffect, useState } from "react";
import { apiRequest } from "../api";

function Workouts() {
    const [workouts, setWorkouts] = useState([]);
    const [workoutName, setWorkoutName] = useState("");
    const [duration, setDuration] = useState("");
    const [workoutDate, setWorkoutDate] = useState(
        new Date().toISOString().split("T")[0]
    );
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");

    async function loadWorkouts() {
        try {
            const data = await apiRequest("/workouts/");
            setWorkouts(data);
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        loadWorkouts();
    }, []);

    function clearForm() {
        setWorkoutName("");
        setDuration("");
        setWorkoutDate(new Date().toISOString().split("T")[0]);
        setDescription("");
        setEditingId(null);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        const data = {
            workout_name: workoutName,
            duration: Number(duration),
            workout_date: workoutDate,
            description: description || null
        };

        try {
            if (editingId) {
                await apiRequest(`/workouts/${editingId}`, "PUT", data);
            } else {
                await apiRequest("/workouts/", "POST", data);
            }

            clearForm();
            await loadWorkouts();

        } catch (err) {
            setError(err.message);
        }
    }

    function handleEdit(workout) {
        setWorkoutName(workout.workout_name);
        setDuration(workout.duration);
        setWorkoutDate(String(workout.workout_date).split("T")[0]);
        setDescription(workout.description || "");
        setEditingId(workout.workout_id);
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this workout?")) return;

        try {
            await apiRequest(`/workouts/${id}`, "DELETE");
            await loadWorkouts();
        } catch (err) {
            setError(err.message);
        }
    }

    const chartWorkouts = [...workouts]
        .sort(
            (a, b) =>
                new Date(b.workout_date) - new Date(a.workout_date)
        )
        .slice(0, 8)
        .reverse();

    const maxDuration = Math.max(
        ...chartWorkouts.map((workout) => Number(workout.duration)),
        1
    );

    return (
        <div className="section">
            <h2>Workouts</h2>
            <p>Record your workouts and keep track of your activity.</p>

            <form onSubmit={handleSubmit} className="entry-form">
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

                <label>Date</label>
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

                <button type="submit">
                    {editingId ? "Update Workout" : "Add Workout"}
                </button>

                {editingId && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            {error && <p className="error">{error}</p>}


            <div className="workout-chart">
                <h3>Workout Activity</h3>
                <p>Minutes spent on your recent workouts.</p>

                {chartWorkouts.length === 0 ? (
                    <p>Add a workout to see your activity chart.</p>
                ) : (
                    <div className="bar-chart">
                        {chartWorkouts.map((workout) => {
                            const minutes = Number(workout.duration);
                            const percentage = (minutes / maxDuration) * 100;

                            return (
                                <div
                                    className="bar-chart-item"
                                    key={workout.workout_id}
                                >
                                    <div className="bar-chart-label">
                                        <strong>{workout.workout_name}</strong>
                                        <span>
                                            {String(workout.workout_date).split("T")[0]}
                                        </span>
                                    </div>

                                    <div className="bar-chart-track">
                                        <div
                                            className="bar-chart-fill"
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>

                                    <strong className="bar-chart-duration">
                                        {minutes} min
                                    </strong>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
            
            <h3>Workout History</h3>

            {workouts.length === 0 ? (
                <p>No workouts recorded yet.</p>
            ) : (
                <div className="entry-list">
                    {workouts.map((workout) => (
                        <div className="entry-card" key={workout.workout_id}>
                            <div>
                                <strong>{workout.workout_name}</strong>
                                <p>{workout.duration} minutes</p>
                                <p>{String(workout.workout_date).split("T")[0]}</p>

                                {workout.description && (
                                    <p>{workout.description}</p>
                                )}
                            </div>

                            <div>
                                <button onClick={() => handleEdit(workout)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(workout.workout_id)}>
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

export default Workouts;
