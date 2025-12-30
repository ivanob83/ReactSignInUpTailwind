import { useState } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { Link } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/firebase";
import { FirebaseError } from "firebase/app";
import Button from "../components/Button";

type FormData = {
    email: string;
};

export default function ForgotPassword() {
    const actionCodeSettings = {
        url: `${window.location.origin}/reset-password`,
        handleCodeInApp: true,
    };

    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        mode: "onTouched",
        criteriaMode: "all",
    });

    const onSubmit: SubmitHandler<FormData> = async (data) => {
        setError(null);
        setMessage(null);
        try {
            await sendPasswordResetEmail(auth, data.email, actionCodeSettings);
            setMessage("Password reset email sent! Check your inbox.");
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
                    Forgot Password
                </h2>
                <p className="text-sm/6 text-gray-900 text-center mt-2">
                    Enter your email and we'll send you a password reset link.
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
                            htmlFor="email"
                            className="block text-sm/6 font-medium text-gray-900"
                        >
                            Email
                        </label>
                        <div className="mt-2">
                            <input
                                type="email"
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                placeholder="Enter your email"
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
                        <Button type="submit" fullWidth variant="primary">
                            Submit
                        </Button>
                    </div>
                </form>

                <p className="mt-10 text-center text-sm/6 text-gray-500">
                    Go back to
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
