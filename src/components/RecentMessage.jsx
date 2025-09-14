import { useEffect, useState } from "react";
import { dummyRecentMessagesData } from "../assets/assets";
import { Link } from "react-router-dom";
import moment from "moment";

const RecentMessage = () => {
    const [message, setMessage] = useState([])
    const sendRecentMessage = async () => {
        setMessage(dummyRecentMessagesData)
    }
    useEffect(() => {
        sendRecentMessage()
    }, [])

    return (
        <div className="bg-white max-w-xs mt-4 p-4 min-h-20 rounded-md shadow text-xs text-slate-800">
            <h3 className="font-semibold text-slate-800 mb-4">Recent Message</h3>
            <div className="flex flex-col max-h-56 overflow-y-scroll no-scrollbar">
                {
                    message.map((mess, index) => (
                        <Link to={`/messages/${mess.from_user_id._id}`} key={index} className="flex items-start gap-2 py-2 hover:bg-slate-100" >
                            <img src={mess.from_user_id.profile_picture} alt="" className="w-8 h-8 rounded-full" ></img>
                            <div className="w-full">
                                <div className="flex justify-between">
                                    <p>{mess.from_user_id.full_name}</p>
                                    <p>{moment(mess.createdAt).fromNow()}</p>
                                </div>
                                <div className="flex justify-between">
                                    <p className="text-gray-500">{mess.text ? mess.text : "Media"}</p>
                                    {!mess.seen && <p className="bg-indigo-500 text-white w-4 h-4 flex items-center justify-center rounded-full text-[10px]">1</p>}
                                </div>
                            </div>
                        </Link>
                    ))
                }
            </div>
        </div>
    );
};

export default RecentMessage;