import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const Contact: React.FC = () => {
    const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('SUBMITTING');

        const form = e.currentTarget;
        const data = new FormData(form);

        try {
            const response = await fetch('https://formspree.io/f/xeogbqar', {
                method: 'POST',
                body: data,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                setStatus('SUCCESS');
                form.reset();
            } else {
                const result = await response.json();
                setErrorMessage(result.errors?.map((err: any) => err.message).join(', ') || 'Submission failed');
                setStatus('ERROR');
            }
        } catch (err) {
            setErrorMessage('A network error occurred');
            setStatus('ERROR');
        }
    };

    const contactInfo = [
        { icon: Phone, label: 'Phone', value: '94421 90903 | 88254 98421', href: 'tel:9442190903' },
        { icon: Mail, label: 'Email', value: 'shecare2011@gmail.com', href: 'mailto:shecare2011@gmail.com' },
        {
            icon: MapPin,
            label: 'Address',
            value: 'GROUND FLOOR, NO.19/20 KEELS, CHATIRAM ROAD, THENNUR, TRICHY-620017'
        },
        { icon: Clock, label: 'Business Hours', value: 'Mon - Sat: 9:00 AM - 7:00 PM' },
    ];

    return (
        <section id="contact" className="section-padding bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Contact Us</h2>
                    <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Info Side */}
                    <div className="lg:w-1/2">
                        <div className="premium-card p-10 h-full bg-light/50">
                            <h3 className="text-3xl font-bold mb-8 text-dark">Get In Touch</h3>
                            <p className="text-gray-600 mb-10 text-lg">
                                Have questions or need a custom quote? Our team is here to help you find the perfect garment solution for your brand.
                            </p>

                            <div className="space-y-8">
                                {contactInfo.map((info, i) => (
                                    <div key={i} className="flex items-start space-x-5 group">
                                        <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shrink-0">
                                            <info.icon size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-dark text-lg">{info.label}</h4>
                                            {info.href ? (
                                                <a href={info.href} className="text-gray-600 hover:text-primary transition-colors text-lg">
                                                    {info.value}
                                                </a>
                                            ) : (
                                                <p className="text-gray-600 text-lg whitespace-pre-line">{info.value}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 pt-10 border-t border-primary/10">
                                <h4 className="font-bold text-dark mb-6">Connect With Us</h4>
                                <div className="flex space-x-4">
                                    {['facebook', 'instagram', 'whatsapp', 'youtube'].map((social) => (
                                        <a
                                            key={social}
                                            href="#"
                                            className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
                                        >
                                            <i className={`fab fa-${social}`}></i>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="lg:w-1/2">
                        <div className="premium-card p-10 h-full border-t-secondary shadow-2xl relative overflow-hidden">
                            {/* Background pattern */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full z-[-1]"></div>

                            <h3 className="text-3xl font-bold mb-8 text-dark">Send a Message</h3>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Your Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            placeholder="john@example.com"
                                            className="w-full bg-light border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Your Phone</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            required
                                            placeholder="+91 00000 00000"
                                            className="w-full bg-light border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Message</label>
                                    <textarea
                                        name="message"
                                        rows={6}
                                        required
                                        placeholder="How can we help you?"
                                        className="w-full bg-light border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'SUBMITTING'}
                                    className={`w-full py-5 rounded-xl font-black text-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-xl active:scale-95 ${status === 'SUBMITTING'
                                            ? 'bg-gray-400 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-primary to-primary-dark text-white hover:shadow-primary/30 hover:scale-[1.02]'
                                        }`}
                                >
                                    {status === 'SUBMITTING' ? 'Sending...' : 'Submit Enquiry'}
                                    <Send size={24} className={status === 'SUBMITTING' ? 'animate-pulse' : ''} />
                                </button>

                                {status === 'SUCCESS' && (
                                    <div className="flex items-center space-x-3 text-green-600 bg-green-50 p-4 rounded-xl border border-green-200 animate-reveal">
                                        <CheckCircle2 size={24} />
                                        <span className="font-bold">Thanks for your submission! We'll contact you soon.</span>
                                    </div>
                                )}

                                {status === 'ERROR' && (
                                    <div className="flex items-center space-x-3 text-red-600 bg-red-50 p-4 rounded-xl border border-red-200 animate-reveal">
                                        <AlertCircle size={24} />
                                        <span className="font-bold">{errorMessage}</span>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
