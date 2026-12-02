import { useState } from "react";
import { apiRequest } from "../api";

function Login({ onLogin }) {
    const [isRegistering, setIsRegistering] = useState(false);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (isRegistering) {
                await apiRequest("/auth/register", "POST", {
                    username,
                    email,
                    password
                });
            }

            await apiRequest("/auth/login", "POST", {
                email,
                password
            });

            const user = await apiRequest("/auth/me");
            onLogin(user);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Weight Tracker</h1>
                <p>Track your progress, one step at a time.</p>

                {isRegistering && (
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                )}

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                {error && <p className="error">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading
                        ? "Please wait..."
                        : isRegistering
                            ? "Create Account"
                            : "Login"}
                </button>

                <p>
                    {isRegistering
                        ? "Already have an account?"
                        : "Don't have an account?"}

                    <button
                        type="button"
                        className="switch-button"
                        onClick={() => {
                            setIsRegistering(!isRegistering);
                            setError("");
                        }}
                    >
                        {isRegistering ? "Login" : "Register"}
                    </button>
                </p>
            </form>
        </div>
    );
}

export default Login;
