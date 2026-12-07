import React from 'react';
import { Scale, FileText, CheckCircle } from 'lucide-react';

const TermsOfServicePage = () => {
    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Header */}
            <div className="bg-dark py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
                        Terms of <span className="text-accent">Service</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
                        Clear and transparent terms for a better shopping experience.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-4xl -mt-12 relative z-20">
                <div className="bg-white rounded-[40px] shadow-2xl p-8 md:p-16 border border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-3xl">
                            <Scale className="w-12 h-12 text-accent mb-4" />
                            <h3 className="font-bold text-dark">Fair Usage</h3>
                            <p className="text-sm text-gray-500 mt-2">Transparent guidelines for all marketplace users.</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-3xl">
                            <FileText className="w-12 h-12 text-primary mb-4" />
                            <h3 className="font-bold text-dark">Legal Bound</h3>
                            <p className="text-sm text-gray-500 mt-2">Understanding the agreement between us.</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-3xl">
                            <CheckCircle className="w-12 h-12 text-secondary mb-4" />
                            <h3 className="font-bold text-dark">Buyer Protection</h3>
                            <p className="text-sm text-gray-500 mt-2">Ensuring a safe environment for every purchase.</p>
                        </div>
                    </div>

                    <div className="prose prose-lg prose-accent max-w-none text-gray-600">
                        <h2 className="text-2xl font-bold text-dark mb-6">1. Acceptance of Terms</h2>
                        <p className="mb-6">
                            By accessing or using Jasee.buy, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                        </p>

                        <h2 className="text-2xl font-bold text-dark mb-6">2. Use License</h2>
                        <p className="mb-6">
                            Permission is granted to temporarily download one copy of the materials on Jasee.buy's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
                        </p>

                        <h2 className="text-2xl font-bold text-dark mb-6">3. Disclaimer</h2>
                        <p className="mb-6">
                            The materials on Jasee.buy's website are provided on an 'as is' basis. Jasee.buy makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                        </p>

                        <h2 className="text-2xl font-bold text-dark mb-6">4. Limitations</h2>
                        <p className="mb-6">
                            In no event shall Jasee.buy or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Jasee.buy's website.
                        </p>

                        <h2 className="text-2xl font-bold text-dark mb-6">5. Revisions and Errata</h2>
                        <p className="mb-6">
                            The materials appearing on Jasee.buy's website could include technical, typographical, or photographic errors. Jasee.buy does not warrant that any of the materials on its website are accurate, complete or current. Jasee.buy may make changes to the materials contained on its website at any time without notice.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsOfServicePage;
