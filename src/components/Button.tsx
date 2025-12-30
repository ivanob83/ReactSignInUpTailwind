import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "danger" | "outline";
    fullWidth?: boolean;
    children: React.ReactNode;
}

export default function Button({
    variant = "primary",
    fullWidth = false,
    className = "",
    children,
    ...props
}: ButtonProps) {
    const baseStyles =
        "flex justify-center items-center rounded-md px-3 py-1.5 text-sm/6 font-semibold shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors";

    const variantStyles = {
        primary: "bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:outline-indigo-600",
        secondary:
            "bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:outline-gray-600",
        danger: "bg-red-600 text-white hover:bg-red-500 focus-visible:outline-red-600",
        outline: "border border-gray-300 text-gray-900 hover:bg-gray-50 focus-visible:outline-gray-600",
    };

    const widthStyles = fullWidth ? "w-full" : "";

    const finalClassName = `${baseStyles} ${variantStyles[variant]} ${widthStyles} ${className}`.trim();

    return (
        <button className={finalClassName} {...props}>
            {children}
        </button>
    );
}
