function WorkoutHistory({ workouts, onEdit, onDelete }) {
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
        <div className="entry-list">
            <h3>Workout History</h3>

            {groupedWorkouts.length === 0 ? (
                <p>No workouts logged yet.</p>
            ) : (
                groupedWorkouts.map(group => (
                    <div
                        className="entry-card"
                        key={`${group.date}_${group.name.toLowerCase()}`}
                    >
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
                                            <p>{workout.duration} minutes</p>

                                            {workout.description && (
                                                <p>{workout.description}</p>
                                            )}

                                            <div className="form-buttons">
                                                <button
                                                    type="button"
                                                    onClick={() => onEdit(workout)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => onDelete(workout.workout_id)}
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
                                    onClick={() => onEdit(group.entries[0])}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => onDelete(group.entries[0].workout_id)}
                                >
                                    Delete
                                </button>
                            </div>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}

export default WorkoutHistory;