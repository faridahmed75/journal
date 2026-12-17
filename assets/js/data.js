/*
 * Demo data for the journal prototype.
 * Every journal, person, institution, article and number here is fictional.
 * DOIs use 10.5555, the prefix Crossref reserves for testing.
 * In the real platform this data comes from the database (OJS or a custom API).
 */
window.JOURNAL = {
  name: 'JoulesLabs Journal of Environment and Development',
  short: 'JLJED',
  publisher: 'JoulesLabs',
  city: 'Dhaka, Bangladesh',
  issnOnline: 'applied for',
  issnPrint: 'applied for',
  doiPrefix: '10.5555',
  email: 'editorial@jljed.example',
  frequency: 'Two issues a year (June and December)',
  apcBDT: '12,000',
  apcUSD: '150',
  founded: 2026,
  scope: 'JLJED publishes peer-reviewed research on the environment and development in deltas, coasts and river basins of the Global South: climate adaptation, water and sanitation, agriculture and food security, urban environments, disaster risk and environmental health.',
  stats: { acceptance: '27%', firstDecision: '24 days', toPublication: '96 days', countries: 14 }
};

window.ISSUES = [
  { id: 'v1n2', vol: 1, no: 2, date: 'December 2026', published: '2026-12-15', title: 'Living with water', current: true, pages: '101–198' },
  { id: 'v1n1', vol: 1, no: 1, date: 'June 2026', published: '2026-06-20', title: 'Inaugural issue', current: false, pages: '1–100' }
];

window.ARTICLES = [
  {
    id: 'jljed-2026-0201', issue: 'v1n2', section: 'Research Articles', pages: '101–118',
    title: 'Salinity intrusion and Boro rice yields in coastal Khulna: a five-year field study',
    authors: [
      { name: 'Nusrat Jahan', aff: 1, orcid: '0000-0002-1825-0097', corresponding: true },
      { name: 'Tanvir Ahmed', aff: 1 },
      { name: 'Farzana Rahman', aff: 2 }
    ],
    affiliations: ['Department of Soil and Water Science, Northern Delta University, Khulna, Bangladesh', 'Coastal Agriculture Research Unit, Padma Institute of Technology, Dhaka, Bangladesh'],
    received: '12 July 2026', accepted: '3 October 2026', published: '15 December 2026',
    keywords: ['soil salinity', 'Boro rice', 'coastal agriculture', 'climate adaptation', 'Bangladesh'],
    views: 1284, downloads: 412, citations: 3,
    abstract: 'Rising soil and water salinity threatens dry-season rice in Bangladesh\'s south-west coast. We monitored electrical conductivity (EC) of soil and irrigation water across 48 farmer fields in three upazilas of Khulna district from 2021 to 2025 and recorded Boro rice yields at harvest. Mean soil EC at transplanting rose from 4.1 to 5.6 dS/m over the five seasons. Each 1 dS/m increase in soil EC above 4 dS/m was associated with a 9.8% fall in grain yield (95% CI 7.9–11.6%). Fields that used salt-tolerant varieties lost 41% less yield at the same salinity, and fields irrigated from pond-stored rainwater kept EC below 4 dS/m in four of five seasons. We conclude that variety choice and freshwater storage together can protect most Boro yields at current salinity levels, but not at the trend projected for 2030 without wider changes to the cropping calendar.',
    body: [
      ['Introduction', 'Boro rice, grown in the dry season under irrigation, provides more than half of Bangladesh\'s rice output. In the south-west coast it depends on river and groundwater that turn saline as the dry season advances. Farmers report falling yields, but few studies have followed the same fields over several seasons.', 'This study asks how much yield is lost as salinity rises in farmers\' own fields, and which practices already in use reduce those losses.'],
      ['Materials and methods', 'We selected 48 fields across Dacope, Batiaghata and Paikgachha upazilas, stratified by distance from the nearest tidal river. Soil EC was measured with a calibrated probe at transplanting, tillering and flowering; irrigation water EC was measured weekly. Yields were taken from three 5 m² crop cuts per field. We fitted a mixed-effects model with field as a random effect and season, variety type and water source as fixed effects.'],
      ['Results', 'Soil EC at transplanting increased in every upazila over the study period, fastest in Dacope. Yield loss began above 4 dS/m and was close to linear up to 8 dS/m. Salt-tolerant varieties reduced the slope of the loss by 41%. Pond-stored rainwater was the only water source that kept irrigation EC below 2 dS/m through flowering.'],
      ['Discussion', 'Our field-level loss rate is close to the values reported from controlled trials, which suggests those trials transfer well to farmers\' fields. The protective effect of stored rainwater was larger than expected and points to low-cost pond re-excavation as a priority for local government.'],
      ['Conclusion', 'At current salinity levels, combining tolerant varieties with stored freshwater protects most Boro yields in coastal Khulna. If the observed trend continues, shifting transplanting earlier by two to three weeks will also be needed.']
    ],
    references: [
      'IPCC (2021). Climate Change 2021: The Physical Science Basis. Cambridge University Press.',
      'Rahman, F., & Hossain, M. (2026). Mapping dry-season salinity in the south-west coastal zone. JoulesLabs Journal of Environment and Development, 1(1), 14–29. https://doi.org/10.5555/jljed-2026-0102',
      'Ahmed, T., Jahan, N., & Karim, S. (2025). Farmer-managed ponds and dry-season irrigation in Khulna. Journal of Delta Agriculture, 8(2), 55–71.',
      'Chowdhury, R. (2024). Salt-tolerant rice adoption in coastal Bangladesh: a household survey. Asian Journal of Agricultural Economics, 19(4), 301–318.',
      'Siddique, R. K. (2023). Tidal river management and soil salinity. Delta Water Review, 5(1), 1–20.'
    ]
  },
  {
    id: 'jljed-2026-0202', issue: 'v1n2', section: 'Research Articles', pages: '119–136',
    title: 'Household adaptation to riverbank erosion along the Jamuna: evidence from 640 households',
    authors: [
      { name: 'Md. Rakibul Hasan', aff: 1, corresponding: true },
      { name: 'Sabrina Akter', aff: 1 },
      { name: 'Jonathan Hale', aff: 2, orcid: '0000-0002-1825-0097' }
    ],
    affiliations: ['Department of Geography and Environment, Northern Delta University, Khulna, Bangladesh', 'School of Development Studies, Midlands Institute of Social Research, United Kingdom'],
    received: '2 June 2026', accepted: '21 September 2026', published: '15 December 2026',
    keywords: ['riverbank erosion', 'displacement', 'adaptation', 'Jamuna', 'livelihoods'],
    views: 978, downloads: 301, citations: 1,
    abstract: 'Riverbank erosion displaces thousands of households along the Jamuna every year, yet little is known about how households prepare before they lose land. We surveyed 640 households in Sirajganj and Bogura in early 2026, 38% of whom had been displaced at least once. Households with a member in salaried work were twice as likely to have moved assets in advance of erosion. Access to early warning from local volunteers reduced the share of households that lost livestock from 46% to 22%. Displaced households took a median of 3.5 years to recover pre-displacement income. We recommend linking erosion forecasts to union-level volunteer networks and to short-term cash support.',
    body: [
      ['Introduction', 'The Jamuna is one of the most mobile large rivers in the world, and erosion along its banks is a recurrent cause of internal displacement in Bangladesh.'],
      ['Methods', 'We drew a stratified random sample of 640 households from 24 villages within 2 km of the active bank and used a structured questionnaire on assets, displacement history, warnings received and recovery.'],
      ['Results', 'Advance asset movement, livestock loss and income recovery all differed sharply by access to warnings and by household income sources.'],
      ['Discussion', 'Forecasts already exist at seasonal scale; the gap is in getting them to households in time and in a form they trust.']
    ],
    references: ['Hale, J. (2024). Displacement and recovery in South Asian floodplains. Development and Change Review, 12(3), 201–226.', 'Hasan, M. R. (2025). Volunteer networks in disaster warning. Bangladesh Disaster Studies, 4(1), 33–49.']
  },
  {
    id: 'jljed-2026-0203', issue: 'v1n2', section: 'Research Articles', pages: '137–150',
    title: 'Low-cost IoT sensors for arsenic screening in shallow tube wells',
    authors: [
      { name: 'Arif Hossain', aff: 1, corresponding: true },
      { name: 'Mei Lin Tan', aff: 2, orcid: '0000-0002-1825-0097' },
      { name: 'Shahriar Kabir', aff: 1 }
    ],
    affiliations: ['Department of Electrical and Electronic Engineering, Padma Institute of Technology, Dhaka, Bangladesh', 'Centre for Water Technology, Straits Polytechnic University, Singapore'],
    received: '28 May 2026', accepted: '14 September 2026', published: '15 December 2026',
    keywords: ['arsenic', 'groundwater', 'sensors', 'Internet of Things', 'public health'],
    views: 1531, downloads: 588, citations: 4,
    abstract: 'Field kits for arsenic are slow and depend on trained staff. We built a sensor node from off-the-shelf parts costing about USD 38 that reads an electrochemical strip and sends the result over GSM. Tested against laboratory ICP-MS on 212 tube-well samples from Chandpur and Munshiganj, the node classified wells above the national limit of 50 µg/L with 93% sensitivity and 89% specificity. Median time from sampling to a result on the health worker\'s phone was 11 minutes. The design is released under an open hardware licence.',
    body: [['Introduction', 'Millions of people in Bangladesh still drink water from wells above the national arsenic limit.'], ['Design', 'The node combines a potentiostat module, a microcontroller and a GSM modem in a sealed case.'], ['Validation', 'Each of 212 samples was split for field and laboratory measurement.'], ['Conclusion', 'Low-cost connected sensors can make routine screening practical for union health workers.']],
    references: ['Tan, M. L., & Ong, K. (2025). Electrochemical arsenic detection: a review. Water Sensing Letters, 7(2), 88–104.']
  },
  {
    id: 'jljed-2026-0204', issue: 'v1n2', section: 'Research Articles', pages: '151–166',
    title: 'Urban heat islands in Dhaka: land surface temperature trends, 2001–2025',
    authors: [{ name: 'Lamia Chowdhury', aff: 1, corresponding: true }, { name: 'Imran Khan', aff: 1 }],
    affiliations: ['Department of Urban and Regional Planning, Padma Institute of Technology, Dhaka, Bangladesh'],
    received: '9 June 2026', accepted: '30 September 2026', published: '15 December 2026',
    keywords: ['urban heat island', 'remote sensing', 'land surface temperature', 'Dhaka', 'green space'],
    views: 2210, downloads: 640, citations: 6,
    abstract: 'Using 25 years of summer satellite imagery, we mapped land surface temperature across Dhaka\'s 129 wards. The mean daytime surface temperature difference between the hottest and coolest wards widened from 4.2 °C to 6.9 °C. Each 10-point loss in vegetation cover was linked to a 0.8 °C rise in ward surface temperature. Wards that kept water bodies larger than 1 ha were on average 1.6 °C cooler. We identify 17 wards where new parks or restored wetlands would give the largest cooling per hectare.',
    body: [['Introduction', 'Heat is an emerging health risk in Dhaka, one of the most densely built cities in the world.'], ['Data and methods', 'We processed summer scenes from 2001 to 2025 and computed ward-level means.'], ['Results', 'Heat gains followed the loss of vegetation and water bodies.'], ['Implications', 'Protecting remaining wetlands is the cheapest cooling measure available to the city.']],
    references: ['Khan, I. (2024). Green space change in Dhaka. Journal of South Asian Urbanism, 6(1), 12–30.']
  },
  {
    id: 'jljed-2026-0205', issue: 'v1n2', section: 'Review Articles', pages: '167–190',
    title: 'Nature-based solutions for coastal protection in South Asia: a systematic review',
    authors: [{ name: 'Priya Raman', aff: 1, orcid: '0000-0002-1825-0097', corresponding: true }, { name: 'Nusrat Jahan', aff: 2 }],
    affiliations: ['Western Ghats Ecology Institute, Bengaluru, India', 'Department of Soil and Water Science, Northern Delta University, Khulna, Bangladesh'],
    received: '15 April 2026', accepted: '2 September 2026', published: '15 December 2026',
    keywords: ['nature-based solutions', 'mangroves', 'coastal protection', 'systematic review', 'South Asia'],
    views: 1876, downloads: 702, citations: 5,
    abstract: 'We reviewed 94 studies published between 2005 and 2025 on mangroves, salt marshes, oyster reefs and vegetated embankments used for coastal protection in Bangladesh, India, Sri Lanka and Pakistan. Mangrove belts wider than 500 m consistently reduced storm surge height and wave energy, but evidence for other measures was thin and mostly short-term. Only 11 studies reported costs, and only six followed sites for more than five years. We propose a common monitoring protocol for future projects.',
    body: [['Introduction', 'Interest in nature-based coastal protection has grown quickly, but the evidence is scattered.'], ['Methods', 'We followed PRISMA guidance and searched four databases.'], ['Findings', 'Mangroves have the strongest evidence; other measures need long-term study.'], ['Conclusion', 'Funders should require cost and outcome monitoring for at least ten years.']],
    references: ['Raman, P. (2023). Mangrove restoration outcomes in eastern India. Coastal Ecology Asia, 9(3), 140–162.']
  },
  {
    id: 'jljed-2026-0206', issue: 'v1n2', section: 'Short Communications', pages: '191–198',
    title: 'Microplastics in commercially sold hilsa (Tenualosa ilisha): a pilot survey',
    authors: [{ name: 'Sadia Islam', aff: 1, corresponding: true }, { name: 'Ahsan Habib', aff: 1 }],
    affiliations: ['Department of Fisheries and Marine Science, Northern Delta University, Khulna, Bangladesh'],
    received: '20 August 2026', accepted: '18 October 2026', published: '15 December 2026',
    keywords: ['microplastics', 'hilsa', 'food safety', 'fisheries'],
    views: 1102, downloads: 356, citations: 0,
    abstract: 'We examined the gut contents of 60 hilsa bought from six Dhaka and Chandpur markets. Microplastic particles were found in 48 fish (80%), with a mean of 3.4 particles per fish; fibres made up 71% of particles. This pilot result supports a wider survey covering edible tissue and seasonal variation.',
    body: [['Introduction', 'Hilsa is Bangladesh\'s most important food fish.'], ['Methods', 'Gut contents were digested and particles counted under a microscope.'], ['Results and outlook', 'Contamination was common; edible tissue now needs testing.']],
    references: ['Habib, A. (2025). Plastic pollution in the Meghna estuary. Bay of Bengal Marine Journal, 3(2), 70–85.']
  },
  {
    id: 'jljed-2026-0101', issue: 'v1n1', section: 'Editorial', pages: '1–3',
    title: 'Why a new journal for delta environments?',
    authors: [{ name: 'Rezaul Karim Siddique', aff: 1, corresponding: true }],
    affiliations: ['Editor-in-Chief, JoulesLabs Journal of Environment and Development'],
    received: '—', accepted: '—', published: '20 June 2026',
    keywords: ['editorial', 'open access', 'deltas'],
    views: 3120, downloads: 410, citations: 2,
    abstract: 'The Editor-in-Chief introduces the journal, its scope and its commitments: fully open access, double-blind review, fee waivers for authors who need them, and a board drawn from eleven countries.',
    body: [['Editorial', 'Research on delta environments is growing fast, but much of it is published far from the communities it concerns, behind paywalls or in journals with long delays. JLJED aims to change that.']],
    references: []
  },
  {
    id: 'jljed-2026-0102', issue: 'v1n1', section: 'Research Articles', pages: '14–29',
    title: 'Mapping dry-season salinity in the south-west coastal zone',
    authors: [{ name: 'Farzana Rahman', aff: 1, corresponding: true }, { name: 'Mahmud Hossain', aff: 1 }],
    affiliations: ['Coastal Agriculture Research Unit, Padma Institute of Technology, Dhaka, Bangladesh'],
    received: '10 February 2026', accepted: '5 May 2026', published: '20 June 2026',
    keywords: ['salinity', 'mapping', 'GIS', 'coastal zone'],
    views: 2440, downloads: 811, citations: 7,
    abstract: 'We combined 1,150 soil samples with satellite indices to map dry-season soil salinity at 30 m resolution across nine coastal districts. Strongly saline land (above 8 dS/m) covered 18% of cultivated area in March 2026.',
    body: [['Summary', 'A new high-resolution salinity map for the south-west coast.']],
    references: []
  },
  {
    id: 'jljed-2026-0103', issue: 'v1n1', section: 'Research Articles', pages: '30–51',
    title: 'Community-managed sand filters and diarrhoeal disease in coastal unions',
    authors: [{ name: 'Amina Okafor', aff: 1 }, { name: 'Shahana Parvin', aff: 2, corresponding: true }],
    affiliations: ['Lagos Centre for Climate and Health, Nigeria', 'Public Health Unit, Northern Delta University, Khulna, Bangladesh'],
    received: '2 February 2026', accepted: '28 April 2026', published: '20 June 2026',
    keywords: ['drinking water', 'pond sand filter', 'diarrhoea', 'public health'],
    views: 1590, downloads: 498, citations: 4,
    abstract: 'In a matched comparison of 18 unions, households using community-managed pond sand filters reported 31% fewer episodes of childhood diarrhoea over 12 months than households using untreated pond water.',
    body: [['Summary', 'Well-maintained filters cut disease; maintenance funding is the weak point.']],
    references: []
  },
  {
    id: 'jljed-2026-0104', issue: 'v1n1', section: 'Research Articles', pages: '52–77',
    title: 'Cyclone shelter use during Cyclone Remal: who stayed home and why',
    authors: [{ name: 'Tahmina Sultana', aff: 1, corresponding: true }, { name: 'Daniel Brooks', aff: 2 }],
    affiliations: ['Institute of Disaster Management, Northern Delta University, Khulna, Bangladesh', 'Department of Geography, Midlands Institute of Social Research, United Kingdom'],
    received: '15 January 2026', accepted: '20 April 2026', published: '20 June 2026',
    keywords: ['cyclones', 'evacuation', 'shelters', 'gender'],
    views: 1903, downloads: 560, citations: 3,
    abstract: 'Interviews with 420 households in Patuakhali and Barguna show that distance, fear of theft and lack of facilities for women were the main reasons people did not go to shelters.',
    body: [['Summary', 'Shelter design and livestock space matter as much as warnings.']],
    references: []
  },
  {
    id: 'jljed-2026-0105', issue: 'v1n1', section: 'Review Articles', pages: '78–100',
    title: 'Groundwater depletion in the Barind Tract: a review of evidence and policy',
    authors: [{ name: 'Kenji Moriyama', aff: 1 }, { name: 'Rafiqul Islam', aff: 2, corresponding: true }],
    affiliations: ['Pacific Rim Water Institute, Japan', 'Department of Water Resources, Padma Institute of Technology, Dhaka, Bangladesh'],
    received: '5 January 2026', accepted: '10 April 2026', published: '20 June 2026',
    keywords: ['groundwater', 'irrigation', 'Barind', 'water policy'],
    views: 1388, downloads: 470, citations: 2,
    abstract: 'We review 30 years of well-level data and policy documents for the Barind Tract and find water tables falling in most monitored wells, with current permits for deep tube wells exceeding estimated recharge.',
    body: [['Summary', 'Irrigation policy must follow recharge limits.']],
    references: []
  }
];

window.BOARD = [
  { role: 'Editor-in-Chief', people: [{ name: 'Prof. Rezaul Karim Siddique', aff: 'Northern Delta University, Bangladesh', field: 'Hydrology and water management' }] },
  { role: 'Managing Editor', people: [{ name: 'Dr. Farhana Yasmin', aff: 'Padma Institute of Technology, Bangladesh', field: 'Environmental policy' }] },
  { role: 'Section Editors', people: [
    { name: 'Dr. Helena Voss', aff: 'Institute for Coastal Systems, Germany', field: 'Coastal processes' },
    { name: 'Dr. Kenji Moriyama', aff: 'Pacific Rim Water Institute, Japan', field: 'Groundwater' },
    { name: 'Dr. Shahana Parvin', aff: 'Northern Delta University, Bangladesh', field: 'Environmental health' }
  ] },
  { role: 'Editorial Board', people: [
    { name: 'Dr. Amina Okafor', aff: 'Lagos Centre for Climate and Health, Nigeria', field: 'Climate and health' },
    { name: 'Dr. Sunita Rao', aff: 'Western Ghats Ecology Institute, India', field: 'Ecology' },
    { name: 'Dr. Luis Ortega', aff: 'Andes Environmental Research Center, Chile', field: 'Glacier-fed river basins' },
    { name: 'Dr. Daniel Brooks', aff: 'Midlands Institute of Social Research, United Kingdom', field: 'Disaster geography' },
    { name: 'Dr. Mei Lin Tan', aff: 'Straits Polytechnic University, Singapore', field: 'Water technology' },
    { name: 'Dr. Nguyen Thi Hoa', aff: 'Mekong Delta Research Institute, Viet Nam', field: 'Delta agriculture' },
    { name: 'Dr. Omar Siddiqui', aff: 'Indus Basin Studies Centre, Pakistan', field: 'Irrigation systems' },
    { name: 'Dr. Grace Mwangi', aff: 'Lake Basin Environment Institute, Kenya', field: 'Freshwater ecology' }
  ] }
];

window.ANNOUNCEMENTS = [
  { date: '15 December 2026', title: 'Volume 1, Issue 2 is published', text: 'Six articles on salinity, erosion, arsenic, urban heat, coastal protection and microplastics.' },
  { date: '1 December 2026', title: 'Call for papers: special issue on climate migration', text: 'Guest editors Dr. Daniel Brooks and Dr. Amina Okafor. Submissions close 31 March 2027.' },
  { date: '10 October 2026', title: 'Fee waivers for 2027', text: 'Authors from low-income countries and unfunded early-career researchers can request a full waiver at submission.' }
];

/* ----- Editorial panel data ----- */
window.SUBMISSIONS = [
  { id: 'JLJED-2027-014', title: 'Seasonal flooding and school attendance in haor communities', author: 'Mahbub Rahman', country: 'Bangladesh', section: 'Research Articles', submitted: '14 Dec 2026', stage: 'Submission', status: 'Awaiting desk review', editor: '—', due: '17 Dec 2026', round: 1, similarity: '9%' },
  { id: 'JLJED-2027-013', title: 'Solar irrigation pumps and farm incomes in northern Bangladesh', author: 'Rumana Afroz', country: 'Bangladesh', section: 'Research Articles', submitted: '11 Dec 2026', stage: 'Submission', status: 'Plagiarism check', editor: 'Farhana Yasmin', due: '18 Dec 2026', round: 1, similarity: '—' },
  { id: 'JLJED-2027-011', title: 'Brick kilns and particulate air pollution in peri-urban Dhaka', author: 'Kamrul Hasan', country: 'Bangladesh', section: 'Research Articles', submitted: '28 Nov 2026', stage: 'Review', status: '2 of 3 reviews in', editor: 'Shahana Parvin', due: '22 Dec 2026', round: 1, similarity: '6%' },
  { id: 'JLJED-2027-010', title: 'Mangrove carbon stocks in the Sundarbans buffer zone', author: 'Ananya Ghosh', country: 'India', section: 'Research Articles', submitted: '20 Nov 2026', stage: 'Review', status: 'Reviewers invited', editor: 'Helena Voss', due: '30 Dec 2026', round: 1, similarity: '12%' },
  { id: 'JLJED-2027-009', title: 'Women\'s water collection time after deep tube well installation', author: 'Ishrat Jahan', country: 'Bangladesh', section: 'Short Communications', submitted: '6 Nov 2026', stage: 'Review', status: 'Revisions requested (minor)', editor: 'Shahana Parvin', due: '5 Jan 2027', round: 2, similarity: '4%' },
  { id: 'JLJED-2027-007', title: 'River sand mining and bank stability on the Teesta', author: 'Pradeep Thapa', country: 'Nepal', section: 'Research Articles', submitted: '19 Oct 2026', stage: 'Copyediting', status: 'Copyediting in progress', editor: 'Kenji Moriyama', due: '28 Dec 2026', round: 2, similarity: '7%' },
  { id: 'JLJED-2027-005', title: 'Flood insurance pilots in the Mekong and Ganges deltas: a comparison', author: 'Nguyen Van Minh', country: 'Viet Nam', section: 'Review Articles', submitted: '2 Oct 2026', stage: 'Production', status: 'Galleys ready for proof', editor: 'Helena Voss', due: '20 Dec 2026', round: 2, similarity: '10%' },
  { id: 'JLJED-2027-004', title: 'Heat stress among garment workers in Gazipur', author: 'Taslima Begum', country: 'Bangladesh', section: 'Research Articles', submitted: '25 Sep 2026', stage: 'Production', status: 'Scheduled for Vol 2, Issue 1', editor: 'Shahana Parvin', due: '15 Jun 2027', round: 3, similarity: '5%' },
  { id: 'JLJED-2027-003', title: 'Arsenic in rice grain irrigated with contaminated groundwater', author: 'Li Wei', country: 'China', section: 'Research Articles', submitted: '18 Sep 2026', stage: 'Declined', status: 'Declined after review', editor: 'Kenji Moriyama', due: '—', round: 1, similarity: '22%' }
];

window.REVIEWERS = [
  { name: 'Dr. Sunita Rao', expertise: 'Ecology, mangroves', active: 1, completed: 6, avgDays: 18 },
  { name: 'Dr. Grace Mwangi', expertise: 'Freshwater ecology', active: 0, completed: 4, avgDays: 21 },
  { name: 'Dr. Omar Siddiqui', expertise: 'Irrigation, groundwater', active: 2, completed: 5, avgDays: 25 },
  { name: 'Dr. Nguyen Thi Hoa', expertise: 'Delta agriculture, salinity', active: 1, completed: 7, avgDays: 16 },
  { name: 'Dr. Luis Ortega', expertise: 'River basins, hydrology', active: 0, completed: 3, avgDays: 19 }
];

window.USERS = [
  { name: 'Rezaul Karim Siddique', email: 'r.siddique@jljed.example', roles: ['Editor-in-Chief'], country: 'Bangladesh', lastActive: 'Today' },
  { name: 'Farhana Yasmin', email: 'f.yasmin@jljed.example', roles: ['Managing Editor', 'Journal Manager'], country: 'Bangladesh', lastActive: 'Today' },
  { name: 'Helena Voss', email: 'h.voss@example.org', roles: ['Section Editor'], country: 'Germany', lastActive: 'Yesterday' },
  { name: 'Shahana Parvin', email: 's.parvin@example.org', roles: ['Section Editor', 'Reviewer'], country: 'Bangladesh', lastActive: 'Today' },
  { name: 'Kenji Moriyama', email: 'k.moriyama@example.org', roles: ['Section Editor'], country: 'Japan', lastActive: '3 days ago' },
  { name: 'Sunita Rao', email: 's.rao@example.org', roles: ['Reviewer'], country: 'India', lastActive: '2 days ago' },
  { name: 'Nguyen Thi Hoa', email: 'n.hoa@example.org', roles: ['Reviewer'], country: 'Viet Nam', lastActive: 'Last week' },
  { name: 'Ishrat Jahan', email: 'ishrat.j@example.org', roles: ['Author'], country: 'Bangladesh', lastActive: 'Yesterday' },
  { name: 'Ananya Ghosh', email: 'a.ghosh@example.org', roles: ['Author'], country: 'India', lastActive: '4 days ago' },
  { name: 'Nasima Akter', email: 'n.akter@jljed.example', roles: ['Copyeditor', 'Layout Editor'], country: 'Bangladesh', lastActive: 'Today' }
];

window.INVOICES = [
  { id: 'INV-2026-031', article: 'JLJED-2027-007', author: 'Pradeep Thapa', amount: 'USD 150', method: 'PayPal', status: 'Paid', date: '9 Dec 2026' },
  { id: 'INV-2026-030', article: 'JLJED-2027-005', author: 'Nguyen Van Minh', amount: 'USD 150', method: 'SSLCommerz (card)', status: 'Paid', date: '2 Dec 2026' },
  { id: 'INV-2026-029', article: 'JLJED-2027-004', author: 'Taslima Begum', amount: 'BDT 12,000', method: 'Bank transfer', status: 'Proof uploaded', date: '30 Nov 2026' },
  { id: 'INV-2026-028', article: 'JLJED-2026-0206', author: 'Sadia Islam', amount: 'BDT 12,000', method: 'bKash', status: 'Paid', date: '22 Oct 2026' },
  { id: 'INV-2026-027', article: 'JLJED-2026-0203', author: 'Arif Hossain', amount: 'BDT 0', method: 'Waiver (early-career, unfunded)', status: 'Waived', date: '16 Sep 2026' },
  { id: 'INV-2026-026', article: 'JLJED-2026-0205', author: 'Priya Raman', amount: 'USD 150', method: 'PayPal', status: 'Awaiting payment', date: '4 Sep 2026' }
];
