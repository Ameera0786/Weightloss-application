function WeightHistory({ weights, onEdit, onDelete }) {
    return (
        <>
            <h3>Weight History</h3>

            {weights.length === 0 ? ( <p>No weight entries yet.</p> ) : (
                <div className="entry-list">
                    {weights.map((entry) => (
                        <div className="entry-card" key={entry.entry_id}>
                            <div>
                                <strong>{entry.weight}</strong>
                                <span> lbs</span>
                                <p>{String(entry.entry_date).split("T")[0]}</p>
                            </div>

                            <div>
                                <button onClick={() => onEdit(entry)}> Edit </button>

                                <button onClick={() => onDelete(entry.entry_id)}> Delete </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}

export default WeightHistory;