import { useEffect, useState } from "react";
import { apiRequest } from "../api";

import WorkoutForm from "./WorkoutForm";
import WorkoutCharts from "./WorkoutCharts";
import WorkoutHistory from "./WorkoutHistory";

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
            setError("");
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
            description
        };

        try {
            if (editingId) {
                await apiRequest(
                    `/workouts/${editingId}`,
                    "PUT",
                    workoutData
                );
            } else {
                await apiRequest("/workouts/", "POST", workoutData);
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
        setWorkoutDate(String(workout.workout_date).split("T")[0]);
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

    return (
        <div className="section">
            <h2>Workout Tracking</h2>
            <p>Keep track of your workouts and exercise progress.</p>

            <WorkoutForm
                workoutName={workoutName}
                setWorkoutName={setWorkoutName}
                duration={duration}
                setDuration={setDuration}
                workoutDate={workoutDate}
                setWorkoutDate={setWorkoutDate}
                description={description}
                setDescription={setDescription}
                editingId={editingId}
                onSubmit={handleSubmit}
                onCancel={clearForm}
            />

            {error && <p className="error">{error}</p>}

            <WorkoutCharts workouts={workouts} />

            <WorkoutHistory
                workouts={workouts}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}

export default Workouts;