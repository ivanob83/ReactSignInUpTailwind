import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import GoogleIcon from "@/assets/google.svg";
import { signInWithEmailAndPassword } from "firebase/auth";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/firebase";
import { FirebaseError } from "firebase/app";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/authSlice";
import Button from "@/components/Button";
import type { SubmitHandler } from "react-hook-form";
import {
    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence,
} from "firebase/auth";

type FormData = {
    email: string;
    password: string;
    rememberMe: boolean;
};

export default function SignIn() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [authError, setAuthError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        mode: "onTouched",
        criteriaMode: "all",
    });

    const onSubmit: SubmitHandler<FormData> = async (data) => {
        setAuthError(null); // reset
        try {
            const rememberMe = data.rememberMe;
            await setPersistence(
                auth,
                rememberMe ? browserLocalPersistence : browserSessionPersistence
            );
            const userCredential = await signInWithEmailAndPassword(
                auth,
                data.email,
                data.password
            );

            const user = userCredential.user;
            const token = await user.getIdToken();

            dispatch(setUser({ uid: user.uid, email: user.email!, token }));

            navigate("/dashboard");
        } catch (error) {
            if (error instanceof FirebaseError) {
                setAuthError(error.message);
            } else {
                setAuthError("Something went wrong. Please try again.");
            }
        }
    };

    const handleGoogleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;
            const token = await user.getIdToken();

            // Save user in Redux
            dispatch(
                setUser({
                    uid: user.uid,
                    email: user.email!,
                    token,
                })
            );

            navigate("/dashboard");
        } catch (error) {
            if (error instanceof FirebaseError) {
                setAuthError("Google login error:", error.message);
            } else {
                setAuthError("Something went wrong. Please try again.");
            }
        }
    };
    return (
        <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 min-h-screen bg-gray-50">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm bg-white rounded-lg shadow-md p-8">
                <img
                    alt="Your Company"
                    src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                    className="mx-auto h-10 w-auto"
                />
                <h2 className="mt-5 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
                    Sign In
                </h2>

                {authError && (
                    <div className="mt-10 p-4 text-center bg-red-50 border rounded-md border-red-300 text-sm/6 text-red-600">
                        {authError}
                    </div>
                )}

                <form
                    action="#"
                    method="POST"
                    className="space-y-6 mt-5"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm/6 font-medium text-gray-900"
                        >
                            Email
                        </label>
                        <div className="mt-2">
                            <input
                                type="email"
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                                        message: "Invalid email address",
                                    },
                                })}
                            />
                        </div>
                        {errors.email && (
                            <div className="text-sm/6 text-red-600 mt-1">
                                {errors.email.message}
                            </div>
                        )}
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="password"
                                className="block text-sm/6 font-medium text-gray-900"
                            >
                                Password
                            </label>
                            <div className="text-sm">
                                <Link
                                    to="/forgot-password"
                                    className="font-semibold text-indigo-600 hover:text-indigo-500"
                                >
                                    Forgot Password?
                                </Link>
                            </div>
                        </div>
                        <div className="mt-2">
                            <input
                                type="password"
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                placeholder="Choose a password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 8,
                                        message:
                                            "Password must be at least 8 characters",
                                    },
                                })}
                            />
                            {errors.password && (
                                <div className="text-sm/6 text-red-600 mt-1">
                                    {errors.password.message}
                                </div>
                            )}
                        </div>
                        <div className="my-3">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                value=""
                                id="rememberMe"
                                {...register("rememberMe")}
                            />
                            <label
                                className="text-sm/6 text-gray-900 ml-2"
                                htmlFor="rememberMe"
                            >
                                Remember Me
                            </label>
                        </div>
                    </div>

                    <div>
                        <Button type="submit" fullWidth variant="primary">
                            Sign In
                        </Button>
                    </div>
                </form>

                <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 border-t border-gray-300"></div>
                    <span className="text-sm text-gray-500">or</span>
                    <div className="flex-1 border-t border-gray-300"></div>
                </div>

                <button
                    type="button"
                    className="flex w-full justify-center items-center gap-2 rounded-md border border-gray-300 px-3 py-1.5 text-sm/6 font-semibold text-gray-900 shadow-xs hover:bg-gray-50"
                    onClick={handleGoogleLogin}
                >
                    <img src={GoogleIcon} alt="Google" className="h-5 w-5" />
                    Continue with Google
                </button>

                <p className="mt-10 text-center text-sm/6 text-gray-500">
                    Don't have an account?
                    <Link
                        to="/signup"
                        className="font-semibold text-indigo-600 hover:text-indigo-500 ml-1"
                    >
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>
    );
}
