import HubLayout from '@/Layouts/HubLayout';
import { Head } from '@inertiajs/react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Scan() {
    const [scanResult, setScanResult] = useState<string | null>(null);
    const [scanStatus, setScanStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        // Initialize Scanner on mount
        const scanner = new Html5QrcodeScanner(
            "reader", 
            { fps: 10, qrbox: {width: 250, height: 250} }, 
            false
        );

        const onScanSuccess = (decodedText: string, decodedResult: any) => {
            // Prevent multiple scans
            if (processing) return;
            
            scanner.clear();
            setScanResult(decodedText);
        };

        const onScanFailure = (error: any) => {
            // handle scan failure, usually better to ignore and keep scanning
        };

        scanner.render(onScanSuccess, onScanFailure);

        return () => {
            scanner.clear().catch(error => console.error("Failed to clear scanner", error));
        };
    }, []);

    const processSellerDropoff = async () => {
        if (!scanResult) return;
        setProcessing(true);
        try {
            const response = await axios.post(route('hub.verify.seller'), { qr_hash: scanResult });
            setScanStatus('success');
            setMessage(response.data.message);
        } catch (error: any) {
            setScanStatus('error');
            setMessage(error.response?.data?.error || 'Failed to verify drop-off.');
        } finally {
            setProcessing(false);
        }
    };

    const processBuyerPickup = async () => {
        if (!scanResult) return;
        setProcessing(true);
        try {
            const response = await axios.post(route('hub.verify.buyer'), { qr_hash: scanResult });
            setScanStatus('success');
            setMessage(response.data.message);
        } catch (error: any) {
            setScanStatus('error');
            setMessage(error.response?.data?.error || 'Failed to verify pick-up.');
        } finally {
            setProcessing(false);
        }
    };

    const resetScanner = () => {
        setScanResult(null);
        setScanStatus('idle');
        setMessage('');
        window.location.reload(); // Quickest way to reinitialize html5-qrcode safely
    };

    return (
        <HubLayout>
            <Head title="Scan QR Code" />
            
            <div className="max-w-3xl mx-auto space-y-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">QR Code Verification</h2>
                    <p className="text-slate-500">Scan a customer's phone to verify hand-offs securely.</p>
                </div>

                {!scanResult ? (
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <div id="reader" className="w-full max-w-lg mx-auto overflow-hidden rounded-xl border-2 border-slate-100 pb-4"></div>
                        <p className="text-center text-slate-500 text-sm mt-4">
                            Position the QR code within the frame to scan.
                        </p>
                    </div>
                ) : (
                    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
                        {scanStatus === 'idle' && (
                            <>
                                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">QR Code Scanned!</h3>
                                <p className="text-slate-500 mb-8 max-w-md mx-auto truncate font-mono bg-slate-50 p-2 rounded">{scanResult}</p>
                                
                                <p className="font-semibold text-slate-700 mb-4">What type of transaction is this?</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto">
                                    <button 
                                        onClick={processSellerDropoff}
                                        disabled={processing}
                                        className="py-4 px-6 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center"
                                    >
                                        Seller Drop-off
                                    </button>
                                    <button 
                                        onClick={processBuyerPickup}
                                        disabled={processing}
                                        className="py-4 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center"
                                    >
                                        Buyer Pick-up
                                    </button>
                                </div>
                                <button onClick={resetScanner} className="mt-8 text-slate-500 hover:text-slate-800 font-semibold underline">
                                    Cancel and scan again
                                </button>
                            </>
                        )}

                        {scanStatus === 'success' && (
                            <div className="py-8">
                                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Verification Successful</h3>
                                <p className="text-emerald-700 font-medium mb-8 bg-emerald-50 py-3 rounded-lg">{message}</p>
                                <button onClick={resetScanner} className="py-3 px-8 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors">
                                    Scan Next Item
                                </button>
                            </div>
                        )}

                        {scanStatus === 'error' && (
                            <div className="py-8">
                                <div className="w-24 h-24 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Scan Rejected</h3>
                                <p className="text-red-700 font-medium mb-8 bg-red-50 py-3 rounded-lg">{message}</p>
                                <button onClick={resetScanner} className="py-3 px-8 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors">
                                    Try Again
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </HubLayout>
    );
}
