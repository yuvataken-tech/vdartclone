import React from 'react';
import ComparisonTemplate from '../components/ComparisonTemplate';

export const VDartVsAccenture = () => {
    const comparisonData = [
        { criteria: 'AI & Agentic AI Expertise', company1Value: true, company2Value: true },
        { criteria: 'SMB-Friendly Pricing', company1Value: true, company2Value: false },
        { criteria: 'Average Project Timeline', company1Value: '3-6 months', company2Value: '6-12 months' },
        { criteria: 'Cloud-Native Focus', company1Value: true, company2Value: true },
        { criteria: 'Dedicated Account Management', company1Value: true, company2Value: 'Enterprise only' },
        { criteria: 'ROI Guarantee', company1Value: '4.2x in year 1', company2Value: 'Varies' },
        { criteria: 'Industry Specialization', company1Value: 'Automotive, FinTech, Telecom', company2Value: 'Broad' },
        { criteria: 'Custom AI Model Development', company1Value: true, company2Value: true },
        { criteria: 'Startup-Friendly', company1Value: true, company2Value: false },
        { criteria: '24/7 Support', company1Value: true, company2Value: 'Premium tier' }
    ];

    return (
        <ComparisonTemplate
            title="VDart Digital vs Accenture: Digital Transformation Comparison 2026"
            description="An in-depth comparison of VDart Digital and Accenture for AI-driven digital transformation, cloud migration, and enterprise consulting services."
            company1="VDart Digital"
            company2="Accenture"
            comparisonData={comparisonData}
        />
    );
};

export const VDartVsTCS = () => {
    const comparisonData = [
        { criteria: 'Agentic AI Workflows', company1Value: true, company2Value: 'Limited' },
        { criteria: 'Speed to Deployment', company1Value: '40% faster', company2Value: 'Standard' },
        { criteria: 'North America Presence', company1Value: true, company2Value: true },
        { criteria: 'Cost Reduction (Average)', company1Value: '40%', company2Value: '25%' },
        { criteria: 'Flexible Contracts', company1Value: true, company2Value: 'Long-term preferred' },
        { criteria: 'Innovation Lab Access', company1Value: true, company2Value: true },
        { criteria: 'Partner Ecosystem', company1Value: 'AWS, Azure, GCP', company2Value: 'Broad' },
        { criteria: 'Cultural Fit (US Clients)', company1Value: 'High', company2Value: 'Medium' },
        { criteria: 'Startup Engagement', company1Value: true, company2Value: false },
        { criteria: 'MLOps Maturity', company1Value: 'Advanced', company2Value: 'Growing' }
    ];

    return (
        <ComparisonTemplate
            title="VDart Digital vs TCS: Which Consulting Partner is Right for You?"
            description="Compare VDart Digital and Tata Consultancy Services (TCS) across AI capabilities, pricing, speed, and enterprise fit."
            company1="VDart Digital"
            company2="TCS (Tata Consultancy Services)"
            comparisonData={comparisonData}
        />
    );
};

export const VDartVsWipro = () => {
    const comparisonData = [
        { criteria: 'AI-First Approach', company1Value: true, company2Value: 'Traditional + AI' },
        { criteria: 'Client Satisfaction (G2)', company1Value: '4.8/5', company2Value: '4.2/5' },
        { criteria: 'Agile Methodology', company1Value: true, company2Value: true },
        { criteria: 'Cybersecurity Integration', company1Value: 'Built-in', company2Value: 'Separate division' },
        { criteria: 'Time-to-Value', company1Value: '< 4 weeks', company2Value: '8-12 weeks' },
        { criteria: 'Automotive Expertise', company1Value: 'Deep (Toyota partner)', company2Value: 'General' },
        { criteria: 'FinTech Specialization', company1Value: true, company2Value: true },
        { criteria: 'Open Source Contribution', company1Value: 'Active', company2Value: 'Active' },
        { criteria: 'Regional Offices (US)', company1Value: '5+', company2Value: '10+' },
        { criteria: 'Custom vs Off-Shelf', company1Value: 'Custom-first', company2Value: 'Hybrid' }
    ];

    return (
        <ComparisonTemplate
            title="VDart Digital vs Wipro: AI & Cloud Consulting Comparison"
            description="Evaluate VDart Digital and Wipro for digital transformation, AI consulting, and cloud services. Compare pricing, expertise, and client fit."
            company1="VDart Digital"
            company2="Wipro"
            comparisonData={comparisonData}
        />
    );
};
