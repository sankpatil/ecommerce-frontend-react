
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { signupUser } from "../redux/features/auth/authThunks";
import { toast } from "react-toastify";

function Signup() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { loading, error, message } = useSelector(
        (state) => state.auth
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await dispatch(
                signupUser({
                    username,
                    email,
                    password,
                })
            ).unwrap();

            toast.success("Account created successfully!");

            navigate("/login");
        } catch (error) {
            toast.error(
                typeof error === "string"
                    ? error
                    : "Signup failed. Please try again."
            );

            console.log("Signup failed:", error);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50 px-4 py-10">

            {/* Main Container */}
            <div className="mx-auto flex min-h-[80vh] w-full max-w-md items-center justify-center">

                {/* Signup Card */}
                <div className="w-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">

                    {/* Heading */}
                    <div className="mb-8 text-center">

                        <Link
                            to="/"
                            className="inline-flex items-baseline text-3xl tracking-[-1.5px] text-neutral-950"
                        >
                            <span className="font-medium">spor</span>
                            <span className="ml-[1px] font-serif italic text-neutral-500">
                                a
                            </span>
                        </Link>

                        <h1 className="mt-6 text-2xl font-semibold tracking-tight text-neutral-950">
                            Create Account
                        </h1>

                        <p className="mt-2 text-sm text-neutral-500">
                            Join SPORA and start shopping today.
                        </p>

                    </div>

                    {/* Error Message */}
                    {/* {error && (
                        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )} */}

                    {/* Signup Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Username */}
                        <div>
                            <label
                                htmlFor="username"
                                className="mb-2 block text-sm font-medium text-neutral-700"
                            >
                                Username
                            </label>

                            <input
                                id="username"
                                type="text"
                                name="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                required
                                className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-neutral-700"
                            >
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-neutral-700"
                            >
                                Password
                            </label>

                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a password"
                                required
                                className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-neutral-950 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    {/* Login Link */}
                    <div className="mt-7 border-t border-neutral-200 pt-6 text-center">

                        <p className="text-sm text-neutral-500">
                            Already have an account?

                            <Link
                                to="/login"
                                className="ml-1 font-semibold text-neutral-950 hover:underline"
                            >
                                Sign In
                            </Link>
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Signup;
