import { useEffect, useState } from "react";
import { dummyStoriesData } from "../assets/assets";
import { Plus } from "lucide-react";
import moment from "moment";
import StoryModal from "./StoryModal";
import StoryViewer from "./StoryViewer";

const StoriesBar = () => {
    const [stories, setStories] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [viewStory, setViewStory] = useState(null)
    const fetchStories = async () => {
        setStories(dummyStoriesData)
    }
    useEffect(() => { fetchStories() }, [])
    return (
        <div className="w-screen sm:w-[calc(100vw-240px)] lg:max-w-2xl no-scrollbar overflow-x-auto px-4 scroll-smooth snap-x snap-mandatory">
            <div className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar px-4">
                {/* Create Story Card */}
                <div onClick={()=>setShowModal(true)} className="group rounded-xl shadow-md min-w-32 max-w-32 aspect-[3/4] cursor-pointer border-2 border-dashed border-indigo-300 bg-gradient-to-b from-indigo-50 to-white hover:from-indigo-100 hover:to-indigo-50 transition-all duration-300">
                    <div className="h-full flex flex-col items-center justify-center p-4">
                        <div className="size-12 bg-indigo-500 rounded-full flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <Plus className="w-6 h-6 text-white" />
                        </div>
                        <p className="text-sm font-semibold text-slate-700 text-center group-hover:text-indigo-600 transition-colors duration-300">
                            Create Story
                        </p>
                    </div>
                </div>

                {/* Story Cards */}
                {stories.map((story, index) => (
                    <div
                        onClick={()=> setViewStory(story)}
                        key={index}
                        className="relative rounded-xl shadow-lg min-w-28 max-w-28 aspect-[3/4] cursor-pointer overflow-hidden bg-gradient-to-b from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 active:scale-95 transition-all duration-300"
                    >
                        {/* Profile picture */}
                        <img
                            src={story.user.profile_picture}
                            alt=""
                            className="absolute size-10 top-3 left-3 z-10 rounded-full ring-2 ring-white shadow-md"
                        />

                        {/* Content overlay */}
                        <p className="absolute top-20 text-white/60 text-sm truncate max-w-24">{story.content}</p> <p className="text-white absolute bottom-2 right-2 z-10 text-xs">{moment(story.createdAt).fromNow()}</p>
                        {
                            story.media_type !== "text" && (
                                <div className="absolute inset-0 z-1 rounded-lg bg-black overflow-hidden" >
                                    {
                                        story.media_type === "image" ? <img src={story.media_url} alt="" className="h-full w-full object-cover hover:scale-110 transition duration-500 opacity-70 hover:opacity-80" />
                                            :
                                            <video src={story.media_url} className="h-full w-full object-cover hover:scale-110 transition duration-500 opacity-70 hover:opacity-80" />
                                    }
                                </div>
                            )
                        }

                    </div>
                ))}
            </div>
            {/* add story modal */}
            {showModal && <StoryModal setShowModal={setShowModal} />}
            {/* View Story modal */}
            {viewStory && <StoryViewer viewStory={viewStory} setViewStory={setViewStory} />}
        </div>
    );
};

export default StoriesBar;