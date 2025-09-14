import { Edit, MapPin, Calendar, CheckCircle } from "lucide-react";
import moment from "moment";

const UserProfileInfo = ({ user = {}, onEdit = () => { }, profileId, posts }) => {
    if (!user || !user.full_name) {
        return (
            <div className="px-6 pt-20 pb-6 text-center text-gray-500">
                Loading profile...
            </div>
        );
    }

    return (
        <div className="px-4 sm:px-6 pt-20 pb-6 relative bg-slate-50 shadow-md rounded-lg">
            {/* Profile Picture */}
            <div className="absolute -top-14 left-1/2 sm:left-6 transform -translate-x-1/2 sm:translate-x-0">
                <img
                    src={user.profile_picture}
                    alt={user.full_name || "Profile"}
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-white shadow-md object-cover"
                />
            </div>

            {/* Profile Header */}
            <div className="flex flex-col sm:flex-row justify-start items-start md:-mt-12 sm:ml-36 mb-4 text-center sm:text-left">
                <div>
                    <div className="flex flex-col md:flex-row justify-between mb-6">
                        <div>
                            <h2 className="text-lg sm:text-2xl font-semibold text-gray-800 flex justify-center sm:justify-start items-center">
                                {user.full_name}
                                {user.verified && (
                                    <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 ml-1" />
                                )}
                            </h2>
                            <p className="text-gray-600 text-sm">@{user.username}</p>
                        </div>
                        {/* Edit Button */}
                        {!profileId && (
                            <div className="flex sm:justify-end justify-center mt-2 md:mt-0">
                                <button
                                    onClick={onEdit}
                                    className="bg-white border border-gray-300 text-gray-700 rounded-xl py-2 md:py-0 px-3 sm:px-4 text-sm font-medium hover:bg-gray-100 transition duration-200 flex items-center"
                                >
                                    <Edit className="h-4 w-4 mr-2" />
                                    Edit
                                </button>
                            </div>
                        )}
                    </div>




                    <p className="text-gray-600 text-sm my-2">{user.bio}</p>

                    {/* Location & Joined Date */}
                    <div className="flex flex-wrap justify-center sm:justify-start items-center text-gray-500 text-sm mt-2 gap-3">
                        {user.location && (
                            <div className="flex items-center">
                                <MapPin className="h-4 w-4 mr-1" />
                                <span>{user.location}</span>
                            </div>
                        )}
                        <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>Joined {moment(user.createAt).fromNow()}</span>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="flex justify-center sm:justify-start gap-6 border-t pt-3 mt-4 border-slate-300">
                        <div>
                            <span className="text-lg font-semibold">{posts.length}</span>
                            <span className="text-sm text-gray-500 ml-1">Posts</span>
                        </div>
                        <div>
                            <span className="text-lg font-semibold">{user.followers?.length || 0}</span>
                            <span className="text-sm text-gray-500 ml-1">Followers</span>
                        </div>
                        <div>
                            <span className="text-lg font-semibold">{user.following?.length || 0}</span>
                            <span className="text-sm text-gray-500 ml-1">Following</span>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    );
};

export default UserProfileInfo;
