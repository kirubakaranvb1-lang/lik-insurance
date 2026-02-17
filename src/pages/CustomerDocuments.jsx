import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
    FileText, Upload, Download, Eye, Trash2, Shield,
    CheckCircle, Clock, AlertTriangle, ArrowLeft
} from 'lucide-react';

const CustomerDocuments = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isUploading, setIsUploading] = useState(false);

    // Mock initial documents
    const [documents, setDocuments] = useState([
        { id: 1, name: 'Policy Bond - LIK-5181', type: 'PDF', size: '2.4 MB', date: '15 Oct 2024', status: 'verified', category: 'Policy' },
        { id: 2, name: 'PAN Card Copy', type: 'JPG', size: '1.1 MB', date: '14 Oct 2024', status: 'verified', category: 'Identity' },
        { id: 3, name: 'Address Proof (Aadhar)', type: 'PDF', size: '3.5 MB', date: '14 Oct 2024', status: 'pending', category: 'Address' }
    ]);

    const handleUpload = () => {
        // Simulate upload
        setIsUploading(true);
        setTimeout(() => {
            const newDoc = {
                id: Date.now(),
                name: 'New Document (Scanned).pdf',
                type: 'PDF',
                size: '1.8 MB',
                date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
                status: 'pending',
                category: 'Uncategorized'
            };
            setDocuments([newDoc, ...documents]);
            setIsUploading(false);
        }, 2000);
    };

    const deleteDoc = (id) => {
        if (window.confirm('Are you sure you want to delete this document?')) {
            setDocuments(documents.filter(doc => doc.id !== id));
        }
    };

    if (!user) return null;

    const getStatusBadge = (status) => {
        switch (status) {
            case 'verified':
                return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200"><CheckCircle size={12} /> Verified</span>;
            case 'pending':
                return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700 border border-yellow-200"><Clock size={12} /> Processing</span>;
            default:
                return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700 border border-red-200"><AlertTriangle size={12} /> Rejected</span>;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 font-sans">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate('/customer-settings')}
                            className="p-2 hover:bg-white rounded-full transition-colors text-gray-500 hover:text-lik-green"
                        >
                            <ArrowLeft size={24} />
                        </button>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Document Vault</h1>
                            <p className="text-gray-500">Securely store and manage your insurance documents</p>
                        </div>
                    </div>

                    <button
                        onClick={handleUpload}
                        disabled={isUploading}
                        className="bg-lik-green text-white px-6 py-3 rounded-xl font-bold hover:bg-lik-green-dark transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isUploading ? (
                            <>Uploading...</>
                        ) : (
                            <><Upload size={20} /> Upload New Document</>
                        )}
                    </button>
                </div>

                {/* Storage Info Banner */}
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8 flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                        <Shield size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-blue-900">Secure Verification System</h3>
                        <p className="text-sm text-blue-800 mt-1">
                            All uploaded documents are verified by our team within 24-48 hours. Your documents are encrypted and stored securely.
                        </p>
                    </div>
                </div>

                {/* Documents Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {documents.map((doc) => (
                        <div key={doc.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow group relative overflow-hidden">
                            {/* Document Type Icon */}
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-gray-50 rounded-lg group-hover:bg-green-50 transition-colors">
                                    <FileText size={24} className="text-gray-400 group-hover:text-lik-green" />
                                </div>
                                {getStatusBadge(doc.status)}
                            </div>

                            {/* Info */}
                            <h3 className="font-bold text-gray-900 mb-1 truncate">{doc.name}</h3>
                            <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                                <span className="uppercase font-bold tracking-wider bg-gray-100 px-2 py-0.5 rounded">{doc.category}</span>
                                <span>•</span>
                                <span>{doc.date}</span>
                                <span>•</span>
                                <span>{doc.size}</span>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                <div className="flex gap-2">
                                    <button className="text-gray-400 hover:text-lik-green p-1.5 rounded-full hover:bg-green-50 transition-colors" title="View">
                                        <Eye size={18} />
                                    </button>
                                    <button className="text-gray-400 hover:text-blue-600 p-1.5 rounded-full hover:bg-blue-50 transition-colors" title="Download">
                                        <Download size={18} />
                                    </button>
                                </div>
                                {doc.status !== 'verified' && (
                                    <button
                                        onClick={() => deleteDoc(doc.id)}
                                        className="text-gray-400 hover:text-red-500 p-1.5 rounded-full hover:bg-red-50 transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* Add Card (Mobile only maybe?) */}
                </div>

                {documents.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                        <p className="text-gray-500">No documents uploaded yet.</p>
                    </div>
                )}

            </div>
        </div>
    );
};

export default CustomerDocuments;
