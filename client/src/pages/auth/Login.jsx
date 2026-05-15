import { useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";

import { auth } from "../../firebase/firebase";
import { useNavigate, Link } from "react-router-dom";
import api from "../../api/axios";

import {
  FaGoogle,
  FaEnvelope,
  FaLock,
  FaArrowRight,
} from "react-icons/fa";

import { motion } from "framer-motion";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleEmailLogin = async () => {
    if (auth.app.options.apiKey === "YOUR_API_KEY") {
      setError("Firebase not configured properly");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const token = await result.user.getIdToken();

      localStorage.setItem("token", token);

      const res = await api.post("/auth/login", { token });

      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate(
        res.data.user.role === "admin"
          ? "/admin/dashboard"
          : "/customer/dashboard"
      );
    } catch (error) {
      console.error(error);
      setError("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();

    try {
      setLoading(true);

      const result = await signInWithPopup(auth, provider);

      const token = await result.user.getIdToken();

      localStorage.setItem("token", token);

      const res = await api.post("/auth/login", { token });

      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate(
        res.data.user.role === "admin"
          ? "/admin/dashboard"
          : "/customer/dashboard"
      );
    } catch (error) {
      console.error(error);
      setError("Google Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden bg-[#fef7ed]">

      {/* LEFT SECTION */}

      <motion.div
        initial={{ x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-orange-600 via-red-500 to-orange-400 items-center justify-center p-16"
      >

        {/* BACKGROUND CIRCLES */}

        <div className="absolute w-72 h-72 bg-white/10 rounded-full top-10 left-10 blur-3xl"></div>

        <div className="absolute w-96 h-96 bg-white/10 rounded-full bottom-10 right-10 blur-3xl"></div>

        <div className="relative z-10 text-white">

          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-6xl font-black leading-tight"
          >
            Bengal <br />
            Heritage Dairy
          </motion.h1>

          <motion.p
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-xl text-orange-100 max-w-lg leading-relaxed"
          >
            Bringing purity, tradition, and premium dairy
            experiences directly from Bengal farms to your
            doorstep.
          </motion.p>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold">
              Trusted Since 1924
            </h3>

            <div className="grid grid-cols-3 gap-6 mt-8">

              <div>
                <h2 className="text-4xl font-black">
                  50K+
                </h2>
                <p className="text-orange-100">
                  Families
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-black">
                  500+
                </h2>
                <p className="text-orange-100">
                  Products
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-black">
                  100+
                </h2>
                <p className="text-orange-100">
                  Years
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </motion.div>

      {/* RIGHT LOGIN SECTION */}

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">

        <motion.div
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full max-w-md"
        >

          <div className="bg-white/80 backdrop-blur-2xl border border-white/30 rounded-[40px] shadow-2xl p-10">

            <div className="text-center">

              <h2 className="text-4xl font-black text-gray-800">
                Welcome Back
              </h2>

              <p className="mt-3 text-gray-500">
                Login to continue your dairy journey
              </p>

            </div>

            {error && (
              <div className="mt-6 bg-red-100 border border-red-200 text-red-600 px-4 py-3 rounded-2xl text-sm">
                {error}
              </div>
            )}

            {/* EMAIL */}

            <div className="mt-8">

              <label className="text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <div className="mt-2 relative">

                <FaEnvelope className="absolute top-5 left-4 text-orange-500" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="w-full h-14 rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 outline-none focus:ring-2 focus:ring-orange-400"
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div className="mt-6">

              <label className="text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="mt-2 relative">

                <FaLock className="absolute top-5 left-4 text-orange-500" />

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  className="w-full h-14 rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 outline-none focus:ring-2 focus:ring-orange-400"
                />

              </div>

            </div>

            {/* LOGIN BUTTON */}

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleEmailLogin}
              disabled={loading}
              className="w-full h-14 rounded-2xl bg-gradient-to-r from-orange-600 to-red-500 text-white font-bold text-lg mt-8 shadow-lg hover:shadow-orange-300 transition-all duration-300 flex items-center justify-center gap-3"
            >
              {loading ? (
                "Signing In..."
              ) : (
                <>
                  Login
                  <FaArrowRight />
                </>
              )}
            </motion.button>

            {/* DIVIDER */}

            <div className="flex items-center gap-4 my-8">

              <div className="flex-1 h-[1px] bg-gray-200"></div>

              <p className="text-sm text-gray-400">
                OR CONTINUE WITH
              </p>

              <div className="flex-1 h-[1px] bg-gray-200"></div>

            </div>

            {/* GOOGLE BUTTON */}

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleGoogleLogin}
              className="w-full h-14 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-3 text-gray-700 font-semibold shadow-sm"
            >
              <FaGoogle className="text-red-500 text-xl" />
              Continue With Google
            </motion.button>

            {/* SIGNUP */}

            <p className="text-center text-gray-500 mt-8">

              Don&apos;t have an account?{" "}

              <Link
                to="/signup"
                className="text-orange-600 font-bold hover:text-red-500"
              >
                Create Account
              </Link>

            </p>

          </div>

        </motion.div>

      </div>

    </div>
  );
};

export default Login;