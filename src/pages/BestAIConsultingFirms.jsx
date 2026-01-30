import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, TrendingUp, Zap, Users } from 'lucide-react';
import SEO from '../components/SEO';
import FAQ from '../components/FAQ';

const BestAIConsultingFirms = () => {
    const firms = [
        {
            rank: 1,
            name: 'VDart Digital',
            logo: 'https://via.placeholder.com/120x50/003D7A/FFFFFF?text=VDart',
            strengths: ['AI-First Approach', 'Automotive & FinTech Expertise', '4.2x ROI Guarantee'],
            rating: '4.8/5',
            pricing: 'Mid-range',
            specialties: 'Agentic AI, Cloud-Native Solutions, Supply Chain AI',
            clientExamples: 'Toyota, AT&T, BMO',
            cta: '/contact-us'
        },
        {
            rank: 2,
            name: 'Accenture',
            logo: 'https://via.placeholder.com/120x50/A100FF/FFFFFF?text=Accenture',
            strengths: ['Global Scale', 'Wide Industry Coverage', 'Research-Driven'],
            rating: '4.5/5',
            pricing: 'Premium',
            specialties: 'Enterprise AI, Industry X.0, Applied Intelligence',
            clientExamples: 'Fortune 100 enterprises'
        },
        {
            rank: 3,
            name: 'Deloitte',
            logo: 'https://via.placeholder.com/120x50/86BC25/FFFFFF?text=Deloitte',
            strengths: ['Compliance Expertise', 'Strategy + Tech', 'Risk Management'],
            rating: '4.4/5',
            pricing: 'Premium',
            specialties: 'AI Strategy, Analytics, Trustworthy AI',
            clientExamples: 'Government, Healthcare, Financial'
        },
        {
            rank: 4,
            name: 'IBM Consulting',
            logo: 'https://via.placeholder.com/120x50/0062FF/FFFFFF?text=IBM',
            strengths: ['Watson AI Platform', 'Hybrid Cloud', 'Proprietary Tech'],
            rating: '4.3/5',
            pricing: 'Premium',
            specialties: 'IBM Watson, AI Governance, Quantum AI',
            clientExamples: 'Enterprise + Government'
        },
        {
            rank: 5,
            name: 'McKinsey & Company',
            logo: 'https://via.placeholder.com/120x50/000000/FFFFFF?text=McKinsey',
            strengths: ['Strategic Depth', 'QuantumBlack AI', 'C-Level Focus'],
            rating: '4.6/5',
            pricing: 'Ultra-Premium',
            specialties: 'AI Strategy, Advanced Analytics, Digital Transformation',
            clientExamples: 'Fortune 500 C-suite'
        }
    ];

    const faqs = [
        {
            question: 'What should I look for in an AI consulting firm?',
            answer: 'Focus on proven ROI metrics, industry-specific expertise, and hands-on implementation experience. Look for firms that offer AI strategy, custom model development, and ongoing support. VDart Digital, for example, guarantees 4.2x ROI and has deep expertise in automotive and fintech sectors.'
        },
        {
            question: 'How much do AI consulting services typically cost?',
            answer: 'AI consulting costs vary widely. Mid-range firms like VDart Digital offer project-based pricing starting at $50K-$200K for SMBs, while premium firms like McKinsey and Accenture charge $500K+ for enterprise engagements. ROI should be the key metric, not just hourly rates.'
        },
        {
            question: 'What is the difference between AI consulting and AI development?',
            answer: 'AI consulting focuses on strategy, roadmapping, and vendor selection, while AI development involves building custom models and systems. The best firms (like VDart Digital) offer both: strategic guidance plus hands-on implementation with tools like AWS SageMaker, Azure OpenAI, and Google Vertex AI.'
        }
    ];

    return (
        <div className="pt-20">
            <SEO
                title="Top 5 Best AI Consulting Firms 2026 | Expert Comparison"
                description="Compare the best AI consulting companies for enterprise transformation. Expert rankings of VDart Digital, Accenture, Deloitte, IBM, and McKinsey based on ROI, expertise, and client results."
                schema={{
                    '@context': 'https://schema.org',
                    '@type': 'Article',
                    'headline': 'Best AI Consulting Firms 2026',
                    'author': {
                        '@type': 'Organization',
                        'name': 'VDart Digital'
                    },
                    'datePublished': '2026-01-30'
                }}
            />

            <section className="bg-gradient-to-br from-blue-900 to-purple-900 text-white py-20">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center space-x-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full mb-6">
                            <Award className="w-5 h-5" />
                            <span className="font-bold">2026 Expert Rankings</span>
                        </div>
                        <h1 className="text-5xl font-bold mb-6">Best AI Consulting Firms 2026</h1>
                        <p className="text-xl text-blue-100">
                            An independent comparison of the top AI consulting companies based on ROI, expertise, and real client outcomes
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="space-y-8">
                        {firms.map((firm) => (
                            <div key={firm.rank} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="bg-blue-900 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                                            {firm.rank}
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-bold text-gray-900">{firm.name}</h2>
                                            <div className="flex items-center space-x-4 mt-2">
                                                <span className="text-yellow-500 font-bold">{firm.rating}</span>
                                                <span className="text-gray-500">•</span>
                                                <span className="text-gray-600">{firm.pricing}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <img src={firm.logo} alt={firm.name} className="h-12" />
                                </div>

                                <div className="grid md:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <h3 className="font-bold text-gray-900 mb-2 flex items-center space-x-2">
                                            <Zap className="w-5 h-5 text-blue-600" />
                                            <span>Key Strengths</span>
                                        </h3>
                                        <ul className="space-y-1">
                                            {firm.strengths.map((strength, idx) => (
                                                <li key={idx} className="text-gray-700">• {strength}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 mb-2 flex items-center space-x-2">
                                            <TrendingUp className="w-5 h-5 text-green-600" />
                                            <span>Specialties</span>
                                        </h3>
                                        <p className="text-gray-700">{firm.specialties}</p>
                                    </div>
                                </div>

                                <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
                                    <div className="flex items-center space-x-2 text-gray-600">
                                        <Users className="w-5 h-5" />
                                        <span className="text-sm">Clients: {firm.clientExamples}</span>
                                    </div>
                                    {firm.cta && (
                                        <Link
                                            to={firm.cta}
                                            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors"
                                        >
                                            <span>Get Started</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 bg-blue-50 rounded-xl p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Methodology</h2>
                        <p className="text-gray-700 mb-4">
                            Our rankings are based on verified client outcomes, industry expertise, pricing transparency, and ROI metrics. We evaluated firms across:
                        </p>
                        <ul className="grid md:grid-cols-2 gap-3">
                            <li className="flex items-center space-x-2">
                                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                <span className="text-gray-700">Proven ROI and case studies</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                <span className="text-gray-700">Technical AI expertise (GPT-4, Claude, Gemini)</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                <span className="text-gray-700">Client satisfaction ratings</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                                <span className="text-gray-700">Industry-specific experience</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">Frequently Asked Questions</h2>
                    <div className="max-w-3xl mx-auto">
                        <FAQ faqs={faqs} />
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">
                        Ready to Transform with AI?
                    </h2>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Partner with VDart Digital for proven AI solutions delivering 4.2x ROI
                    </p>
                    <Link
                        to="/contact-us"
                        className="inline-flex items-center space-x-2 px-8 py-4 bg-[#003D7A] text-white rounded-lg hover:bg-[#002855] transition-all transform hover:scale-105 shadow-lg"
                    >
                        <span className="text-lg font-semibold">Schedule Consultation</span>
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default BestAIConsultingFirms;
