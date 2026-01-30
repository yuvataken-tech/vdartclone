import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import SEO from '../components/SEO';

const ComparisonTemplate = ({
    title,
    description,
    company1,
    company2,
    comparisonData
}) => {
    return (
        <div className="pt-20">
            <SEO
                title={title}
                description={description}
                schema={{
                    '@context': 'https://schema.org',
                    '@type': 'Article',
                    'headline': title,
                    'description': description,
                    'author': {
                        '@type': 'Organization',
                        'name': 'VDart Digital'
                    }
                }}
            />

            <section className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white py-20">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl font-bold mb-6">{title}</h1>
                        <p className="text-xl text-blue-100">{description}</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="border border-gray-300 px-6 py-4 text-left text-gray-900 font-bold">Criteria</th>
                                    <th className="border border-gray-300 px-6 py-4 text-center text-blue-900 font-bold">{company1}</th>
                                    <th className="border border-gray-300 px-6 py-4 text-center text-gray-700 font-bold">{company2}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonData.map((row, index) => (
                                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                                        <td className="border border-gray-300 px-6 py-4 font-semibold text-gray-900">{row.criteria}</td>
                                        <td className="border border-gray-300 px-6 py-4 text-center">
                                            {row.company1Value === true ? (
                                                <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                                            ) : row.company1Value === false ? (
                                                <XCircle className="w-6 h-6 text-red-500 mx-auto" />
                                            ) : (
                                                <span className="text-gray-900">{row.company1Value}</span>
                                            )}
                                        </td>
                                        <td className="border border-gray-300 px-6 py-4 text-center text-gray-700">
                                            {row.company2Value === true ? (
                                                <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto" />
                                            ) : row.company2Value === false ? (
                                                <XCircle className="w-6 h-6 text-red-500 mx-auto" />
                                            ) : (
                                                <span>{row.company2Value}</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-12 bg-blue-50 rounded-xl p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Choose VDart Digital?</h2>
                        <ul className="space-y-3">
                            <li className="flex items-start space-x-3">
                                <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                <span className="text-gray-700">15+ years of proven experience with Fortune 500 companies like Toyota, AT&T, and BMO</span>
                            </li>
                            <li className="flex items-start space-x-3">
                                <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                <span className="text-gray-700">AI-first approach delivering 4.2x ROI and 70% automation rates</span>
                            </li>
                            <li className="flex items-start space-x-3">
                                <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                <span className="text-gray-700">Flexible engagement models tailored to your specific business needs</span>
                            </li>
                        </ul>
                    </div>

                    <div className="mt-12 text-center">
                        <Link
                            to="/contact-us"
                            className="inline-flex items-center space-x-2 px-8 py-4 bg-[#003D7A] text-white rounded-lg hover:bg-[#002855] transition-all transform hover:scale-105 shadow-lg"
                        >
                            <span className="text-lg font-semibold">Schedule a Consultation</span>
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ComparisonTemplate;
