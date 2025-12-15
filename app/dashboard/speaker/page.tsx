'use client';

import { useEffect, useState } from 'react';
import api from '../../lib/api';

export default function SpeakerDashboard() {
    const [topics, setTopics] = useState<any[]>([]);
    const [newTopic, setNewTopic] = useState({ title: '', description: '', domain: '' });

    useEffect(() => {
        fetchTopics();
    }, []);

    const fetchTopics = async () => {
        try {
            const res = await api.get('/events/my-topics');
            setTopics(res.data);
        } catch (error) {
            console.error('Failed to fetch topics');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/events/topics', newTopic);
            setNewTopic({ title: '', description: '', domain: '' });
            fetchTopics();
        } catch (error) {
            alert('Failed to submit topic');
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8">Speaker Dashboard</h1>

            <div className="mb-12 bg-white p-6 rounded shadow">
                <h2 className="text-xl font-semibold mb-4">Submit New Topic</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium">Title</label>
                        <input
                            value={newTopic.title}
                            onChange={(e) => setNewTopic({ ...newTopic, title: e.target.value })}
                            className="w-full px-3 py-2 border rounded"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Description</label>
                        <textarea
                            value={newTopic.description}
                            onChange={(e) => setNewTopic({ ...newTopic, description: e.target.value })}
                            className="w-full px-3 py-2 border rounded"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Domain</label>
                        <input
                            value={newTopic.domain}
                            onChange={(e) => setNewTopic({ ...newTopic, domain: e.target.value })}
                            className="w-full px-3 py-2 border rounded"
                            required
                        />
                    </div>
                    <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                        Submit Topic
                    </button>
                </form>
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-4">My Topics</h2>
                <div className="grid gap-4">
                    {topics.map((topic) => (
                        <div key={topic._id} className="bg-white p-4 rounded shadow border">
                            <h3 className="font-bold text-lg">{topic.title}</h3>
                            <p className="text-gray-600">{topic.description}</p>
                            <div className="mt-2 text-sm">
                                <span className={`px-2 py-1 rounded ${topic.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {topic.status.toUpperCase()}
                                </span>
                                {topic.allocatedTime && (
                                    <span className="ml-4 text-gray-500">
                                        Scheduled: {new Date(topic.allocatedTime).toLocaleString()} at {topic.allocatedHall}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
