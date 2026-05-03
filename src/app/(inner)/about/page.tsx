"use client";

import { useUserProfile } from "@/hooks/get-profile";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AboutPage() {
    const { data: userData, loading, error } = useUserProfile();
    const router = useRouter();

    useEffect(() => {
        // If user is not authenticated, redirect to login
        if (!loading && (!userData || error)) {
            router.push('/login');
        }
    }, [userData, loading, error, router]);

    if (loading) {
        return (
            <div className="space-y-4 p-4">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-300 rounded w-1/4 mb-4"></div>
                    <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                </div>
            </div>
        );
    }

    if (error || !userData) {
        return (
            <div className="space-y-4 p-4">
                <p className="text-red-500">Access denied. Redirecting to login...</p>
            </div>
        );
    }

    return (
        <div className="space-y-4 p-4">
            <h1 className="text-2xl font-bold">About</h1>
            <p className="text-gray-600">Welcome, {userData.name}</p>
            <div className="bg-white p-4 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-2">User Information</h2>
                <p><strong>Name:</strong> {userData.name}</p>
                <p><strong>Email:</strong> {userData.email}</p>
                <p><strong>Phone:</strong> {userData.phone}</p>
                <p><strong>Role:</strong> {userData.role}</p>
                <p><strong>Email Verified:</strong> {userData.isVerify ? "Yes" : "No"}</p>
                <p><strong>Joined:</strong> {new Date(userData.createdAt).toLocaleDateString()}</p>
            </div>
        </div>
    );
}
