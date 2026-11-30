// Helper to create a clean offline-safe SVG image as a Data URI
// This ensures sample items and items without a photo always render properly.
export function createPlaceholderImage(label, bgColor = '#dbeafe', textColor = '#1d4ed8') {
  const safeLabel = String(label || 'Item').slice(0, 26);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <rect width="600" height="400" fill="${bgColor}" />
      <rect x="32" y="32" width="536" height="336" rx="20" fill="#ffffff" fill-opacity="0.72" />
      <circle cx="300" cy="155" r="46" fill="${bgColor}" />
      <path d="M282 155h36M300 137v36" stroke="${textColor}" stroke-width="6" stroke-linecap="round" />
      <text x="300" y="255" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#1e293b">${safeLabel}</text>
      <text x="300" y="292" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" fill="#475569">CampusFind Item Preview</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Initial sample items loaded only once when LocalStorage is empty/uninitialized
export const SAMPLE_ITEMS = [
  {
    id: 'sample-1',
    name: 'College ID Card (B.Tech CSE)',
    category: 'ID Cards',
    status: 'lost',
    isReturned: false,
    description:
      'Blue lanyard with student ID card for 3rd Year Computer Science. Dropped near the reading room.',
    location: 'Central Library, 2nd Floor',
    date: '2026-11-28',
    studentName: 'Aarav Sharma',
    contact: 'aarav.sharma@college.edu',
    image: createPlaceholderImage('College ID Card', '#dbeafe', '#1d4ed8'),
    createdAt: 1795852800000,
  },
  {
    id: 'sample-2',
    name: 'Black Leather Wallet',
    category: 'Accessories',
    status: 'found',
    isReturned: false,
    description:
      'Found a slim black leather wallet on a bench outside the main cafeteria. Contains metro card and receipts.',
    location: 'Student Cafeteria Courtyard',
    date: '2026-11-27',
    studentName: 'Priya Nair',
    contact: '+91 98765 43210',
    image: createPlaceholderImage('Black Leather Wallet', '#e0f2fe', '#0369a1'),
    createdAt: 1795766400000,
  },
  {
    id: 'sample-3',
    name: 'Wireless Earphones (White Case)',
    category: 'Electronics',
    status: 'lost',
    isReturned: false,
    description:
      'White Bluetooth earbuds inside a charging case with a small blue sticker on the back.',
    location: 'Engineering Block B - Room 304',
    date: '2026-11-26',
    studentName: 'Rohan Verma',
    contact: 'rohan.verma@college.edu',
    image: createPlaceholderImage('Wireless Earphones', '#eff6ff', '#2563eb'),
    createdAt: 1795680000000,
  },
  {
    id: 'sample-4',
    name: 'Mathematics Spiral Notebook',
    category: 'Books',
    status: 'found',
    isReturned: false,
    description:
      'Blue spiral-bound notebook labeled "Engineering Mathematics III" left on the front desk.',
    location: 'Lecture Hall Complex - LH 2',
    date: '2026-11-25',
    studentName: 'Sneha Patel',
    contact: 'sneha.patel@college.edu',
    image: createPlaceholderImage('Mathematics Notebook', '#dbeafe', '#1e40af'),
    createdAt: 1795593600000,
  },
  {
    id: 'sample-5',
    name: 'Insulated Steel Water Bottle',
    category: 'Others',
    status: 'lost',
    isReturned: true,
    description:
      'Matte navy blue 750ml steel bottle with a silver cap. Left near the basketball court bleachers.',
    location: 'Sports Complex',
    date: '2026-11-24',
    studentName: 'Kabir Mehta',
    contact: '+91 91234 56789',
    image: createPlaceholderImage('Steel Water Bottle', '#e0e7ff', '#1d4ed8'),
    createdAt: 1795507200000,
  },
];
