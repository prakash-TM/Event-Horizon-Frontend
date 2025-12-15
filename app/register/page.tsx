'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../lib/api';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'attendee',
        interests: '',
        experience: '',
        currentDomain: '',
        knowledgeLevel: '',
    });
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const data = {
                ...formData,
                interests: formData.interests.split(',').map((i) => i.trim()),
            };
            await api.post('/auth/register', data);
            router.push('/login');
        } catch (error) {
            alert('Registration failed');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 py-12">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow-md">
                <h2 className="text-2xl font-bold text-center">Register</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input name="name" onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input name="email" type="email" onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input name="password" type="password" onChange={handleChange} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Role</label>
                        <select name="role" onChange={handleChange} className="w-full px-3 py-2 border rounded">
                            <option value="attendee">Attendee</option>
                            <option value="speaker">Speaker</option>
                            <option value="organizer">Organizer</option>
                        </select>
                    </div>

                    {formData.role !== 'organizer' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Interests (comma separated)</label>
                                <input name="interests" onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Experience</label>
                                <input name="experience" onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Current Domain</label>
                                <input name="currentDomain" onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Knowledge Level</label>
                                <input name="knowledgeLevel" onChange={handleChange} className="w-full px-3 py-2 border rounded" />
                            </div>
                        </>
                    )}

                    <button type="submit" className="w-full px-4 py-2 font-bold text-white bg-indigo-600 rounded hover:bg-indigo-700">
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
}
