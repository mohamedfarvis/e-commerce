import React from 'react';
import { ShieldCheck, RefreshCw, Truck } from 'lucide-react';

const ReturnPolicyPage = () => {
    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Header */}
            <div className="bg-dark py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
                        Return <span className="text-primary">Policy</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
                        Hassle-free returns and exchanges. We prioritize your satisfaction.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-4xl -mt-12 relative z-20">
                <div className="bg-white rounded-[40px] shadow-2xl p-8 md:p-16 border border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-3xl">
                            <RefreshCw className="w-12 h-12 text-primary mb-4" />
                            <h3 className="font-bold text-dark">30 Days Return</h3>
                            <p className="text-sm text-gray-500 mt-2">Change your mind? No problem. Return within 30 days.</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-3xl">
                            <ShieldCheck className="w-12 h-12 text-secondary mb-4" />
                            <h3 className="font-bold text-dark">Easy Refunds</h3>
                            <p className="text-sm text-gray-500 mt-2">Swift refund process once the product is received.</p>
                        </div>
                        <div className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-3xl">
                            <Truck className="w-12 h-12 text-accent mb-4" />
                            <h3 className="font-bold text-dark">Free Collection</h3>
                            <p className="text-sm text-gray-500 mt-2">We arrange the pickup from your doorstep.</p>
                        </div>
                    </div>

                    <div className="prose prose-lg prose-primary max-w-none text-gray-600">
                        <h2 className="text-2xl font-bold text-dark mb-6">1. Eligibility for Returns</h2>
                        <p className="mb-6">
                            To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. You’ll also need the receipt or proof of purchase.
                        </p>

                        <h2 className="text-2xl font-bold text-dark mb-6">2. Return Process</h2>
                        <p className="mb-6">
                            To start a return, you can contact us at <span className="text-primary font-bold">returns@jasee.buy</span>. If your return is accepted, we’ll send you a return shipping label, as well as instructions on how and where to send your package. Items sent back to us without first requesting a return will not be accepted.
                        </p>

                        <h2 className="text-2xl font-bold text-dark mb-6">3. Damages and Issues</h2>
                        <p className="mb-6">
                            Please inspect your order upon reception and contact us immediately if the item is defective, damaged or if you receive the wrong item, so that we can evaluate the issue and make it right.
                        </p>

                        <h2 className="text-2xl font-bold text-dark mb-6">4. Refunds</h2>
                        <p className="mb-6">
                            We will notify you once we’ve received and inspected your return, and let you know if the refund was approved or not. If approved, you’ll be automatically refunded on your original payment method within 10 business days. Please remember it can take some time for your bank or credit card company to process and post the refund too.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReturnPolicyPage;
