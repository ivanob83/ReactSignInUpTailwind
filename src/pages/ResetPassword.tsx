import { useState } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { confirmPasswordReset } from "firebase/auth";
import { auth } from "@/firebase";
import { FirebaseError } from "firebase/app";
import Button from "../components/Button";

type FormData = {
    password: string;
    confirmPassword: string;
};

export default function ResetPassword() {
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const oobCode = searchParams.get("oobCode");

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<FormData>({
        mode: "onTouched",
        criteriaMode: "all",
    });

    const onSubmit: SubmitHandler<FormData> = async (data) => {
        setError(null);
        setMessage(null);

        if (!oobCode) {
            setError("Invalid password reset link.");
            return;
        }

        if (data.password !== data.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            await confirmPasswordReset(auth, oobCode, data.password);
            setMessage("Password successfully reset! You can now login.");
            setTimeout(() => {
                navigate("/signin");
            }, 3000);
        } catch (err) {
            if (err instanceof FirebaseError) {
                setError(err.message);
            } else {
                setError("Something went wrong. Please try again.");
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
                    Reset Password
                </h2>
                <p className="text-sm/6 text-gray-900 text-center mt-2">
                    Enter your new password below.
                </p>

                {message && (
                    <div className="mt-5 p-4 text-center bg-green-50 border rounded-md border-green-300 text-sm/6 text-green-600">
                        {message}
                    </div>
                )}
                {error && (
                    <div className="mt-5 p-4 text-center bg-red-50 border rounded-md border-red-300 text-sm/6 text-red-600">
                        {error}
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
                            htmlFor="password"
                            className="block text-sm/6 font-medium text-gray-900"
                        >
                            New Password
                        </label>
                        <div className="mt-2">
                            <input
                                type="password"
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                placeholder="Enter new password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 8,
                                        message: "Minimum 8 characters",
                                    },
                                })}
                            />
                        </div>
                        {errors.password && (
                            <div className="text-sm/6 text-red-600 mt-1">
                                {errors.password.message}
                            </div>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="confirmPassword"
                            className="block text-sm/6 font-medium text-gray-900"
                        >
                            Confirm Password
                        </label>
                        <div className="mt-2">
                            <input
                                type="password"
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                placeholder="Confirm new password"
                                {...register("confirmPassword", {
                                    required: "Confirm your password",
                                })}
                            />
                        </div>
                        {errors.confirmPassword && (
                            <div className="text-sm/6 text-red-600 mt-1">
                                {errors.confirmPassword.message}
                            </div>
                        )}
                    </div>

                    <div>
                        <Button type="submit" fullWidth variant="primary">
                            Reset Password
                        </Button>
                    </div>
                </form>

                <p className="mt-10 text-center text-sm/6 text-gray-500">
                    Back to
                    <Link
                        to="/signin"
                        className="font-semibold text-indigo-600 hover:text-indigo-500 ml-1"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    );
}
