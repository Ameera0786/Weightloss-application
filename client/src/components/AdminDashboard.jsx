import { useEffect, useState } from "react";
import { apiRequest } from "../api";

function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        loadStats();
    }, []);

    async function loadStats() {
        try {
            setError("");
            const data = await apiRequest("/analytics/usage-stats");
            setStats(data);
        } catch (err) {
            setError(err.message);
        }
    }

    if (error) {
        return (
            <div className="section">
                <h2>Admin Dashboard</h2>
                <p className="error">{error}</p>
                <button onClick={loadStats}>Try Again</button>
            </div>
        );
    }

    if (!stats) {
        return <p>Loading analytics...</p>;
    }

    return (
        <div className="section">
            <h2>Admin Dashboard</h2>
            <p>API usage statistics for the application.</p>

            <div className="workout-charts">
                <div className="workout-chart">
                    <h3>Total API Requests</h3>
                    <h2>{stats.total_requests ?? 0}</h2>
                </div>

                <div className="workout-chart">
                    <h3>Total API Errors</h3>
                    <h2>{stats.total_errors ?? 0}</h2>
                </div>
            </div>

            <div className="entry-list">
                <div className="form-buttons">
                    <h3>Endpoint Usage Statistics</h3>
                    <button onClick={loadStats}>Refresh</button>
                </div>

                {stats.endpoints.length === 0 ? (
                    <p>No API requests recorded yet.</p>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Endpoint</th>
                                    <th>Method</th>
                                    <th>Requests</th>
                                    <th>Errors</th>
                                    <th>Avg. Response Time</th>
                                </tr>
                            </thead>

                            <tbody>
                                {stats.endpoints.map((endpoint, index) => (
                                    <tr key={index}>
                                        <td>{endpoint.endpoint}</td>
                                        <td>{endpoint.method}</td>
                                        <td>{endpoint.request_count}</td>
                                        <td>{endpoint.error_count}</td>
                                        <td>
                                            {endpoint.average_response_time_ms} ms
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;