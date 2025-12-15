'use client';

import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function AttendeeDashboard() {
    const [topics, setTopics] = useState<any[]>([]);
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const [loadingRecs, setLoadingRecs] = useState(false);

    useEffect(() => {
        fetchTopics();
    }, []);

    const fetchTopics = async () => {
        try {
            const res = await api.get('/events/topics');
            setTopics(res.data);
        } catch (error) {
            console.error('Failed to fetch topics');
        }
    };

    const getRecommendations = async () => {
        setLoadingRecs(true);
        try {
            const res = await api.get('/ai/recommendations');
            setRecommendations(res.data);
        } catch (error) {
            alert('Failed to get recommendations');
        } finally {
            setLoadingRecs(false);
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8">Attendee Dashboard</h1>

            <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Recommended for You (AI)</h2>
                    <button
                        onClick={getRecommendations}
                        disabled={loadingRecs}
                        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:bg-indigo-300"
                    >
                        {loadingRecs ? 'Analyzing...' : 'Get Recommendations'}
                    </button>
                </div>

                {recommendations.length > 0 ? (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {recommendations.map((topic) => (
                            <div key={topic._id} className="bg-indigo-50 p-4 rounded shadow border border-indigo-100">
                                <h3 className="font-bold text-lg text-indigo-900">{topic.title}</h3>
                                <p className="text-sm text-indigo-700 mb-2">{topic.domain}</p>
                                <p className="text-gray-700">{topic.description}</p>
                                <div className="mt-2 text-sm text-gray-500">
                                    Speaker: {topic.speaker?.name}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500 italic">Click the button to get personalized recommendations based on your profile.</p>
                )}
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-4">All Topics</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {topics.map((topic) => (
                        <div key={topic._id} className="bg-white p-4 rounded shadow border">
                            <h3 className="font-bold text-lg">{topic.title}</h3>
                            <p className="text-sm text-gray-500 mb-2">{topic.domain}</p>
                            <p className="text-gray-700">{topic.description}</p>
                            <div className="mt-2 text-sm">
                                <span className={`px-2 py-1 rounded ${topic.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                    }`}>
                                    {topic.status.toUpperCase()}
                                </span>
                                {topic.allocatedTime && (
                                    <div className="mt-1 text-gray-500">
                                        {new Date(topic.allocatedTime).toLocaleString()} @ {topic.allocatedHall}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
