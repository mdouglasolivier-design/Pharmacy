import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [adminPassphrase, setAdminPassphrase] = useState("");
    const [userType, setUserType] = useState("user");
    const navigate = useNavigate();
    const location = useLocation();

    const loginSubmit = async (e) => {
        e.preventDefault();

        const loginDetails = { username, password };
        if (userType === "admin") {
            loginDetails.adminPassphrase = adminPassphrase;
        }

        try {
            const res = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(loginDetails),
            });

            if (!res.ok) {
                toast.error("Please check your credentials");
                return;
            }

            const data = await res.json();
            localStorage.setItem('userType', data.userType);
            toast.success(`Logged in as: ${data.userType}`);
            navigate(location.state?.from || (data.userType === "admin" ? "/admin" : "/profile"), { replace: true });
        } catch {
            toast.error("Login failed. Please try again.");
        }
    };

    return (
        <main className="auth-shell">
            <aside className="auth-aside">
                <Link to="/" className="brand brand--light" aria-label="Carewell Pharmacy home">
                    <span className="brand__mark" aria-hidden="true">✚</span>
                    <span className="brand__name">carewell<span>pharmacy</span></span>
                </Link>
                <div className="auth-aside__message">
                    <span className="eyebrow">Good to have you back</span>
                    <h1>Your wellbeing, in good hands.</h1>
                    <p>Sign in to continue to your Carewell account and keep your everyday care close.</p>
                </div>
                <div className="auth-aside__footer">Carewell Pharmacy · Everyday care, with a little more heart.</div>
            </aside>

            <section className="auth-main">
                <div className="auth-card">
                    <Link to="/" className="auth-card__toplink">← Back to Carewell</Link>
                    <h2>Welcome back</h2>
                    <p className="auth-card__intro">Enter your details below to access your account.</p>
                    <form className="auth-form" onSubmit={loginSubmit}>
                        <label className="auth-form__field">
                            <span className="field-label">Username</span>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                autoComplete="username"
                                className="field-control"
                                placeholder="Your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </label>
                        <label className="auth-form__field">
                            <span className="field-label">Password</span>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                autoComplete="current-password"
                                className="field-control"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </label>
                        <label className="auth-form__field">
                            <span className="field-label">Account type</span>
                            <select
                                id="userType"
                                name="userType"
                                className="field-control"
                                value={userType}
                                onChange={(e) => setUserType(e.target.value)}
                            >
                                <option value="user">Customer</option>
                                <option value="admin">Administrator</option>
                            </select>
                        </label>
                        {userType === "admin" && (
                            <label className="auth-form__field">
                                <span className="field-label">Admin passphrase</span>
                                <input
                                    type="password"
                                    id="adminPassphrase"
                                    name="adminPassphrase"
                                    autoComplete="current-password"
                                    className="field-control"
                                    placeholder="Enter your admin passphrase"
                                    value={adminPassphrase}
                                    onChange={(e) => setAdminPassphrase(e.target.value)}
                                    required
                                />
                            </label>
                        )}
                        <button type="submit" className="button-primary auth-form__submit">Sign in <span aria-hidden="true">→</span></button>
                    </form>
                    <p className="auth-card__switch">New to Carewell? <Link to="/sign-up">Create an account</Link></p>
                </div>
            </section>
        </main>
    );
};

export default LoginPage;
