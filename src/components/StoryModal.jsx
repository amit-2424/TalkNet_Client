import React, { useState } from 'react';
import { ImagePlus, Smile, Video, X, ArrowLeft, Plus, TextIcon, Upload } from 'lucide-react';
import { useUser } from "@clerk/clerk-react";
import toast from 'react-hot-toast';

const StoryModal = ({ setShowModal }) => {
    const bgColors = ["#4f46e5", "#333333", "#2196f3", "#4caf50", "#f44336", "#9c27b0", "#ff9800", "#66a6ff", "#db2777"]
    const { user } = useUser();
    const [mode, setMode] = useState("text")
    const [bgColor, setBgColor] = useState(bgColors[0])
    const [text, setText] = useState("")
    const [media, setMedia] = useState(null)
    const [previewUrl, setPreviewUrl] = useState(null)


    const handleMediaUpload = (e) => {
        const file = e.target.files?.[0]
        if (file) {
            setMedia(file)
            setPreviewUrl(URL.createObjectURL(file))
        }
    }

    const handlePostSubmit = () => {
        
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50">
            <div className="bg-gray-800 rounded-lg shadow-xl p-6 w-11/12 md:w-2/3 lg:w-1/2">
                {/* Modal Header */}
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-700">
                    <h2 className="text-white text-lg font-semibold">Create Post</h2>
                    <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white">
                        <X size={24} />
                    </button>
                </div>
                {/* User Info (Placeholder) */}
                <div className="flex items-center mb-4">
                    <div className='w-10 rounded-full mr-2'>
                        <img src={user.imageUrl} alt="not found" className='rounded-full' />
                    </div>
                    <div>
                        <p className="text-white font-medium">{user.fullName}</p>
                        <p className="text-gray-400 text-sm">Public</p>
                    </div>
                </div>
                {/* Text Area */}
                <div className="w-full h-40 p-3 mb-4 rounded-md text-white focus:outline-none placeholder-gray-400 resize-none" style={mode === "text" ? { backgroundColor: bgColor } : {}} >
                    {
                        mode === "text" && (
                            <textarea
                                className='bg-transparent text-white w-full h-full p-6 text-lg resize-none focus:outline-none'
                                placeholder={`What's on your mind,  ${user.firstName}`}
                                onChange={(e) => setText(e.target.value)}
                                value={text}
                            />
                        )
                    }
                    {
                        mode === 'media' && previewUrl && (
                            media?.type.startsWith('image') ? (
                                <img src={previewUrl} alt='' className='object-contain max-h-full m-auto' />
                            ) : (
                                <video src={previewUrl} className='object-contain max-h-full' />
                            )
                        )
                    }
                </div>
                <div className={`flex mt-4 gap-2 mb-3 justify-center ${mode === "text" ? "block" : "hidden"}`} >
                    {
                        bgColors.map((color) => (
                            <button key={color} className='w-5 h-5 rounded-full ring-2 cursor-pointer' style={{ backgroundColor: color }} onClick={() => setBgColor(color)} />
                        ))
                    }
                </div>
                {/* Action Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                    <label htmlFor='media-upload' className={`flex items-center justify-center cursor-pointer py-2 px-3 rounded-md text-white  hover:bg-gray-600 focus:outline-none ${mode === "media" ? "bg-white text-black" : "bg-gray-700"}`}>
                        <input id="media-upload" onChange={(e) => { handleMediaUpload(e); setMode("media") }} type="file" accept='image/*, video/*' className='hidden' />
                        <Upload className="text-green-400 mr-2" size={20} />
                        Photo/Video
                    </label>
                    <button onClick={() => { setMode("text"); setMedia(null); setPreviewUrl(null) }} className={`flex items-center justify-center py-2 px-3 rounded-md text-white hover:bg-gray-600 focus:outline-none ${mode === "text" ? "bg-white text-black" : "bg-gray-700"}`}>
                        <TextIcon className="text-red-400 mr-2" size={20} />
                        Text
                    </button>
                    <button className="flex items-center justify-center py-2 px-3 rounded-md text-white bg-gray-700 hover:bg-gray-600 focus:outline-none">
                        <Smile className="text-yellow-400 mr-2" size={20} />
                        Feeling/Activity
                    </button>
                    <button className="flex items-center justify-center py-2 px-3 rounded-md text-white bg-gray-700 hover:bg-gray-600 focus:outline-none">
                        <Video className="text-purple-400 mr-2" size={20} />
                        Live Video
                    </button>
                </div>
                {/* Post Button */}
                <button
                    onClick={() =>
                        toast.promise(handlePostSubmit(), {
                            loading: 'Saving....',
                            success: <p>Story Added</p>,
                            error: e => <p>{e.message}</p>
                        })
                    }
                    className="w-full py-2 rounded-md text-white font-semibold bg-indigo-600 hover:bg-indigo-700 focus:outline-none disabled:bg-gray-500 disabled:cursor-not-allowed"
                    disabled={!text && !media}
                >
                    Post
                </button>
            </div>
        </div>
    );
};

export default StoryModal;