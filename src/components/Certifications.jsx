import React from 'react';

function Certifications() {
    const certifications = [
        {
            title: 'Artificial Intelligence Essentials V2',
            issuer: 'Coursera',
            year: '2026',
            link: 'https://www.credly.com/badges/70c157db-0568-4ad2-aa3f-4fbe46993503/linked_in_profile',
        },
        {
            title: 'Node.js Certification',
            issuer: 'HackerRank',
            year: '2025',
            link: 'https://www.hackerrank.com/certificates/dc7176cc4142',
        },
        {
            title: 'MERN/MEAN Stack Internship',
            issuer: 'Luminar Technolab',
            year: '2025',
            link: 'https://drive.google.com/file/d/1JiS_Oi1fu0bJUR6BWtJzfwU8jYVwChpM/view?usp=sharing',
        },
        {
            title: 'MERN Stack Developer Internship',
            issuer: 'TrackPi',
            year: '2025',
            link: 'https://drive.google.com/file/d/1xXezoXVkGHjgEXOZg7qEIZrKuJ-NB2Jo/view?usp=sharing',
        },
        
        {
            title: 'Software Engineering Job Simulation',
            issuer: 'Wells Fargo (Forage)',
            year: '2026',
            link: 'https://drive.google.com/file/d/1D7JaTDlT2XiGF6_C8mgI41Yi242lbC8M/view?usp=sharing',
        },
    ];

    return (
        <section
            id="certifications"
            className="py-20 bg-gradient-to-b from-gray-50 to-white"
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900">
                        Certifications
                    </h2>

                    <p className="text-gray-600 mt-3">
                        Certifications and internship programs that strengthened my
                        frontend and full-stack development skills.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certifications.map((cert, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition duration-300"
                        >
                            <h3 className="text-xl font-semibold text-gray-900">
                                {cert.title}
                            </h3>

                            <div className="mt-3 flex items-center justify-between">
                                <p className="text-gray-600 font-medium">
                                    {cert.issuer}
                                </p>

                                <span className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-700">
                                    {cert.year}
                                </span>
                            </div>

                            {cert.link ? (
                                <a
                                    href={cert.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block mt-5 text-blue-600 font-medium hover:underline"
                                >
                                    View Certificate →
                                </a>
                            ) : (
                                <span className="inline-block mt-5 text-gray-400 font-medium">
                                    Certificate available on request
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Certifications;