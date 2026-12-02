import { useEffect, useState } from "react";
import Login from "./components/Login";
import WeightTracking from "./components/WeightTracking";
import Workouts from "./components/Workouts";
import AdminDashboard from "./components/AdminDashboard";
import { apiRequest } from "./api";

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