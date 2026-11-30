import harvestImage from '../assets/images/Harvest.png'
import massImage from '../assets/images/mass announcement.png'
import societiesImage from '../assets/images/societies.jpg'
import galleryImage1 from '../assets/images/gallery/gallery-1.jpg'
import galleryImage2 from '../assets/images/gallery/gallery-2.jpg'
import galleryImage3 from '../assets/images/gallery/gallery-3.jpg'
import galleryImage4 from '../assets/images/gallery/gallery-4.jpg'
import galleryImage5 from '../assets/images/gallery/gallery-5.png'
import galleryImage6 from '../assets/images/gallery/gallery-6.png'

// Provisional shape. Will be replaced by API data. Names may change when the backend contract is finalized.
export const churchInfo = {
  name: 'St Joseph Catholic Church',
  header_tagline: 'Gowon Estate · SMA Parish',
  footer_tagline: 'Gowon Estate · SMA Parish · Lagos Archdiocese',
  tagline: 'Gowon Estate · SMA Parish · Lagos Archdiocese',
  address: '4th Avenue, 412 Road, Idimu, Lagos 102213, Lagos, Nigeria',
  // TODO(parish): the parish phone number will be added later by the developer
  phone: '',
  // TODO(parish): international format, digits only, no + and no leading 0 (e.g. 234...). Until set, the WhatsApp button is hidden
  whatsapp_number: '',
  // TODO(parish): three conflicting versions exist; confirm with the parish
  office_hours: 'Weekdays, 9:00am – 3:00pm',
  email: 'media.stjosephgowonestate@gmail.com',
  social_links: [
    { key: 'youtube', label: 'YouTube', handle: '@stjosephcatholicgowonestate', url: 'https://www.youtube.com/@stjosephcatholicgowonestate' },
    { key: 'instagram', label: 'Instagram', handle: '@stjosephgowonestate', url: 'https://www.instagram.com/stjosephgowonestate/' },
    { key: 'facebook', label: 'Facebook', handle: '@stjosephgowonestate', url: 'https://www.facebook.com/stjosephgowonestate' },
    { key: 'tiktok', label: 'TikTok', handle: '@stjosephgowonestate', url: 'https://www.tiktok.com/@stjosephgowonestate' },
  ],
} 

// Demo data. Will be replaced by the gallery API. image will become a full URL string.
export const galleryPreview = [
  { id: 'gallery-1', title: 'Parish celebration', image: galleryImage1, alt_text: 'Parish celebration' },
  { id: 'gallery-2', title: 'Procession', image: galleryImage2, alt_text: 'Procession' },
  { id: 'gallery-3', title: 'Community gathering', image: galleryImage3, alt_text: 'Community gathering' },
  { id: 'gallery-4', title: 'Church celebration', image: galleryImage4, alt_text: 'Church celebration' },
  { id: 'gallery-5', title: 'Parish event', image: galleryImage5, alt_text: 'Parish event' },
  { id: 'gallery-6', title: 'Community event', image: galleryImage6, alt_text: 'Community event' },
]

export const aboutHero = {
  eyebrow: 'ABOUT OUR CHURCH', title: 'Our Church Family',
  subtitle: 'St. Joseph Catholic Church is more than a building; we are a family of faith, united in Christ, guided by the Church and committed to spreading His love in our community.',
  quote_text: 'For where two or three are gathered in my name, there am I among them.', quote_source: 'Matthew 18:20',
}
export const clergyIntro = 'Our parish is guided by the leadership of our priests, who shepherd us in faith, hope and love.'
export const parishGlance = { founded_year: '1965', patron_saint: 'St. Joseph', archdiocese: 'Lagos Archdiocese' }
// Will come from the Society model in the backend.
export const societyDirectory = {
  CWO: { short_name: 'CWO', full_name: 'Catholic Women Organisation' },
  CMO: { short_name: 'CMO', full_name: 'Catholic Men Organisation' },
  CYON: { short_name: 'CYON', full_name: 'Catholic Youth Organisation of Nigeria' },
}
export const liturgicalBanner = { heading: 'Liturgical Calendar', text: 'The liturgical calendar guides our prayer, celebrates the life of Christ and helps us live the seasons of the Church year.' }
export const scriptureCycleText = 'We follow the three-year cycle (A, B, C) of Sunday readings.'
export const closingQuote = { text: 'One Lord, One Faith, One Baptism.', source: 'Ephesians 4:5' }

export const massSchedule = {
  sunday_masses: [
    { label: 'First Mass', time: '6:30 AM' },
    { label: 'Second Mass', time: '9:00 AM' },
    { label: 'Evening Mass', time: '6:00 PM' },
    { label: "Children's Mass", time: '9:30 AM - 11:00 AM' },
  ],
  weekday_masses: [
    { label: 'Monday - Friday (Morning)', time: '6:30 AM' },
    { label: 'Tuesday - Friday (Evening)', time: '6:00 PM' },
    { label: 'Saturday', time: '7:00 AM' },
  ],
  office_hours: {
    days: 'Monday - Thursday',
    time: '9:00 AM - 1:00 PM',
  },
}

// Display rows for now. Later they are produced from the /schedule/ API by a mapper; the components must not care where the rows come from.
export const liturgy_mass_rows = [
    { id: 1, label: 'Sunday — First Mass', value: '6:30 AM', category: 'mass' },
    { id: 2, label: 'Sunday — Second Mass', value: '9:00 AM', category: 'mass' },
    { id: 3, label: 'Sunday — Evening Mass', value: '6:00 PM', category: 'mass' },
    { id: 4, label: 'Monday – Friday', value: '6:30 AM', category: 'mass' },
    { id: 5, label: 'Saturday', value: '7:00 AM', category: 'mass' },
    { id: 6, label: 'Confessions', value: 'Before every Mass', category: 'confession' },
]

export const liturgy_adoration_rows = [
  { id: 1, label: 'Exposition', value: 'After the 6:30 AM Mass' },
  { id: 2, label: 'Benediction', value: '5:00 PM' },
  { id: 3, label: 'Confessions available', value: 'Throughout the day' },
]

export const outstation = {
  eyebrow: 'Outstation',
  name: 'Our Lady Queen of Peace',
  text: 'Cele Street, Abule-Oki, Iyana Ipaja — a mission community served by the parish of St Joseph, extending the sacraments to families in the wider area.',
  mass_rows: [
    { id: 1, label: 'Sunday — First Mass', value: '6:00 AM' },
    { id: 2, label: 'Sunday — Second Mass', value: '8:00 AM' },
  ],
  // TODO(parish): outstation weekday Mass time | ask: parish priest
  weekday_row: { id: 3, label: 'Weekday Mass', value: 'To be announced' },
}

// Generated from the approved design-reference society table.
// TODO(parish): meeting times and venues for 41 of 42 societies | ask: church leader
export const societies = [
  {"id":1,"name":"Legion of Mary","meeting_time":"Saturdays, 5:00 PM · Sundays, after 6:30 AM Mass","venue":"Parish Hall"},
  {"id":2,"name":"Catholic Women Organisation (CWO)","meeting_time":"","venue":""},
  {"id":3,"name":"Catholic Men Organisation (CMO)","meeting_time":"","venue":""},
  {"id":4,"name":"Catholic Youth Organisation of Nigeria (CYON)","meeting_time":"","venue":""},
  {"id":5,"name":"Parish Choir","meeting_time":"","venue":""},
  {"id":6,"name":"Altar Servers’ Guild","meeting_time":"","venue":""},
  {"id":7,"name":"Board of Church Warden","meeting_time":"","venue":""},
  {"id":8,"name":"Guild of Catechists","meeting_time":"","venue":""},
  {"id":9,"name":"St. Vincent de Paul Society","meeting_time":"","venue":""},
  {"id":10,"name":"Block Rosary Crusade","meeting_time":"","venue":""},
  {"id":11,"name":"Catholic Charismatic Renewal","meeting_time":"","venue":""},
  {"id":12,"name":"Sacred Heart Association","meeting_time":"","venue":""},
  {"id":13,"name":"Divine Mercy Prayer Group","meeting_time":"","venue":""},
  {"id":14,"name":"Knights of St. John International","meeting_time":"","venue":""},
  {"id":15,"name":"Ladies Auxiliary (Knights of St. John)","meeting_time":"","venue":""},
  {"id":16,"name":"Apostleship of Prayer","meeting_time":"","venue":""},
  {"id":17,"name":"Sacred Heart Confraternity","meeting_time":"","venue":""},
  {"id":18,"name":"St. Anthony’s Guild","meeting_time":"","venue":""},
  {"id":19,"name":"St. Jude Thaddeus Prayer Group","meeting_time":"","venue":""},
  {"id":20,"name":"Our Lady of Perpetual Help Devotees","meeting_time":"","venue":""},
  {"id":21,"name":"Family and Human Life Committee (FAHOL)","meeting_time":"","venue":""},
  {"id":22,"name":"Justice, Development and Peace/Caritas (JDPC)","meeting_time":"","venue":""},
  {"id":23,"name":"Pontifical Missionary Childhood","meeting_time":"","venue":""},
  {"id":24,"name":"Bible Study Group","meeting_time":"","venue":""},
  {"id":25,"name":"Couples for Christ","meeting_time":"","venue":""},
  {"id":26,"name":"Marriage Encounter","meeting_time":"","venue":""},
  {"id":27,"name":"Prison Ministry","meeting_time":"","venue":""},
  {"id":28,"name":"Sick & Hospital Visitation Ministry","meeting_time":"","venue":""},
  {"id":29,"name":"Youth Choir","meeting_time":"","venue":""},
  {"id":30,"name":"Holy Family Society","meeting_time":"","venue":""},
  {"id":31,"name":"St Michael Society","meeting_time":"","venue":""},
  {"id":32,"name":"St John de Baptist","meeting_time":"","venue":""},
  {"id":33,"name":"St Patrick","meeting_time":"","venue":""},
  {"id":34,"name":"Small Christian Community Leaders","meeting_time":"","venue":""},
  {"id":35,"name":"Women of Divine Love","meeting_time":"","venue":""},
  {"id":36,"name":"Vocations Promotion Committee","meeting_time":"","venue":""},
  {"id":37,"name":"Welfare Committee","meeting_time":"","venue":""},
  {"id":38,"name":"Extraordinary Ministers of Holy Communion","meeting_time":"","venue":""},
  {"id":39,"name":"Missionary Childhood Association (MCA)","meeting_time":"","venue":""},
  {"id":40,"name":"Serra Club","meeting_time":"","venue":""},
  {"id":41,"name":"SMA Support Group","meeting_time":"","venue":""},
  {"id":42,"name":"St Francis","meeting_time":"","venue":""},
]

// TODO(parish): Harvest 2027 Thanksgiving Mass date and Geopolitical Day date | ask: church leader
export const harvest_rows = [
  { id: 1, label: 'Harvest 2027 · Thanksgiving Mass', value: 'Coming soon' },
  { id: 2, label: 'Geopolitical Day', value: 'To be announced' },
]

// TODO(parish): Holy Childhood meeting time; confirm Children's Mass Sunday 9:00 AM equals the Second Mass time | ask: parish priest
export const children_mass_rows = [
  { id: 1, label: "Children's Mass & Liturgy", value: 'Sunday, 9:00 AM' },
  { id: 2, label: 'Holy Childhood Association Meeting', value: 'To be announced' },
]

// Provides the approved Home hero copy.
export const home_hero = {
  eyebrow: 'Archdiocese of Lagos · Ipaja Deanery',
  title_lead: 'Welcome to',
  title_accent: 'St Joseph',
  title_tail: 'Catholic Church',
  location: 'Gowon Estate, Ipaja, Lagos',
  location_emphasis: 'a Parish of the Society of African Missions (SMA)',
}

function toTimeField(displayTime) {
  const [clock, period] = displayTime.split(' ')
  const [hourText, minute] = clock.split(':')
  const hour = Number(hourText)
  const hour24 = period === 'PM' ? (hour % 12) + 12 : hour % 12
  return `${String(hour24).padStart(2, '0')}:${minute}`
}

// Derives the Home hero times from the existing Sunday schedule.
export const sunday_mass_times = massSchedule.sunday_masses
  .filter(({ label }) => ['First Mass', 'Second Mass', 'Evening Mass'].includes(label))
  .map(({ time }) => toTimeField(time))

// Will be calculated from the real time later.
export const massToday = {
  date_label: 'Today, Sunday',
  time: massSchedule.sunday_masses[0].time,
  status: 'Live',
  location: 'Main Church',
}

export const infoBarItems = [
  {
    id: 1,
    title: 'Mass Times',
    text: `Sunday: ${massSchedule.sunday_masses
      .filter((mass) => ['First Mass', 'Second Mass', 'Evening Mass'].includes(mass.label))
      .map((mass) => mass.time)
      .join(', ')}. Weekday: ${massSchedule.weekday_masses[0].time}`,
    link_label: 'View schedule',
    link_url: '/mass-sacraments',
    icon: 'calendar',
  },
  {
    id: 2,
    title: 'Church Location',
    text: churchInfo.address,
    link_label: 'Get directions',
    link_url: '/contact',
    icon: 'map',
  },
  {
    id: 3,
    title: 'Opening Hours',
    text: 'Church opens daily from 6:00 AM to 7:00 PM',
    link_label: 'Plan a visit',
    link_url: '/contact',
    icon: 'clock',
  },
  {
    id: 4,
    title: 'Contact Us',
    text: `${churchInfo.phone} • ${churchInfo.email}`,
    link_label: 'Send message',
    link_url: '/contact',
    icon: 'phone',
  },
]

export const sacramentsList = [
  {
    id: 1,
    slug: 'adoration',
    name: 'Chapel of Adoration',
    schedule: [
      { label: 'Exposition', text: 'Monday - Friday 7:15 AM - 9:00 PM' },
      { label: 'Benediction', text: 'Thursday 5:30 PM' },
    ],
  },
  {
    id: 2,
    slug: 'communion-sick',
    name: 'Communion for the Sick / Aged',
    schedule: [{ text: 'Every Thursday - Friday 9:00 AM - 1:00 PM' }],
  },
  { id: 3, slug: 'confession', name: 'Confession', schedule: [{ text: 'Saturday 5:00 PM - 7:00 PM' }] },
  { id: 4, slug: 'catechism', name: 'Catechism', schedule: [{ text: 'Saturday & Sunday 4:00 PM - 6:00 PM' }] },
  { id: 5, slug: 'rica', name: 'R.I.C.A', schedule: [{ text: 'Saturday & Sunday 4:00 PM' }] },
  {
    id: 6,
    slug: 'infant-baptism',
    name: 'Infant Baptism & Pre-Baptism Preparation',
    schedule: [{ text: '1st & 2nd Saturday of the month 4:00 PM' }],
  },
  { id: 7, slug: 'baptism', name: 'Baptism', schedule: [{ text: 'Last Saturday of the month 11:00 AM' }] },
  { id: 8, slug: 'bible-study', name: 'Bible Study Class', schedule: [{ text: 'Wednesday 7:15 PM' }] },
  {
    id: 9,
    slug: 'marriage-classes',
    name: 'Marriage Classes',
    schedule: [{ text: 'Every Sunday 4:00 PM - 6:00 PM' }],
  },
  { id: 10, slug: 'library', name: 'Library', schedule: [{ text: 'Monday - Friday 9:00 AM - 2:00 PM' }] },
]

export const newsList = [
  {
    id: 1,
    title: 'Annual Harvest Thanksgiving Celebration',
    excerpt:
      'Join the parish community for a joyful harvest thanksgiving with prayers, offerings and fellowship after Mass.',
    category: 'Parish Life',
    image: harvestImage,
    published_date: 'Oct 20, 2026',
  },
  {
    id: 2,
    title: 'Updated Weekday Mass Announcement',
    excerpt:
      'Please note the latest weekday Mass schedule and parish office hours for the coming pastoral season.',
    category: 'Announcement',
    image: massImage,
    published_date: 'Oct 18, 2026',
  },
  {
    id: 3,
    title: 'Societies Welcome New Members',
    excerpt:
      'Our parish societies invite parishioners to share their gifts through prayer, service, formation and community.',
    category: 'Community',
    image: societiesImage,
    published_date: 'Oct 12, 2026',
  },
]

export const eventsList = [
  {
    id: 1,
    title: 'Parish Harvest Bazaar',
    event_date: '2026-11-01',
    month: 'Nov',
    day: '01',
    start_time: '10:00 AM',
    end_time: '2:00 PM',
    location: 'Parish Hall',
  },
  {
    id: 2,
    title: 'Youth Fellowship Evening',
    event_date: '2026-11-08',
    month: 'Nov',
    day: '08',
    start_time: '5:00 PM',
    end_time: '7:00 PM',
    location: 'Community Centre',
  },
  {
    id: 3,
    title: 'Advent Choir Rehearsal',
    event_date: '2026-11-15',
    month: 'Nov',
    day: '15',
    start_time: '4:30 PM',
    end_time: '6:30 PM',
    location: 'Main Church',
  },
]

// TODO(parish): confirm event reaction counts or live-count behavior | ask: church leader
// Placeholder only; real counts come from the API after Member Login exists.
export const mockReactionCounts = { like: 842, love: 421, pray: 372 }

export const societiesList = [
  {
    id: 1,
    name: 'Catholic Women Organisation',
    tags: ['Prayer', 'Service', 'Family'],
    meeting_day_time: 'Sundays after 8:30 AM Mass',
    icon: 'heart',
  },
  {
    id: 2,
    name: 'Catholic Men Organisation',
    tags: ['Faith', 'Leadership', 'Charity'],
    meeting_day_time: '2nd Saturday, 5:00 PM',
    icon: 'shield',
  },
  {
    id: 3,
    name: 'Legion of Mary',
    tags: ['Rosary', 'Visitations', 'Mission'],
    meeting_day_time: 'Wednesdays, 6:00 PM',
    icon: 'star',
  },
  {
    id: 4,
    name: 'Parish Youth Society',
    tags: ['Worship', 'Growth', 'Friendship'],
    meeting_day_time: 'Fridays, 5:30 PM',
    icon: 'users',
  },
]
