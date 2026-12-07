import React from 'react';
import { ShieldCheck, Lock, EyeOff } from 'lucide-react';

const PrivacyPolicyPage = () => {
    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Header */}
            <div className="bg-dark py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
                        Privacy <span className="text-secondary">Policy</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
                        Your data security is our top priority. Learn how we protect your information.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-4xl -mt-12 relative z-20">
                <div className="bg-white rounded-[40px] shadow-2xl p-8 md:p-16 border border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-3xl">
                            <Lock className="w-12 h-12 text-secondary mb-4" />
                            <h3 className="font-bold text-dark">Encryption</h3>
                            <p className="text-sm text-gray-500 mt-2">End-to-end encryption for all your personal data.</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-3xl">
                            <EyeOff className="w-12 h-12 text-primary mb-4" />
                            <h3 className="font-bold text-dark">No selling</h3>
                            <p className="text-sm text-gray-500 mt-2">We never sell your data to third-party advertisers.</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-3xl">
                            <ShieldCheck className="w-12 h-12 text-accent mb-4" />
                            <h3 className="font-bold text-dark">GDPR Ready</h3>
                            <p className="text-sm text-gray-500 mt-2">Fully compliant with global data protection standards.</p>
                        </div>
                    </div>

                    <div className="prose prose-lg prose-secondary max-w-none text-gray-600">
                        <p className="mb-8 font-medium">Last Updated: February 2024</p>

                        <h2 className="text-2xl font-bold text-dark mb-6">1. Information We Collect</h2>
                        <p className="mb-6">
                            We collect personal information that you provide to us when you register on the Website, express an interest in obtaining information about us or our products and services, when you participate in activities on the Website or otherwise when you contact us.
                        </p>

                        <h2 className="text-2xl font-bold text-dark mb-6">2. How We Use Your Information</h2>
                        <p className="mb-6">
                            We use personal information collected via our Website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
                        </p>

                        <h2 className="text-2xl font-bold text-dark mb-6">3. Information Security</h2>
                        <p className="mb-6">
                            We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.
                        </p>

                        <h2 className="text-2xl font-bold text-dark mb-6">4. Your Privacy Rights</h2>
                        <p className="mb-6">
                            In some regions (like the EEA and UK), you have certain rights under applicable data protection laws. These may include the right to request access and obtain a copy of your personal information, to request rectification or erasure; to restrict the processing of your personal information; and if applicable, to data portability.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
