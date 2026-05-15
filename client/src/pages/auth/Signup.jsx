import { useState } from "react";

import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { auth } from "../../firebase/firebase";

import { useNavigate, Link } from "react-router-dom";

import api from "../../api/axios";

import {
  FaUser,
  FaLock,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

import { motion } from "framer-motion";

const Signup = () => {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    if (auth.app.options.apiKey === "YOUR_API_KEY") {
      setError("Firebase is not configured properly");
      return;
    }

    setLoading(true);

    setError("");

    try {
      const result =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await updateProfile(result.user, {
        displayName: name,
      });

      const token =
        await result.user.getIdToken();

      localStorage.setItem("token", token);

      const res = await api.post("/auth/login", {
        token,
      });

      localStorage.setItem(
        "role",
        res.data.user.role
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate("/customer/dashboard");
    } catch (signupError) {
      console.error(signupError);

      setError(
        signupError.message ||
          "Unable to create account"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden bg-[#fff7ed]">

      {/* LEFT SIDE */}

      <motion.div
        initial={{ x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-orange-600 via-red-500 to-orange-400 items-center justify-center p-16"
      >

        {/* BLUR CIRCLES */}

        <div className="absolute w-72 h-72 bg-white/10 rounded-full top-10 left-10 blur-3xl"></div>

        <div className="absolute w-96 h-96 bg-white/10 rounded-full bottom-10 right-10 blur-3xl"></div>

        <div className="relative z-10 text-white">

          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-6xl font-black leading-tight"
          >
            Start Your <br />
            Dairy Journey
          </motion.h1>

          <motion.p
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-xl text-orange-100 max-w-lg leading-relaxed"
          >
            Join thousands of families who trust
            Bengal Heritage Dairy for purity,
            freshness, and premium nutrition.
          </motion.p>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8"
          >

            <h3 className="text-2xl font-bold">
              Why Choose Us?
            </h3>

            <div className="mt-8 space-y-5">

              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-white"></div>
                <p className="text-lg">
                  Farm Fresh Products
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-white"></div>
                <p className="text-lg">
                  100+ Years Heritage
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-white"></div>
                <p className="text-lg">
                  Daily Fresh Delivery
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-white"></div>
                <p className="text-lg">
                  Trusted By 50K+ Families
                </p>
              </div>

            </div>

          </motion.div>

        </div>

      </motion.div>

      {/* RIGHT SIDE */}

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">

        <motion.div
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full max-w-md"
        >

          <div className="bg-white/80 backdrop-blur-2xl border border-white/30 rounded-[40px] shadow-2xl p-10">

            {/* TITLE */}

            <div className="text-center">

              <h2 className="text-4xl font-black text-gray-800">
                Create Account
              </h2>

              <p className="mt-3 text-gray-500">
                Join Bengal Heritage Dairy today
              </p>

            </div>

            {/* ERROR */}

            {error && (
              <div className="mt-6 bg-red-100 border border-red-200 text-red-600 px-4 py-3 rounded-2xl text-sm">
                {error}
              </div>
            )}

            {/* FORM */}

            <form
              onSubmit={handleSignup}
              className="mt-8"
            >

              {/* NAME */}

              <div>

                <label className="text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <div className="mt-2 relative">

                  <FaUser className="absolute top-5 left-4 text-orange-500" />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    required
                    className="w-full h-14 rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 outline-none focus:ring-2 focus:ring-orange-400"
                  />

                </div>

              </div>

              {/* EMAIL */}

              <div className="mt-6">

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
                    required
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
                    placeholder="Create password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                    className="w-full h-14 rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 outline-none focus:ring-2 focus:ring-orange-400"
                  />

                </div>

              </div>

              {/* BUTTON */}

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                type="submit"
                disabled={loading}
                className="w-full h-14 rounded-2xl bg-gradient-to-r from-orange-600 to-red-500 text-white font-bold text-lg mt-8 shadow-lg hover:shadow-orange-300 transition-all duration-300 flex items-center justify-center gap-3"
              >

                {loading ? (
                  "Creating Account..."
                ) : (
                  <>
                    Create Account
                    <FaArrowRight />
                  </>
                )}

              </motion.button>

            </form>

            {/* LOGIN */}

            <p className="text-center text-gray-500 mt-8">

              Already have an account?{" "}

              <Link
                to="/login"
                className="text-orange-600 font-bold hover:text-red-500"
              >
                Sign In
              </Link>

            </p>

          </div>

        </motion.div>

      </div>

    </div>
  );
};

export default Signup;