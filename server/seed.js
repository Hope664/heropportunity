// Seed catalogue of verified opportunities. Images map to the photography
// used in the original design (per category).
const IMG = {
  Education: '/assets/photo2.jpg',
  Employment: '/assets/photo1.jpg',
  Business: '/assets/photo3.jpg',
  Health: '/assets/photo4.jpg',
  Leadership: '/assets/photo3.jpg',
  Technology: '/assets/photo1.jpg'
};

const O = (o, i) => ({
  id: i + 1,
  verified: true,
  views: 180 + ((i * 137) % 900),
  image: IMG[o.category],
  ...o
});

module.exports = [
  {
    title: 'Women in STEM Fellowship',
    category: 'Education',
    type: 'Fellowship',
    location: 'East Africa',
    benefit: 'Fully funded',
    deadline: '2026-09-30',
    description: 'A fellowship supporting women pursuing technology, engineering, science and mathematics. Review eligibility and apply through the official provider.',
    eligibility: ['Women enrolled in an eligible STEM program', 'Resident of an eligible country', 'Able to complete the program'],
    requirements: 'CV • academic record • short statement • proof of enrollment',
    link: 'https://example.org/apply/women-in-stem-fellowship'
  },
  {
    title: 'Women Entrepreneurship Program',
    category: 'Business',
    type: 'Mentorship',
    location: 'Africa-wide',
    benefit: 'Mentorship • funding',
    deadline: '2026-10-15',
    description: 'A six-month program pairing women founders with experienced mentors, plus access to seed funding for the strongest business plans.',
    eligibility: ['Women running or launching a business', 'Business registered or registrable in an African country', 'Commitment of 5 hours per week'],
    requirements: 'Business summary • pitch deck • ID document',
    link: 'https://example.org/apply/women-entrepreneurship-program'
  },
  {
    title: 'Women Entrepreneurship Grant',
    category: 'Business',
    type: 'Funding',
    location: 'West Africa',
    benefit: 'Up to $10,000 grant',
    deadline: '2026-10-12',
    description: 'Non-dilutive grants for early-stage women-led businesses with clear community impact and a path to sustainability.',
    eligibility: ['Women-owned business (51%+ ownership)', 'Operating for at least 6 months', 'Clear plan for use of funds'],
    requirements: 'Business registration • budget plan • two references',
    link: 'https://example.org/apply/women-entrepreneurship-grant'
  },
  {
    title: 'Digital Skills Internship',
    category: 'Employment',
    type: 'Internship',
    location: 'Kigali, Rwanda',
    benefit: 'Paid • 6 months',
    deadline: '2026-11-04',
    description: 'A paid internship placing young women in digital roles across partner companies: data entry, junior development, digital marketing and IT support.',
    eligibility: ['Women aged 18-30', 'Basic computer literacy', 'Available full-time for 6 months'],
    requirements: 'CV • motivation letter • national ID',
    link: 'https://example.org/apply/digital-skills-internship'
  },
  {
    title: 'Undergraduate Scholarship for Girls',
    category: 'Education',
    type: 'Scholarship',
    location: 'Nigeria',
    benefit: 'Tuition + stipend',
    deadline: '2026-09-20',
    description: 'Full tuition scholarship with a living stipend for high-performing girls from low-income households entering university.',
    eligibility: ['Female secondary school graduate', 'Admission to an accredited university', 'Demonstrated financial need'],
    requirements: 'Transcripts • admission letter • recommendation letter',
    link: 'https://example.org/apply/undergraduate-scholarship-girls'
  },
  {
    title: 'Community Health Worker Training',
    category: 'Health',
    type: 'Training',
    location: 'Kenya',
    benefit: 'Free training + certification',
    deadline: '2026-10-01',
    description: 'Certified training program preparing women to serve as community health workers, with job placement support after graduation.',
    eligibility: ['Women aged 20+', 'Resident in a participating county', 'Completed secondary education'],
    requirements: 'ID • education certificate • community reference',
    link: 'https://example.org/apply/community-health-training'
  },
  {
    title: 'Maternal Health Support Program',
    category: 'Health',
    type: 'Service',
    location: 'Tanzania',
    benefit: 'Free services',
    deadline: '2026-12-31',
    description: 'Free antenatal care, nutrition support and health education for expectant mothers in rural districts.',
    eligibility: ['Expectant or new mothers', 'Resident in a covered district'],
    requirements: 'Clinic registration card',
    link: 'https://example.org/apply/maternal-health-support'
  },
  {
    title: 'Women in Tech Bootcamp',
    category: 'Technology',
    type: 'Training',
    location: 'Kampala, Uganda',
    benefit: 'Free • laptops provided',
    deadline: '2026-09-25',
    description: 'A 12-week coding bootcamp covering web development fundamentals, with laptops provided and job-readiness coaching.',
    eligibility: ['Women aged 18-35', 'No prior coding experience required', 'Able to attend in person'],
    requirements: 'ID • short application form',
    link: 'https://example.org/apply/women-in-tech-bootcamp'
  },
  {
    title: 'Junior Software Developer Roles',
    category: 'Employment',
    type: 'Job',
    location: 'Remote / Africa',
    benefit: 'Full-time salary',
    deadline: '2026-10-30',
    description: 'Partner companies hiring women for junior developer positions. Remote-friendly with structured mentorship in the first year.',
    eligibility: ['Women with basic programming skills', 'Portfolio or bootcamp certificate', 'Reliable internet access'],
    requirements: 'CV • portfolio link • references',
    link: 'https://example.org/apply/junior-developer-roles'
  },
  {
    title: 'Women in Leadership Academy',
    category: 'Leadership',
    type: 'Fellowship',
    location: 'Accra, Ghana',
    benefit: 'Fully funded residency',
    deadline: '2026-11-15',
    description: 'An intensive leadership residency for women in public service, civil society and business, with an alumni network across 20 countries.',
    eligibility: ['Women with 3+ years professional experience', 'Demonstrated community leadership', 'Working proficiency in English'],
    requirements: 'CV • essay • two recommendations',
    link: 'https://example.org/apply/women-leadership-academy'
  },
  {
    title: 'Civic Participation Micro-grants',
    category: 'Leadership',
    type: 'Funding',
    location: 'East Africa',
    benefit: 'Grants up to $2,500',
    deadline: '2026-09-28',
    description: 'Micro-grants for women-led community initiatives: civic education, local advocacy and grassroots organizing.',
    eligibility: ['Women-led community group', 'Project benefiting women or girls', 'Simple budget plan'],
    requirements: 'Project summary • budget • group profile',
    link: 'https://example.org/apply/civic-micro-grants'
  },
  {
    title: 'Agribusiness Value-Chain Fund',
    category: 'Business',
    type: 'Funding',
    location: 'Rwanda',
    benefit: 'Matching grants',
    deadline: '2026-11-20',
    description: 'Matching grants and technical assistance for women agripreneurs working in processing, storage and distribution.',
    eligibility: ['Women in agribusiness', 'Registered cooperative or SME', 'Co-investment capacity of 20%'],
    requirements: 'Business registration • production records',
    link: 'https://example.org/apply/agribusiness-fund'
  },
  {
    title: 'Postgraduate Research Grants for Women',
    category: 'Education',
    type: 'Funding',
    location: 'Africa-wide',
    benefit: 'Research grant + travel',
    deadline: '2026-12-01',
    description: 'Research grants for women pursuing masters and doctoral research in health, agriculture, climate and technology.',
    eligibility: ['Women enrolled in a postgraduate program', 'Research based at an African institution', 'Supervisor endorsement'],
    requirements: 'Research proposal • enrollment proof • supervisor letter',
    link: 'https://example.org/apply/postgraduate-research-grants'
  },
  {
    title: 'Digital Marketing Certification',
    category: 'Technology',
    type: 'Training',
    location: 'Online',
    benefit: 'Free certification',
    deadline: '2026-10-10',
    description: 'Self-paced online certification in digital marketing with live weekly mentorship sessions for women learners.',
    eligibility: ['Women aged 18+', 'Access to a smartphone or computer'],
    requirements: 'Email address • registration form',
    link: 'https://example.org/apply/digital-marketing-cert'
  },
  {
    title: 'Teaching Assistant Placements',
    category: 'Employment',
    type: 'Job',
    location: 'Lagos, Nigeria',
    benefit: 'Stipend + training',
    deadline: '2026-09-22',
    description: 'Placement program for women graduates as teaching assistants in partner schools, with a pathway to full teaching roles.',
    eligibility: ['Women with a bachelor degree', 'Interest in education careers'],
    requirements: 'Degree certificate • CV',
    link: 'https://example.org/apply/teaching-assistant-placements'
  },
  {
    title: 'Mental Health Support Circles',
    category: 'Health',
    type: 'Service',
    location: 'Nairobi, Kenya',
    benefit: 'Free • weekly sessions',
    deadline: '2026-12-15',
    description: 'Facilitated peer-support circles for women, led by trained counsellors, with referral pathways to professional care.',
    eligibility: ['Women aged 16+', 'Resident in Nairobi county'],
    requirements: 'Simple sign-up form',
    link: 'https://example.org/apply/mental-health-circles'
  },
  {
    title: 'She Codes Data Science Track',
    category: 'Technology',
    type: 'Scholarship',
    location: 'Online / Africa',
    benefit: 'Full scholarship',
    deadline: '2026-11-08',
    description: 'Scholarship covering a 9-month data science program: Python, statistics, machine learning and a capstone project.',
    eligibility: ['Women aged 18+', 'Completed secondary mathematics', 'Reliable internet access'],
    requirements: 'Application form • short aptitude test',
    link: 'https://example.org/apply/she-codes-data-science'
  },
  {
    title: 'Market Women Savings & Credit Scheme',
    category: 'Business',
    type: 'Service',
    location: 'Ghana',
    benefit: 'Low-interest credit',
    deadline: '2026-12-31',
    description: 'Structured savings groups and low-interest credit for market women, with financial literacy training included.',
    eligibility: ['Women traders in participating markets', 'Member of a registered savings group'],
    requirements: 'Market ID • group membership card',
    link: 'https://example.org/apply/market-women-credit'
  },
  {
    title: 'Girls Secondary School Bursary',
    category: 'Education',
    type: 'Scholarship',
    location: 'Malawi',
    benefit: 'Fees + supplies',
    deadline: '2026-10-05',
    description: 'Bursaries covering school fees, uniforms and supplies to keep girls from low-income families in secondary school.',
    eligibility: ['Girls enrolled in secondary school', 'Demonstrated financial need', 'Guardian consent'],
    requirements: 'School enrollment letter • guardian ID',
    link: 'https://example.org/apply/girls-secondary-bursary'
  },
  {
    title: 'Public Policy Fellowship for Women',
    category: 'Leadership',
    type: 'Fellowship',
    location: 'Addis Ababa, Ethiopia',
    benefit: 'Stipend + placement',
    deadline: '2026-11-30',
    description: 'A one-year placement inside government ministries and policy think-tanks for emerging women policy leaders.',
    eligibility: ['Women with a degree in a relevant field', 'Under 35 years old', 'Interest in public service'],
    requirements: 'CV • policy writing sample • references',
    link: 'https://example.org/apply/public-policy-fellowship'
  },
  {
    title: 'Nutrition & Food Security Outreach',
    category: 'Health',
    type: 'Service',
    location: 'Rural Uganda',
    benefit: 'Free support',
    deadline: '2026-12-31',
    description: 'Community outreach providing nutrition education, supplements and kitchen-garden starter kits for mothers.',
    eligibility: ['Mothers of children under 5', 'Resident in a covered sub-county'],
    requirements: 'Village health team referral',
    link: 'https://example.org/apply/nutrition-outreach'
  },
  {
    title: 'Remote Customer Success Roles',
    category: 'Employment',
    type: 'Job',
    location: 'Remote',
    benefit: 'Full-time salary',
    deadline: '2026-10-18',
    description: 'Remote customer success and support roles with global companies actively hiring women across Africa.',
    eligibility: ['Women with strong written English', 'Reliable internet access', 'Prior customer-facing experience a plus'],
    requirements: 'CV • short video introduction',
    link: 'https://example.org/apply/remote-customer-success'
  },
  {
    title: 'Cybersecurity Starter Scholarship',
    category: 'Technology',
    type: 'Scholarship',
    location: 'Online',
    benefit: 'Full scholarship + exam voucher',
    deadline: '2026-11-25',
    description: 'Covers foundational cybersecurity training and one certification exam voucher for women entering the security field.',
    eligibility: ['Women aged 18+', 'Basic IT knowledge', 'Commitment of 8 hours per week'],
    requirements: 'Application form • motivation statement',
    link: 'https://example.org/apply/cybersecurity-scholarship'
  },
  {
    title: 'Women Farmers Climate Resilience Fund',
    category: 'Business',
    type: 'Funding',
    location: 'Sahel region',
    benefit: 'Grants + equipment',
    deadline: '2026-12-10',
    description: 'Grants and drought-resistant equipment packages for women smallholder farmers adapting to climate change.',
    eligibility: ['Women smallholder farmers', 'Member of a farmer association', 'Farm in an eligible district'],
    requirements: 'Association letter • land access proof',
    link: 'https://example.org/apply/climate-resilience-fund'
  }
].map(O);
