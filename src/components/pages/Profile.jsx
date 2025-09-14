import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { dummyPostsData, dummyUserData } from "../../assets/assets";
import Loading from "../Loading";
import UserProfileInfo from "../UserProfileInfo";

// ✅ Import the icons here
import { CheckCircle, Heart, MessageSquare, Share2 } from "lucide-react";
import PostCard from "../PostCard";
import moment from "moment";
import ProfileModal from "../ProfileModal";

const Profile = () => {
    const { profileId } = useParams();
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [activeTab, setActiveTab] = useState("posts");
    const [showEdit, setShowEdit] = useState(false)

    const fetchUser = async () => {
        setUser(dummyUserData);
        setPosts(dummyPostsData);
    };

    useEffect(() => {
        fetchUser();
    }, [profileId]);

    return user ? (
        <div className="h-full overflow-y-scroll scroll-smooth no-scrollbar min-h-screen font-sans max-w-3xl m-auto p-2">
            {/* Cover Photo */}
            <div className="relative bg-gradient-to-b from-purple-200 to-pink-100 overflow-hidden h-64 mt-3 rounded-t-xl">
                {user.cover_photo && (
                    <img
                        src={user.cover_photo}
                        alt="Profile Background"
                        className="absolute inset-0 w-full h-full object-cover blur-sm"
                    />
                )}
                <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>
            </div>

            {/* User Profile Info (child component) */}
            <UserProfileInfo
                posts={posts}
                profileId={profileId}
                user={user}
                onEdit={() => setShowEdit(true)}
            />

            {/* Tabs */}
            <div className="bg-white w-full md:w-2/3 m-auto rounded-lg shadow-md my-6">
                <div className="flex justify-center text-sm font-medium text-gray-600">
                    {["posts", "media", "likes"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`py-2 px-12 my-1 rounded-lg transition ${activeTab === tab
                                ? "bg-blue-600 text-white border-purple-600"
                                : "hover:bg-gray-100"
                                }`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Posts */}
            {
                activeTab === "posts" && (
                    <div className=" flex flex-col items-center gap-6">
                        {posts.map((post) => <PostCard key={post._id} post={post} />)}
                    </div>
                )
            }

            {/* Media */}
            {
                activeTab === "media" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {posts
                            .filter((post) => post.image_urls?.length > 0)
                            .map((post) =>
                                post.image_urls.map((image, index) => (
                                    <Link
                                        target="_blank"
                                        to={image}
                                        key={`${post._id}-${index}`}
                                        className="relative group"
                                    >
                                        <img
                                            src={image}
                                            alt={`media-${index}`}
                                            className="w-full aspect-video object-cover rounded-lg shadow"
                                        />
                                        <p className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                                            Posted {moment(post.createdAt).fromNow()}
                                        </p>
                                    </Link>
                                ))
                            )}
                    </div>
                )
            }

            {/* Edit Profile Modal */}
            {showEdit && <ProfileModal setShowEdit={setShowEdit} />}

        </div>
    ) : (
        <Loading />
    );
};

export default Profile;
