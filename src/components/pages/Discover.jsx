import React, { useState } from 'react';
import { Search } from 'lucide-react';
import UserCard from '../UserCard';
import { dummyConnectionsData } from '../../assets/assets';
import Loading from '../Loading';


const Discover = () => {
    const [input, setInput] = useState();
    const [users, setUsers] = useState(dummyConnectionsData)
    const [loading, setLoading] = useState(false)
    const handleSearch = async (e) =>{
        if(e.key === "Enter"){
            setUsers([])
            setLoading(true)
            setTimeout(()=>{
                setUsers(dummyConnectionsData)
                setLoading(false)
            },1000)
        }
    }
    return (
        <div className="min-h-screen bg-gray-50 p-8 md:p-12 font-sans">
            <header className="mb-10">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover People</h1>
                <p className="text-gray-600">Connect with amazing people and grow your network</p>
            </header>

            <div className="mb-10 relative rounded-md shadow py-3 px-4">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                    onChange={(e)=>setInput(e.target.value)}
                    value={input}
                    onKeyUp={handleSearch}
                    type="text"
                    placeholder="Search people by name, username, bio, or location..."
                    className="w-full pl-8  pr-6 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-0 focus:ring-purple-500 transition-shadow text-gray-700"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {users.map((user, index) => (
                    <UserCard key={index} user={user} />
                ))}
            </div>

            {
                loading && (<Loading height="60vh" />)
            }
        </div>
    );
};

export default Discover;