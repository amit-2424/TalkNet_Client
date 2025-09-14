import { Check, Heart, MapPin, MessageCircle, Plus, UserPlus, Users, Users2 } from "lucide-react";
import { dummyUserData } from "../assets/assets";

const UserCard = ({ user }) => {

    const currentUser = dummyUserData;

    const handleFollow = async () => {

    }
    const handleConnectionRequest = async () => {

    }

    return (
        <div
            key={user._id}
            className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl shadow-md border border-gray-100 flex flex-col items-center justify-between max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg w-full mx-auto"
        >
            {/* Profile Image & Info */}
            <div className="flex flex-col items-center justify-center mb-4">
                <img
                    src={user.profile_picture}
                    alt={user.username}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover"
                />
                <div className="text-center mt-2">
                    <h3 className="font-semibold text-base sm:text-lg text-gray-800">
                        {user.full_name}
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-sm">@{user.username}</p>
                </div>
            </div>

            {/* Bio */}
            <p className="text-gray-600 text-xs sm:text-sm text-center leading-relaxed mb-4 line-clamp-3">
                {user.bio}
            </p>

            {/* Location & Followers */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-3">
                <div className="flex items-center border rounded-full px-2 sm:px-3 py-1 border-slate-300">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="truncate max-w-[120px] sm:max-w-[200px]">
                        {user.location}
                    </span>
                </div>
                <div className="flex items-center border rounded-full px-2 sm:px-3 py-1 border-slate-300">
                    <Users className="h-4 w-4 mr-1" />
                    <span>{user.followers.length} Followers</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2 w-full">
                <button
                    onClick={handleFollow}
                    disabled={currentUser.following.includes(user._id)}
                    className="flex-1 flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-2 sm:py-2.5 px-4 rounded-lg font-medium transition-colors hover:from-indigo-600 hover:to-purple-600 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    <UserPlus className="h-4 w-4 mr-2" />
                    {currentUser.following.includes(user._id) ? "Following" : "Follow"}
                </button>
                <button onClick={handleConnectionRequest} className="flex items-center justify-center bg-white border border-slate-300 rounded-lg p-2 sm:px-4 transition-colors hover:bg-gray-50">
                    {currentUser.following.includes(user._id) ? (
                        <MessageCircle className="h-5 w-5 text-gray-500" />
                    ) : (
                        <Plus className="h-5 w-5 text-gray-500" />
                    )}
                </button>
            </div>
        </div>

    );
};


export default UserCard;