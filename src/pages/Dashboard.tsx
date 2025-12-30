import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "@/store";
import { Logout } from "@/hooks/useLogout";

export default function Dashboard() {
    const user = useSelector((state: RootState) => state.auth);
    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 min-h-screen bg-gray-50">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm bg-white rounded-lg shadow-md p-8">
                <img
                    alt="Your Company"
                    src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                    className="mx-auto h-10 w-auto"
                />
                <h1 className="mt-5 text-center text-3xl/9 font-bold tracking-tight text-gray-900">
                    Dashboard
                </h1>

                <div className="mt-5">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                Welcome back!
                            </h2>
                            <p className="text-sm text-gray-600 mt-1">
                                Here's your profile information
                            </p>
                        </div>
                        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center">
                            <span className="text-2xl font-bold text-indigo-600">
                                {user.email?.[0].toUpperCase()}
                            </span>
                        </div>
                    </div>

                    <div className="space-y-4 border-t pt-6">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600 font-medium">
                                Email:
                            </span>
                            <span className="text-gray-900 break-all">
                                {user.email}
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600 font-medium">
                                User ID:
                            </span>
                            <span className="text-gray-900 text-sm break-all">
                                {user.uid}
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600 font-medium">
                                Account Status:
                            </span>
                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                                Active
                            </span>
                        </div>
                        <div className="flex justify-center items-center">
                            <Logout />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
