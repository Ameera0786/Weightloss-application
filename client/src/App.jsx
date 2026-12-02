import { useEffect, useState } from "react";
import Login from "./components/Login";
import WeightTracking from "./components/WeightTracking";
import Workouts from "./components/Workouts";
import { apiRequest } from "./api";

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

function App() {
    const [user, setUser] = useState(null);
    const [activeSection, setActiveSection] = useState("weight");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function checkSession() {
            try {
                const currentUser = await apiRequest("/auth/me");
                setUser(currentUser);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        checkSession();
    }, []);

    async function handleLogout() {
        try {
            await apiRequest("/auth/logout", "POST");
            setUser(null);
            setActiveSection("weight");
        } catch (err) {
            alert(err.message);
        }
    }

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!user) {
        return <Login onLogin={setUser} />;
    }

    const isAdmin = user.role === "admin";

    return (
        <div className="app">
            <header className="header">
                <h1>Weight Tracker</h1>

                <div>
                    <span>
                        Welcome, {user.username}!
                        {isAdmin && " (Admin)"}
                    </span>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </header>

            {isAdmin ? (
                <main>
                    <AdminDashboard />
                </main>
            ) : (
                <>
                    <nav className="navigation">
                        <button
                            className={activeSection === "weight" ? "active" : ""}
                            onClick={() => setActiveSection("weight")}
                        >
                            Weight Tracking
                        </button>

                        <button
                            className={activeSection === "workouts" ? "active" : ""}
                            onClick={() => setActiveSection("workouts")}
                        >
                            Workouts
                        </button>
                    </nav>

                    <main>
                        {activeSection === "weight" && <WeightTracking />}
                        {activeSection === "workouts" && <Workouts />}
                    </main>
                </>
            )}
        </div>
    );
}

export default App;