import React from 'react';
import { UserCog, Trophy, Target } from 'lucide-react';

const AdminAgents = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Agents & Staff</h1>
                    <p className="text-gray-500">Manage workforce and performance.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-lik-green text-white rounded-lg hover:bg-lik-green-dark transition-colors shadow-lg">
                    <UserCog size={18} />
                    Add Agent
                </button>
            </div>

            <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy size={32} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Agents Module</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                    Track agent performance, assign customers, and manage commission structures here. Leaderboards and detailed metrics will be visualized.
                </p>
            </div>
        </div>
    );
};

export default AdminAgents;
