import React from 'react';

// Icons
const PhoneIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.478V4.5z" clipRule="evenodd" />
    </svg>
);

const SearchIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);

const ChevronDownIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
);

const ChevronRightIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
);

const MenuIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);

// Top Bar Component
const TopBar = () => {
    return (
        <div className="bg-white border-b border-gray-200 text-[11px] font-medium text-gray-600">
            <div className="container mx-auto max-w-[1400px] flex justify-between items-center h-[35px] px-4">
                <div className="flex items-center gap-4">
                    <span className="text-black tracking-wide">Embark on a Journey of Passion to Profession through Advanced Credit Program</span>
                    <button className="bg-black text-white px-3 py-0.5 text-[10px] font-bold skew-x-[-10deg]">
                        <span className="skew-x-[10deg] inline-block">REGISTER NOW</span>
                    </button>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-red-600">
                        {/* WhatsApp Icon placeholder */}
                        <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white text-[9px]">W</div>
                        <span>Whatsapp</span>
                    </div>
                    <div className="flex items-center gap-1 cursor-pointer hover:text-red-600">
                        <PhoneIcon className="w-3 h-3" />
                        <span>Call Us</span>
                    </div>
                    <div className="flex items-center gap-3 border-l border-gray-300 pl-4 ml-2">
                        <span className="cursor-pointer hover:text-black font-bold text-xs">360°</span>
                        {/* Social Icons placeholders */}
                        <span className="cursor-pointer hover:text-blue-600 font-bold">f</span>
                        <span className="cursor-pointer hover:text-black font-bold">X</span>
                        <span className="cursor-pointer hover:text-blue-700 font-bold">in</span>
                        <span className="cursor-pointer hover:text-pink-600 font-bold">Ig</span>
                        <span className="cursor-pointer hover:text-red-600 font-bold">Yt</span>
                        <span className="cursor-pointer hover:text-blue-500 font-bold">G</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Main Header with Logo
const MainHeader = () => {
    return (
        <div className="bg-white py-2 shadow-sm relative z-50">
            <div className="container mx-auto max-w-[1400px] px-4 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center">
                    <img
                        src="https://www.culko.in/assets-2025/img/head-foot/culko-logo-new1.webp"
                        alt="Chandigarh University"
                        className="h-16 object-contain"
                    />
                </div>

                {/* Center Links */}
                <div className="hidden xl:flex items-center gap-6 text-[11px] font-bold text-gray-700 tracking-tight">
                    {['CAMPUSES', 'INTERNATIONAL', 'LIBRARY', 'STUDENT SERVICES', 'CAREER', 'BLOGS', 'CU PODCAST', 'CONTACT US'].map((item) => (
                        <a key={item} href="#" className="hover:text-red-600 transition-colors">{item}</a>
                    ))}
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4">
                    <div className="bg-red-600 text-white rounded-full pl-2 pr-6 py-1 flex items-center gap-3 relative overflow-hidden group cursor-pointer shadow-md">
                        <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center">
                            <PhoneIcon className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="text-[9px] font-medium opacity-90">Admission Helpline</span>
                            <span className="text-lg font-bold tracking-wide">1800121288800</span>
                        </div>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <MenuIcon className="w-6 h-6 text-white/50" />
                        </div>
                    </div>
                    <div className="flex flex-col items-center cursor-pointer text-gray-600 hover:text-red-600">
                        <SearchIcon className="w-5 h-5" />
                        <span className="text-[9px] font-medium">Search</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Mega Menu Content
const ProgramsMegaMenu = () => {
    return (
        <div className="absolute top-full left-0 mt-2 w-[900px] bg-white shadow-2xl rounded-xl border border-gray-100 z-50 
                    opacity-0 invisible translate-y-[-10px] scale-95 origin-top-left transition-all duration-300 ease-out 
                    group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:scale-100">
            <div className="flex overflow-hidden rounded-xl">
                <div className="flex-1 bg-white p-6">
                    <div className="mb-4 text-justify">
                        <div className="flex items-center gap-2 text-xs font-bold mb-2">
                            <span>REGULAR</span>
                            <span className="w-4 h-4 bg-black rounded-full flex items-center justify-center text-white text-[10px]">
                                ⊕
                            </span>
                        </div>
                        <div className="text-[10px] text-gray-500">
                            <span className="font-semibold">VIEW PROGRAMS OF</span>{" "}
                            <span className="font-bold text-black cursor-pointer hover:underline">ONLINE LEARNING (OL)</span> ↗
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                        <div>
                            <ul className="space-y-1.5 text-[11px] text-gray-600 font-medium">
                                <li><a href="#" className="hover:text-red-600 block">Engineering</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Management (BBA/MBA)</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Computing (BCA/ MCA)</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Architecture</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Bio-Sciences</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Legal Studies</a></li>
                            </ul>
                        </div>

                        <div>
                            <ul className="space-y-1.5 text-[11px] text-gray-600 font-medium">
                                <li><a href="#" className="hover:text-red-600 block">Interior Design</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Fine Arts</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Pharma Sciences</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Physiotherapy</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Media Studies</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Film Studies</a></li>
                            </ul>
                        </div>

                        <div>
                            <ul className="space-y-1.5 text-[11px] text-gray-600 font-medium">
                                <li><a href="#" className="hover:text-red-600 block">CSE with IBM</a></li>
                                <li><a href="#" className="hover:text-red-600 block">MBA Strategic HR</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Data Science with SAS</a></li>
                                <li><a href="#" className="hover:text-red-600 block">Cloud Computing</a></li>
                                <li><a href="#" className="hover:text-red-600 block">FinTech & AI</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-6 mt-6 pt-4 border-t border-gray-100">
                        <div>
                            <div className="text-[10px] font-bold mb-1 text-black">DOCTORATE</div>
                            <a href="#" className="text-[11px] text-gray-600 hover:text-red-600">Ph.D Programs</a>
                        </div>
                        <div>
                            <div className="text-[10px] font-bold mb-1 text-black">STUDY ABROAD</div>
                            <div className="flex gap-3 text-[11px] text-gray-600">
                                <a href="#" className="hover:text-red-600">USA</a>
                                <a href="#" className="hover:text-red-600">UK</a>
                                <a href="#" className="hover:text-red-600">Aus</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-64 bg-zinc-900 text-white p-6 relative overflow-hidden flex flex-col justify-end">
                    {/* Background Image */}
                    <img
                        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=400"
                        alt="Students"
                        className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                    <div className="relative z-10">
                        <div className="text-xl font-bold leading-none mb-4">University with <span className="text-red-500">Best Placements</span></div>
                        <div className="space-y-2 mb-4">
                            <div className="bg-white/10 backdrop-blur-sm p-2 rounded border border-white/5">
                                <div className="text-xl font-bold text-white">9000+</div>
                                <div className="text-[9px] text-gray-300 tracking-wider">OFFERS</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm p-2 rounded border border-white/5">
                                <div className="text-xl font-bold text-white">1.7 CR</div>
                                <div className="text-[9px] text-gray-300 tracking-wider">HIGHEST PKG</div>
                            </div>
                        </div>
                        <button className="w-full bg-red-600 hover:bg-red-700 text-white py-1.5 text-[10px] font-bold rounded transition-colors">
                            APPLY NOW
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


// Generic Mega Menu
const GenericMegaMenu = ({ columns, feature }) => {
    return (
        <div className="absolute top-full left-0 mt-2 w-[900px] bg-white shadow-2xl rounded-xl border border-gray-100 z-50 
                      opacity-0 invisible translate-y-[-10px] scale-95 origin-top-left transition-all duration-300 ease-out 
                      group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:scale-100">
            <div className="flex overflow-hidden rounded-xl">
                <div className="flex-1 bg-white p-6">
                    <div className="grid grid-cols-3 gap-8">
                        {columns.map((col, idx) => (
                            <div key={idx} className="space-y-4">
                                {col.sections.map((section, sIdx) => (
                                    <div key={sIdx}>
                                        <div className="text-[11px] font-bold mb-2 text-black uppercase tracking-wide">{section.title}</div>
                                        <ul className="space-y-1.5 text-[11px] text-gray-600 font-medium">
                                            {section.links.map((link, lIdx) => (
                                                <li key={lIdx}>
                                                    <a href="#" className="hover:text-red-600 block transition-colors">{link}</a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Feature Panel - Reused Style */}
                <div className="w-64 bg-zinc-900 text-white p-6 relative overflow-hidden flex flex-col justify-end shrink-0">
                    <img
                        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=400"
                        alt="Feature"
                        className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                    <div className="relative z-10">
                        <div className="text-xl font-bold leading-none mb-4">
                            {feature.titleLine1 || "University with"} <br /> <span className="text-red-500">{feature.titleLine2 || "Best Placements"}</span>
                        </div>
                        <div className="space-y-2 mb-4">
                            {/* Generic stats or reusing specific placement ones if not provided */}
                            <div className="bg-white/10 backdrop-blur-sm p-2 rounded border border-white/5">
                                <div className="text-xl font-bold text-white">9000+</div>
                                <div className="text-[9px] text-gray-300 tracking-wider">OFFERS</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm p-2 rounded border border-white/5">
                                <div className="text-xl font-bold text-white">1.7 CR</div>
                                <div className="text-[9px] text-gray-300 tracking-wider">HIGHEST PKG</div>
                            </div>
                        </div>
                        <button className="w-full bg-red-600 hover:bg-red-700 text-white py-1.5 text-[10px] font-bold rounded transition-colors">
                            APPLY NOW
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const NAV_DATA = {
    "ABOUT": {
        columns: [
            {
                sections: [
                    { title: "Who We Are", links: ["Overview", "Our Identity", "Vision & Mission", "LeaderShip", "Core Values"] },
                    { title: "Recognition & Approvals", links: ["Awards & Rankings", "Institutional Social Responsibility", "CU Edge"] }
                ]
            },
            {
                sections: [
                    { title: "Related Links", links: ["Institutes & Departments", "Admissions", "Scholarships", "Governance"] },
                    { title: "Hostel Facility", links: ["Student Services", "How to Reach Us?", "GATI Charter Institution", "ABET Engineering Accreditation"] }
                ]
            }
        ],
        feature: { titleLine1: "Discover", titleLine2: "CU Heritage" }
    },
    "ACADEMICS": {
        columns: [
            {
                sections: [{ title: "Academics", links: ["Academics Overview", "Institutes", "Program (Courses)", "Academic Calendar", "List of Holidays"] }]
            },
            {
                sections: [{ title: "Teaching Practices", links: ["System of Evaluation", "Professional Bodies", "Professors of Practice"] }]
            }
        ],
        feature: { titleLine1: "World Class", titleLine2: "Education" }
    },
    "ADMISSIONS": {
        columns: [
            { sections: [{ title: "Job Oriented Programs", links: ["After 12th", "After Graduation", "Leet Programs", "Specialized Programs", "Integrated Programs", "After Post Graduation"] }] },
            {
                sections: [
                    { title: "CU Advantages", links: ["ABET Engineering Accreditation"] },
                    { title: "Admission", links: ["Overview", "Course Fee", "How to Apply?", "Admission Criteria", "CU Scholarship", "Education Loan"] }
                ]
            },
            { sections: [{ title: "Hostel Fee", links: ["National Admissions", "International Admissions", "Admission Offices", "Visit the Campus", "Migration Policy", "Refund Policy"] }] }
        ],
        feature: { titleLine1: "Join The", titleLine2: "CU Family" }
    },
    "CAMPUS LIFE": {
        columns: [
            { sections: [{ title: "Overview", links: ["Convocations", "Live-in-Concerts", "Tech Invent & Events", "Cultural & Cosmopolitan", "Evoke & Youth Summits"] }] },
            { sections: [{ title: "Sports & Adventure", links: ["Glorious Stars at CU", "Latest News"] }, { title: "Bollywood Celebrities", links: ["Prominent Visitors", "CU-RHYTHMS International Folklore Festival", "National & International Conferences"] }] },
            { sections: [{ title: "International Faculties", links: ["Notable Alumni", "Canadian Alumni Chapter", "Clubs, Communities, Department Societies & Student Chapters"] }] }
        ],
        feature: { titleLine1: "Vibrant", titleLine2: "Campus Life" }
    },
    "PLACEMENTS": {
        columns: [
            { sections: [{ title: "About Placements", links: ["Placement Tracker", "Department of Career Planning & Development", "Joint Placement Programme"] }] },
            { sections: [{ title: "Best Engineering Placement", links: ["Best Management Placement", "Best Hotel Management Placement", "Best Pharma Sciences Placement", "Best Physics Placement", "Best TCS Placement"] }] },
            { sections: [{ title: "Placement Day", links: ["Our Leading Recruiters"] }] }
        ],
        feature: { titleLine1: "Unbeatable", titleLine2: "Placements" }
    },
    "RESEARCH & INNOVATION": {
        columns: [
            { sections: [{ title: "Research Intensive University", links: ["Research", "Patents", "Centers Of Research", "Centers of Excellence", "Visiting Scholars"] }] },
            { sections: [{ title: "CU Global Management Review", links: ["CU Law Review (CULR)"] }, { title: "Entrepreneurship Cells", links: ["Technology Business Incubator (TBI)", "Innovation & Entrepreneurship Development Cell (IEDC)", "Sustainable Development Goals (SDG's)", "Policies & Strategies"] }] }
        ],
        feature: { titleLine1: "Leading", titleLine2: "Research" }
    }
};

const CUNavbar = () => {
    return (
        <div className="font-sans fixed top-0 left-0 w-full z-[999]">
            <TopBar />
            <MainHeader />

            {/* Navigation Strip */}
            <div className="border-t border-b border-gray-100 bg-white relative">
                <div className="container mx-auto max-w-[1400px] px-4 relative">
                    <ul className="flex justify-between items-center text-[13px] font-bold text-gray-500 tracking-wide">
                        <li className="py-4 hover:text-black cursor-pointer flex items-center gap-1 group relative h-full">
                            ABOUT <ChevronDownIcon className="w-3 h-3" />
                            <GenericMegaMenu columns={NAV_DATA["ABOUT"].columns} feature={NAV_DATA["ABOUT"].feature} />
                        </li>

                        {/* PROGRAMS - Mega Menu Trigger */}
                        <li className="py-4 text-black cursor-pointer flex items-center gap-1 group relative h-full">
                            <span className="border-b-2 border-black pb-4 -mb-4">PROGRAMS</span> <ChevronDownIcon className="w-3 h-3" />
                            <ProgramsMegaMenu />
                        </li>

                        <li className="py-4 hover:text-black cursor-pointer flex items-center gap-1 group relative h-full">
                            ACADEMICS <ChevronDownIcon className="w-3 h-3" />
                            <GenericMegaMenu columns={NAV_DATA["ACADEMICS"].columns} feature={NAV_DATA["ACADEMICS"].feature} />
                        </li>
                        <li className="py-4 hover:text-black cursor-pointer flex items-center gap-1 group relative h-full">
                            ADMISSIONS <ChevronDownIcon className="w-3 h-3" />
                            <GenericMegaMenu columns={NAV_DATA["ADMISSIONS"].columns} feature={NAV_DATA["ADMISSIONS"].feature} />
                        </li>
                        <li className="py-4 hover:text-black cursor-pointer flex items-center gap-1 group relative h-full">
                            CAMPUS LIFE <ChevronDownIcon className="w-3 h-3" />
                            <GenericMegaMenu columns={NAV_DATA["CAMPUS LIFE"].columns} feature={NAV_DATA["CAMPUS LIFE"].feature} />
                        </li>
                        <li className="py-4 hover:text-black cursor-pointer flex items-center gap-1 group relative h-full">
                            PLACEMENTS <ChevronDownIcon className="w-3 h-3" />
                            <GenericMegaMenu columns={NAV_DATA["PLACEMENTS"].columns} feature={NAV_DATA["PLACEMENTS"].feature} />
                        </li>
                        <li className="py-4 hover:text-black cursor-pointer flex items-center gap-1 group relative h-full">
                            RESEARCH & INNOVATION <ChevronDownIcon className="w-3 h-3" />
                            <GenericMegaMenu columns={NAV_DATA["RESEARCH & INNOVATION"].columns} feature={NAV_DATA["RESEARCH & INNOVATION"].feature} />
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CUNavbar;
