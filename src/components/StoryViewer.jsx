import { BadgeCheck, X } from "lucide-react";
import { useEffect, useState } from "react";

const StoryViewer = ({ viewStory, setViewStory }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Prevent background scroll
        document.body.style.overflow = viewStory ? "hidden" : "auto";

        let timer, progressInterval;
        if (viewStory && viewStory.media_type !== "video") {
            setProgress(0);
            const duration = 10000;
            const setTime = 100;
            let elapsed = 0;

            progressInterval = setInterval(() => {
                elapsed += setTime;
                setProgress((elapsed / duration) * 100);
            }, setTime);

            timer = setTimeout(() => {
                setViewStory(null);
            }, duration);
        }

        return () => {
            document.body.style.overflow = "auto"; // restore scroll
            clearTimeout(timer);
            clearInterval(progressInterval);
        };
    }, [viewStory, setViewStory]);

    const handleClose = () => {
        setViewStory(null);
    };

    if (!viewStory) return null;

    const renderContent = () => {
        switch (viewStory.media_type) {
            case "image":
                return (
                    <img
                        src={viewStory.media_url}
                        alt=""
                        className="max-h-[90vh] max-w-full object-contain"
                    />
                );
            case "video":
                return (
                    <video
                        onEnded={() => setViewStory(null)}
                        src={viewStory.media_url}
                        className="max-h-[90vh] max-w-full object-contain"
                        controls
                        autoPlay
                    />
                );
            case "text":
                return (
                    <div className="w-full h-full flex items-center justify-center p-6 text-white text-xl sm:text-2xl text-center">
                        {viewStory.content}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
            style={{
                backgroundColor:
                    viewStory.media_type === "text"
                        ? viewStory.background_color
                        : "#000000",
            }}
        >
            {/* Progress bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gray-700">
                <div
                    className="h-full bg-white transition-all duration-100 linear"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* user info */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center space-x-3 p-2 px-4 sm:p-3 sm:px-6 rounded bg-black/50 backdrop-blur-md">
                <img
                    src={viewStory.user?.profile_picture}
                    alt=""
                    className="size-7 sm:size-8 rounded-full object-cover border border-white"
                />
                <div className="text-white font-medium flex items-center gap-1.5">
                    <span>{viewStory.user?.full_name}</span>
                    <BadgeCheck size={16} className="sm:size-5" />
                </div>
            </div>

            {/* close button */}
            <button
                onClick={handleClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white"
            >
                <X className="w-7 h-7 sm:w-8 sm:h-8 hover:scale-110 transition cursor-pointer" />
            </button>

            {/* content */}
            <div className="max-w-full max-h-full flex items-center justify-center overflow-hidden">
                {renderContent()}
            </div>
        </div>
    );
};

export default StoryViewer;
