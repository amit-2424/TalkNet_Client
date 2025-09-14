import React, { useState } from "react";
import { Users, UserPlus, UserCheck, User } from "lucide-react";
import {
    dummyConnectionsData as connections,
    dummyFollowersData as followers,
    dummyFollowingData as following,
    dummyPendingConnectionsData as pendingConnections,
} from "../../assets/assets";
import { useNavigate } from "react-router-dom";

const Connection = () => {
    const navigate = useNavigate();

    const dataArray = [
        { id: "followers", label: "Followers", value: followers, icon: Users },
        { id: "following", label: "Following", value: following, icon: UserCheck },
        { id: "pending", label: "Pending", value: pendingConnections, icon: UserPlus },
        { id: "connections", label: "Connections", value: connections, icon: User },
    ];

    const [activeTab, setActiveTab] = useState("followers");

    const activeData = dataArray.find((tab) => tab.id === activeTab)?.value || [];

    // Handle extra button actions
    const handleAction = (userId, type) => {
        if (type === "unfollow") {
            console.log("Unfollow user:", userId);
        }
        if (type === "accept") {
            console.log("Accept connection:", userId);
        }
        if (type === "message") {
            navigate(`/messages/${userId}`);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            {/* Header */}
            <h1 className="text-2xl font-bold text-gray-800">Connections</h1>
            <p className="text-gray-500 mb-6">
                Manage your network and discover new connections
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {dataArray.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white shadow-sm rounded-lg p-4 text-center border"
                    >
                        <b className="text-2xl font-bold text-indigo-600">
                            {item.value.length}
                        </b>
                        <p className="text-gray-600 text-sm">{item.label}</p>
                    </div>
                ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 flex-wrap">
                {dataArray.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition ${activeTab === tab.id
                                ? "bg-indigo-600 text-white shadow"
                                : "bg-white text-gray-600 hover:bg-gray-100"
                                }`}
                        >
                            <Icon size={16} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Profiles */}
            {activeData.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {activeData.map((user) => (
                        <div
                            key={user._id}
                            className="bg-white shadow-sm rounded-lg p-4 flex items-start gap-4 border"
                        >
                            <img
                                src={user.profile_picture}
                                alt={user.full_name}
                                className="w-14 h-14 rounded-full object-cover"
                            />
                            <div className="flex flex-col gap-3">
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-800">
                                        {user.full_name}
                                    </h3>
                                    <p className="text-gray-500 text-sm">@{user.username}</p>
                                    <p className="text-gray-500 text-sm">{user.bio.slice(0,40)}</p>
                                </div>

                                {/* Buttons */}
                                <div className="flex gap-2">
                                    {/* Always show View Profile */}
                                    <button
                                        onClick={() => navigate(`/profile/${user._id}`)}
                                        className="px-3 py-1 text-sm font-medium rounded bg-slate-200 text-slate-800 hover:bg-slate-300 transition"
                                    >
                                        View Profile
                                    </button>

                                    {/* Show extra action based on tab */}
                                    {activeTab === "following" && (
                                        <button
                                            onClick={() => handleAction(user._id, "unfollow")}
                                            className="px-3 py-1 text-sm font-medium rounded bg-red-500 text-white hover:bg-red-600 transition"
                                        >
                                            Unfollow
                                        </button>
                                    )}
                                    {activeTab === "pending" && (
                                        <button
                                            onClick={() => handleAction(user._id, "accept")}
                                            className="px-3 py-1 text-sm font-medium rounded bg-green-500 text-white hover:bg-green-600 transition"
                                        >
                                            Accept
                                        </button>
                                    )}
                                    {activeTab === "connections" && (
                                        <button
                                            onClick={() => handleAction(user._id, "message")}
                                            className="px-3 py-1 text-sm font-medium rounded bg-indigo-500 text-white hover:bg-indigo-600 transition"
                                        >
                                            Message
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 text-center mt-10">
                    No {activeTab} found.
                </p>
            )}
        </div>
    );
};

export default Connection;
