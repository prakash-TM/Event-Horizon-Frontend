'use client';

import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function OrganizerDashboard() {
    const [topics, setTopics] = useState<any[]>([]);
    const [filterDomain, setFilterDomain] = useState('');
    const [allocating, setAllocating] = useState<string | null>(null);
    const [allocationData, setAllocationData] = useState({ time: '', hall: '' });

    useEffect(() => {
        fetchTopics();
    }, []);

    const fetchTopics = async () => {
        try {
            const res = await api.get('/events/filter', { params: { domain: filterDomain } });
            setTopics(res.data);
        } catch (error) {
            console.error('Failed to fetch topics');
        }
    };

    const handleFilter = (e: React.FormEvent) => {
        e.preventDefault();
        fetchTopics();
    };

    const handleAllocate = async (topicId: string) => {
        try {
            await api.post('/events/allocate', {
                topicId,
                time: new Date(allocationData.time),
                hall: allocationData.hall,
            });
            setAllocating(null);
            fetchTopics();
            alert('Topic allocated and speaker notified!');
        } catch (error) {
            alert('Failed to allocate topic');
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8">Organizer Dashboard</h1>

            <div className="mb-8 bg-white p-6 rounded shadow">
                <form onSubmit={handleFilter} className="flex gap-4">
                    <input
                        placeholder="Filter by Domain"
                        value={filterDomain}
                        onChange={(e) => setFilterDomain(e.target.value)}
                        className="flex-1 px-3 py-2 border rounded"
                    />
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                        Filter
                    </button>
                </form>
            </div>

            <div className="grid gap-4">
                {topics.map((topic) => (
                    <div key={topic._id} className="bg-white p-4 rounded shadow border flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-lg">{topic.title}</h3>
                            <p className="text-sm text-gray-500">{topic.domain}</p>
                            <p className="text-gray-700 mt-1">{topic.description}</p>
                            <p className="text-sm text-gray-500 mt-1">Speaker: {topic.speaker?.name} ({topic.speaker?.email})</p>
                            <div className="mt-2">
                                <span className={`px-2 py-1 rounded text-sm ${topic.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {topic.status.toUpperCase()}
                                </span>
                                {topic.allocatedTime && (
                                    <span className="ml-4 text-sm text-gray-500">
                                        {new Date(topic.allocatedTime).toLocaleString()} @ {topic.allocatedHall}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            {allocating === topic._id ? (
                                <div className="bg-gray-50 p-4 rounded border">
                                    <input
                                        type="datetime-local"
                                        className="block w-full mb-2 px-2 py-1 border rounded"
                                        onChange={(e) => setAllocationData({ ...allocationData, time: e.target.value })}
                                    />
                                    <input
                                        placeholder="Hall Name"
                                        className="block w-full mb-2 px-2 py-1 border rounded"
                                        onChange={(e) => setAllocationData({ ...allocationData, hall: e.target.value })}
                                    />
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleAllocate(topic._id)}
                                            className="px-3 py-1 bg-green-600 text-white rounded text-sm"
                                        >
                                            Confirm
                                        </button>
                                        <button
                                            onClick={() => setAllocating(null)}
                                            className="px-3 py-1 bg-gray-400 text-white rounded text-sm"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setAllocating(topic._id)}
                                    className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                                >
                                    Allocate Time/Hall
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
