function WorkoutCharts({ workouts }) {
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

            return workoutDay === dateString
                ? sum + Number(workout.duration)
                : sum;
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

    // Add together all minutes for each workout type
    const workoutTotals = Object.values(
        workouts.reduce((groups, workout) => {
            const name = workout.workout_name.trim();

            if (!groups[name]) {
                groups[name] = {
                    name,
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

    return (
        <div className="workout-charts">

            {/* Daily Exercise Minutes */}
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

            {/* Total Minutes by Workout Type */}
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
    );
}

export default WorkoutCharts;