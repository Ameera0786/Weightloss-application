function WorkoutForm({
    workoutName,
    setWorkoutName,
    duration,
    setDuration,
    workoutDate,
    setWorkoutDate,
    description,
    setDescription,
    editingId,
    onSubmit,
    onCancel
}) {
    return (
        <form className="entry-form" onSubmit={onSubmit}>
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
                    <button type="button" onClick={onCancel}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default WorkoutForm;