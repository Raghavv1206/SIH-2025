"use client";

import React, { useEffect, useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const Login = () => {
  const { data: session } = useSession();
  const router = useRouter();

  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [type, setType] = useState("tourist");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if logged in
  useEffect(() => {
    if (session?.user?.type) {
      if (session.user.type === "tourist") router.push("/touristpage");
      else if (session.user.type === "artisan") router.push("/artisanpage");
      else if (session.user.type === "government") router.push("/govtpage");
    }
  }, [session, router]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const credentials = { email, password, type };
      if (isSignup) credentials.username = username;
      credentials.mode = isSignup ? "signup" : "login";

      const res = await signIn("credentials", {
        redirect: false,
        ...credentials,
      });

      if (res?.error) {
        setError(res.error);
      } else {
        if (type === "tourist") router.push("/touristpage");
        else if (type === "artisan") router.push("/artisanpage");
        else if (type === "government") router.push("/govtpage");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // ✅ Save chosen type before redirect
    localStorage.setItem("loginType", type);

    signIn("google", {
      callbackUrl:
        type === "tourist"
          ? "/touristpage"
          : type === "artisan"
          ? "/artisanpage"
          : "/govtpage",
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/login.jpg"
        alt="Forest"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      {/* Glassmorphic Login Box */}
      <div className="relative z-10 w-full max-w-md p-7 rounded-2xl bg-white/10 backdrop-blur-xl shadow-2xl border border-white/20 animate-fade-in-up">
        <h1 className="text-center font-bold text-4xl mb-6 text-white drop-shadow-md">
          {isSignup ? "Create Your Account" : "Welcome Back"}
        </h1>

        {/* User Type Selector */}
        <div className="flex gap-3 mb-6 justify-center">
          {["tourist", "artisan", "government"].map((t) => (
            <button
              key={t}
              type="button"
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                type === t
                  ? "bg-green-600/90 text-white shadow-lg"
                  : "bg-white/20 text-white/80 hover:bg-white/30"
              }`}
              onClick={() => setType(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Auth Form */}
        <form onSubmit={handleAuth} className="flex flex-col gap-4">
          {isSignup && (
            <input
              type="text"
              placeholder="Username"
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-green-400"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-green-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-green-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600/90 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-all disabled:opacity-50"
          >
            {loading ? "Please wait..." : isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        {/* Switch between login/signup */}
        <p className="text-white/80 text-sm mt-4 text-center">
          {isSignup ? "Already have an account?" : "Don’t have an account?"}{" "}
          <button
            className="text-green-400 hover:underline"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>

        {/* Divider */}
        <div className="flex items-center w-full gap-2 my-6">
          <hr className="flex-grow border-white/30" />
          <span className="text-white/60 text-sm">OR</span>
          <hr className="flex-grow border-white/30" />
        </div>

        {/* Google Button */}
        <button
          onClick={handleGoogleLogin}
          className="flex items-center justify-center gap-2 w-full bg-white/20 text-white rounded-lg px-6 py-3 font-semibold hover:bg-white/30 shadow-lg transition-all"
        >
          <Image
            src="/images/google-icon.png"
            alt="Google"
            width={28}
            height={28}
            className="rounded-full"
          />
          <span>Continue with Google</span>
        </button>
      </div>
    </div>
  );
};

export default Login;
