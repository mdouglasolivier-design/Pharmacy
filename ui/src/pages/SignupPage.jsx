import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const SignupPage = () => {
    const [username, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [userType, setUserType] = useState("user");
    const navigate = useNavigate();

    const signupSubmit = async (userDetails) => {
        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userDetails),
            });

            if (!res.ok) {
                toast.error("Unable to create your account. Check your details and try again.");
                return;
            }

            toast.success("Your account is ready. Please sign in.");
            navigate("/login");
        } catch {
            toast.error("Signup failed. Please try again.");
        }
    };

    const submitForm = (e) => {
        e.preventDefault();
        signupSubmit({ username, password, email, userType });
    };

    return (
        <main className="auth-shell">
            <aside className="auth-aside">
                <Link to="/" className="brand brand--light" aria-label="Carewell Pharmacy home">
                    <span className="brand__mark" aria-hidden="true">✚</span>
                    <span className="brand__name">carewell<span>pharmacy</span></span>
                </Link>
                <div className="auth-aside__message">
                    <span className="eyebrow">Your care, made easier</span>
                    <h1>A healthier routine starts here.</h1>
                    <p>Create your account to browse our collection and make your Carewell experience personal.</p>
                </div>
                <div className="auth-aside__footer">Carewell Pharmacy · Everyday care, with a little more heart.</div>
            </aside>

            <section className="auth-main">
                <div className="auth-card">
                    <Link to="/" className="auth-card__toplink">← Back to Carewell</Link>
                    <h2>Create your account</h2>
                    <p className="auth-card__intro">A few details are all you need to get started.</p>
                    <form className="auth-form" onSubmit={submitForm}>
                        <label className="auth-form__field">
                            <span className="field-label">Name</span>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                autoComplete="name"
                                className="field-control"
                                placeholder="Your name"
                                value={username}
                                onChange={(e) => setUserName(e.target.value)}
                                required
                            />
                        </label>
                        <label className="auth-form__field">
                            <span className="field-label">Email address</span>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                autoComplete="email"
                                className="field-control"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </label>
                        <label className="auth-form__field">
                            <span className="field-label">Password</span>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                autoComplete="new-password"
                                className="field-control"
                                placeholder="Create a password"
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
                        <button type="submit" className="button-primary auth-form__submit">Create account <span aria-hidden="true">→</span></button>
                    </form>
                    <p className="auth-card__switch">Already have an account? <Link to="/login">Sign in</Link></p>
                </div>
            </section>
        </main>
    );
};

export default SignupPage;
