/* ============================================================
   FindMe – sample listings (fictional data for demo purposes)
   To use your own photos: put them in the /images folder and
   change the "image" file name for that property below.
   ============================================================ */
const LISTINGS = [
  // ---------------- HOUSES FOR SALE ----------------
  {
    id: 1, type: 'sale', category: 'house',
    title: 'Modern Hillside Villa with Infinity Pool',
    location: 'Budhanilkantha', city: 'Kathmandu',
    price: 85000000, beds: 5, baths: 4, area: 4200, areaUnit: 'sq ft',
    image: 'house-1.png',
    description: 'A stunning contemporary villa on the northern hills of the valley with floor-to-ceiling glass, a heated infinity pool and sweeping views of the Shivapuri range. Designed for families who want privacy without leaving the city.',
    features: ['Infinity pool', 'Mountain view', 'Modular kitchen', 'Solar water', '2 car parking', '24h security'],
    owner: 'Sagar Shrestha', phone: '+977 9800-000-001'
  },
  {
    id: 2, type: 'sale', category: 'house',
    title: 'Spacious Family Home with Garden',
    location: 'Bhaisepati', city: 'Lalitpur',
    price: 32000000, beds: 4, baths: 3, area: 2800, areaUnit: 'sq ft',
    image: 'house-2.jpg',
    description: 'A bright, well-kept family home on a quiet street in Bhaisepati. Large lawn, open living area and a rooftop terrace. Walking distance to schools and the main road.',
    features: ['Private garden', 'Rooftop terrace', 'Wide road access', 'Water tank', 'Parking'],
    owner: 'Anita Maharjan', phone: '+977 9800-000-002'
  },
  {
    id: 3, type: 'sale', category: 'house',
    title: 'Lakeside Retreat House',
    location: 'Lakeside, Baidam', city: 'Pokhara',
    price: 48000000, beds: 4, baths: 4, area: 3100, areaUnit: 'sq ft',
    image: 'house-3.jpg',
    description: 'Wake up to Phewa Lake from your balcony. This two-storey home sits 4 minutes from the lakefront and has been used as a boutique guesthouse, so it also works well as an investment.',
    features: ['Lake view', 'Balcony', 'Fully furnished', 'Business-ready', 'Garden'],
    owner: 'Bishal Gurung', phone: '+977 9800-000-003'
  },
  {
    id: 4, type: 'sale', category: 'house',
    title: 'Traditional Newari Brick House',
    location: 'Suryabinayak', city: 'Bhaktapur',
    price: 26000000, beds: 5, baths: 3, area: 2400, areaUnit: 'sq ft',
    image: 'house-4.jpg',
    description: 'Carved wooden windows, red brick and a sunny courtyard, renovated with modern plumbing and wiring while keeping the heritage character. Close to Bhaktapur Durbar Square.',
    features: ['Heritage design', 'Courtyard', 'Renovated', 'Near Durbar Square'],
    owner: 'Ramesh Bhaila', phone: '+977 9800-000-004'
  },

  // ---------------- APARTMENTS FOR SALE ----------------
  {
    id: 5, type: 'sale', category: 'apartment',
    title: 'Luxury 3BHK Apartment',
    location: 'Lazimpat', city: 'Kathmandu',
    price: 21000000, beds: 3, baths: 3, area: 1650, areaUnit: 'sq ft',
    image: 'apt-1.jpg',
    description: 'Premium 7th-floor apartment in a gated complex with lift, backup power and a clubhouse. Open-plan living and dining, two balconies and city views.',
    features: ['Lift', 'Gym', 'Backup power', 'Covered parking', 'CCTV', 'Balcony'],
    owner: 'Prakash Joshi', phone: '+977 9800-000-005'
  },
  {
    id: 6, type: 'sale', category: 'apartment',
    title: 'Sky View 2BHK Apartment',
    location: 'Jhamsikhel', city: 'Lalitpur',
    price: 13500000, beds: 2, baths: 2, area: 1100, areaUnit: 'sq ft',
    image: 'apt-2.jpg',
    description: 'Walk to cafés, restaurants and Patan Durbar Square. Top-floor unit with a private terrace, wooden flooring and a modern kitchen.',
    features: ['Private terrace', 'Lift', 'Wooden floor', 'Pet friendly', 'Water supply 24h'],
    owner: 'Sunita Tamang', phone: '+977 9800-000-006'
  },
  {
    id: 7, type: 'sale', category: 'apartment',
    title: 'Modern Apartment near Narayani River',
    location: 'Narayangarh', city: 'Bharatpur, Chitwan',
    price: 8500000, beds: 2, baths: 2, area: 980, areaUnit: 'sq ft',
    image: 'apt-3.jpg',
    description: 'Affordable, ready-to-move apartment in the growing heart of Chitwan. Close to the hospital, college and the highway. Bank loan available.',
    features: ['Ready to move', 'Bank loan eligible', 'Parking', 'Near hospital'],
    owner: 'Dipak Pandey', phone: '+977 9800-000-007'
  },

  // ---------------- FOR RENT ----------------
  {
    id: 8, type: 'rent', category: 'apartment',
    title: '2BHK Apartment for Family',
    location: 'New Baneshwor', city: 'Kathmandu',
    price: 38000, beds: 2, baths: 2, area: 1050, areaUnit: 'sq ft',
    image: 'apt-4.jpg',
    description: 'Semi-furnished flat on the 4th floor with attached bathrooms, sunny living room and 24-hour water. Available from next month. Family preferred.',
    features: ['Semi-furnished', 'Lift', 'Parking', 'Family preferred', '24h water'],
    owner: 'Kabita Rai', phone: '+977 9800-000-008'
  },
  {
    id: 9, type: 'rent', category: 'apartment',
    title: 'Furnished 1BHK Studio',
    location: 'Thamel', city: 'Kathmandu',
    price: 28000, beds: 1, baths: 1, area: 620, areaUnit: 'sq ft',
    image: 'apt-5.jpg',
    description: 'Fully furnished studio in the middle of Thamel. Fast Wi-Fi, geyser and kitchenette included. Ideal for working professionals and short-stay expats.',
    features: ['Fully furnished', 'Wi-Fi included', 'Geyser', 'Central location'],
    owner: 'Nabin Karki', phone: '+977 9800-000-009'
  },
  {
    id: 10, type: 'rent', category: 'room',
    title: 'Sunny Single Room with Terrace Access',
    location: 'Kirtipur', city: 'Kathmandu',
    price: 7500, beds: 1, baths: 1, area: 140, areaUnit: 'sq ft',
    image: 'room-1.jpg',
    description: 'Clean, airy single room 10 minutes from Tribhuvan University. Shared kitchen, quiet neighbourhood, friendly landlord living upstairs.',
    features: ['Near TU', 'Shared kitchen', 'Terrace access', 'Wi-Fi'],
    owner: 'Sarita Basnet', phone: '+977 9800-000-010'
  },
  {
    id: 11, type: 'rent', category: 'room',
    title: 'Room with Attached Bathroom',
    location: 'Lakeside, Baidam', city: 'Pokhara',
    price: 12000, beds: 1, baths: 1, area: 180, areaUnit: 'sq ft',
    image: 'room-2.jpg',
    description: 'Comfortable room two minutes from the lake road. Hot water, balcony and a small fridge included. Great for digital nomads and long-stay visitors.',
    features: ['Attached bath', 'Balcony', 'Hot water', 'Fridge', 'Wi-Fi'],
    owner: 'Mina Thapa', phone: '+977 9800-000-011'
  },
  {
    id: 12, type: 'rent', category: 'room',
    title: 'Student Room near Campus',
    location: 'Hattisar', city: 'Dharan',
    price: 6000, beds: 1, baths: 1, area: 130, areaUnit: 'sq ft',
    image: 'room-3.jpg',
    description: 'Budget-friendly room for students near BPKIHS and the main bus park. Water and electricity included, strict no-smoking policy.',
    features: ['Near BPKIHS', 'Water included', 'Electricity included', 'Study table'],
    owner: 'Hari Limbu', phone: '+977 9800-000-012'
  },
  {
    id: 13, type: 'rent', category: 'room',
    title: 'Shared Room for Working Professionals',
    location: 'Putalisadak', city: 'Kathmandu',
    price: 5500, beds: 1, baths: 1, area: 160, areaUnit: 'sq ft',
    image: 'room-4.jpg',
    description: 'One bed available in a clean two-person room with shared bathroom. Close to bus routes, offices and coaching centres. Cleaning twice a week.',
    features: ['Shared room', 'Cleaning included', 'Near bus route', 'Wi-Fi'],
    owner: 'Roshan Dahal', phone: '+977 9800-000-013'
  },
  {
    id: 14, type: 'rent', category: 'apartment',
    title: 'Bright 2BHK near Traffic Chowk',
    location: 'Traffic Chowk', city: 'Butwal',
    price: 22000, beds: 2, baths: 1, area: 900, areaUnit: 'sq ft',
    image: 'apt-6.jpg',
    description: 'Ground-floor flat with a small yard, solid water supply and parking. Walking distance to the market, schools and the bus terminal.',
    features: ['Yard', 'Parking', 'Near market', 'Water supply'],
    owner: 'Gita Sharma', phone: '+977 9800-000-014'
  }
];

const CITIES = [...new Set(LISTINGS.map(l => l.city))].sort();
