
export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  inquiryTopic: string;
  img: string;
  alt: string;
}

export interface WhyChooseUsItem {
  id: string;
  number: string;
  kicker: string;
  title: string;
  description: string;
}

export interface BottleProduct {
  id: string;
  name: string;
  category: 'pet' | 'hdpe' | 'jar';
  categoryLabel: string;
  img: string;
  alt: string;
  capacities: string;
  neckFinish: string;
  resinGrade: string;
  leadTime: string;
  summary: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  img: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
}

export const BRAND_INFO = {
  name: 'A.A. Plastics',
  tagline: 'Delivering quality products and services with excellence and innovation.',
  established: 'Since 2005',
  phone: '+91 8111863109',
  email: 'info@aaplastics.com',
  address:
    'A.A PLASTICS, PIPELINE ROAD, AVANAVANCHERY P.O, ATTINGAL, TRIVANDRUM, KERALA PIN: 695101',
  copyright: `© ${new Date().getFullYear()} AA Plastics. All rights reserved.`,
  designedBy: 'Designed by InspireZest Technologies Pvt Ltd',
};


export const HERO_VIDEO_SRC = '/assets/hero_home_bg.mp4';
export const ABOUT_VIDEO_SRC = '/assets/about_showcase_video.mp4';
export const HERO_POSTER_SRC =
  '/src/assets/images/plastic_blow_molding_line_1796464280044.jpg';

export const HERO_METRICS = [
  { value: '15+', label: 'Years Experience' },
  { value: '500+', label: 'Happy Clients' },
  { value: '1M+', label: 'Products Made' },
  { value: 'Est. 2005', label: 'A.A. Plastics Factory · Kerala' },
];


export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-molding',
    number: '01.',
    title: 'Custom Molding',
    description:
      'Tailored plastic molding solutions for brands with unique requirements — from innovative shapes to premium finishes.',
    inquiryTopic: 'Custom Molding',
    img: '/src/assets/images/plastic_mold_tooling_macro_1796464280508.jpg',
    alt: 'Precision CNC-machined custom plastic blow mold cavities',
  },
  {
    id: 'pet-hdpe-bottling',
    number: '02.',
    title: 'PET & HDPE Bottling',
    description:
      'Manufacturing premium-grade PET and HDPE bottles with superior durability and safety assurance.',
    inquiryTopic: 'PET & HDPE Bottling',
    img: '/src/assets/images/plastic_blow_molding_line_1796464280044.jpg',
    alt: 'Automated PET bottle stretch blow molding machine',
  },
  {
    id: 'better-packing-solution',
    number: '03.',
    title: 'Better Packing Solution',
    description:
      'From concept to delivery — better packing solutions that enhance shelf presence and product protection.',
    inquiryTopic: 'Better Packing Solution',
    img: '/src/assets/images/pet_bottle_conveyor_dark_1796464279557.jpg',
    alt: 'Crystal-clear food-grade bottles on automated conveyor line',
  },
  {
    id: 'virgin-food-grade-resins',
    number: '04.',
    title: 'Virgin Food-Grade Resins',
    description:
      'Molding crystal-clear bottles from 100% virgin food-grade resins for hygiene, clarity, and strength.',
    inquiryTopic: 'Virgin Food-Grade Resins',
    img: '/src/assets/images/sustainable_rpet_preforms_1796619417405.jpg',
    alt: 'Virgin food-grade PET pellets and translucent bottle preforms in stainless hopper',
  },
  {
    id: 'bulk-fulfillment',
    number: '05.',
    title: 'Bulk Order Fulfillment',
    description:
      'High-capacity production facilities to handle large-scale orders with speed and quality.',
    inquiryTopic: 'Bulk Order Fulfillment',
    img: '/src/assets/images/bulk_bottle_dispatch_bay_1796619417504.jpg',
    alt: 'Shrink-wrapped pallets of food-grade PET bottles ready for bulk dispatch',
  },
  {
    id: 'product-innovation',
    number: '06.',
    title: 'Product Innovation',
    description:
      'Our R&D team collaborates with clients to bring unique packaging concepts to life.',
    inquiryTopic: 'Product Innovation',
    img: '/src/assets/images/bottle_precision_qc_lab_1796619418774.jpg',
    alt: 'Digital vernier calipers measuring PET bottle neck tolerance in R&D lab',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'advanced-machinery',
    number: '01.',
    kicker: 'Advanced Machinery',
    title: 'Advanced Machinery',
    description:
      'Cutting-edge equipment ensures high precision manufacturing and faster production cycles.',
  },
  {
    id: 'skilled-workforce',
    number: '02.',
    kicker: 'Skilled Workforce',
    title: 'Expert Team',
    description:
      'Trained professionals committed to delivering flawless products with attention to every detail.',
  },
  {
    id: 'client-success',
    number: '03.',
    kicker: 'Client Success',
    title: 'Client-Centric',
    description:
      'We prioritize client needs and provide tailored solutions with exceptional service quality.',
  },
];

export interface ProductCategoryItem {
  id: 'pet' | 'hdpe' | 'jar';
  number: string;
  title: string;
  subtitle: string;
  description: string;
  img: string;
  alt: string;
}

export const PRODUCT_CATEGORIES: ProductCategoryItem[] = [
  {
    id: 'pet',
    number: '01.',
    title: 'PET Bottles',
    subtitle: 'Crystal-Clear Virgin PET',
    description:
      'Food-grade PET bottles for mineral water, beverages, edible oils, sauces, home care, and personal care packaging.',
    img: '/assets/products/product-04-clear-ribbed-water.jpg',
    alt: 'Clear PET bottles manufactured by A.A. Plastics',
  },
  {
    id: 'hdpe',
    number: '02.',
    title: 'HDPE Bottles',
    subtitle: 'High-Density Opaque Containers',
    description:
      'Durable, chemical-resistant HDPE bottles built for dairy, agro-care, pharmaceuticals, and household liquids.',
    img: '/assets/products/product-03-white-ribbed.jpg',
    alt: 'Opaque white HDPE bottles manufactured by A.A. Plastics',
  },
  {
    id: 'jar',
    number: '03.',
    title: 'PET Jars',
    subtitle: 'Wide-Mouth Food & Storage Jars',
    description:
      'Clarity-rich wide-mouth PET jars engineered for honey, spices, confectionery, dry fruits, and specialty foods.',
    img: '/assets/products/product-13-wide-mouth-ribbed-jar.jpg',
    alt: 'Wide-mouth PET jars manufactured by A.A. Plastics',
  },
];

export const BOTTLE_PRODUCTS: BottleProduct[] = [
  {
    id: 'ergonomic-swirl-contour',
    name: 'Ergonomic Swirl Contour Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-01-swirl-contour.jpg',
    alt: 'Clear Ergonomic Swirl Contour PET Bottle',
    capacities: '500 ml, 750 ml, 1 L',
    neckFinish: '28 mm PCO / Flip-Top',
    resinGrade: 'Virgin Crystal-Clear PET',
    leadTime: '5–7 Business Days',
    summary:
      'Curved ergonomic dishwash and liquid detergent PET bottle with molded swirl grip ribs for effortless pouring.',
  },
  {
    id: 'ergonomic-trigger-spray',
    name: 'Ergonomic Trigger Spray Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-02-trigger-spray.jpg',
    alt: 'Clear Ergonomic Trigger Spray PET Bottle',
    capacities: '500 ml, 750 ml',
    neckFinish: '28/410 Trigger Neck',
    resinGrade: 'Chemical-Resistant Virgin PET',
    leadTime: '5–7 Business Days',
    summary:
      'Contoured finger-grip spray bottle engineered for surface cleaners, sanitizers, glass care, and home care triggers.',
  },
  {
    id: 'opaque-white-ribbed',
    name: 'Opaque White Ribbed Bottle',
    category: 'hdpe',
    categoryLabel: 'HDPE',
    img: '/assets/products/product-03-white-ribbed.jpg',
    alt: 'Opaque White Ribbed HDPE Bottle',
    capacities: '500 ml, 1 L',
    neckFinish: '28 mm / 38 mm Screw Neck',
    resinGrade: 'Food-Grade High-Density PE / Opaque',
    leadTime: '5–7 Business Days',
    summary:
      'High-opacity white ribbed bottle built for light-sensitive dairy, agro-care, and household chemical formulations.',
  },
  {
    id: 'classic-ribbed-water',
    name: 'Classic Ribbed Water Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-04-clear-ribbed-water.jpg',
    alt: 'Clear Classic Ribbed Water PET Bottle',
    capacities: '500 ml, 1 L, 2 L',
    neckFinish: '28 mm PCO 1881',
    resinGrade: 'Food-Grade Virgin PET (IS 14543)',
    leadTime: '3–5 Business Days',
    summary:
      'Lightweight horizontal-ribbed mineral water bottle offering high top-load crush strength for high-speed bottling lines.',
  },
  {
    id: 'tall-flat-cylinder',
    name: 'Tall Flat-Shoulder Cylinder Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-05-tall-flat-cylinder.jpg',
    alt: 'Clear Tall Flat-Shoulder Cylinder PET Bottle',
    capacities: '200 ml, 300 ml, 500 ml',
    neckFinish: '24/410 & 28/410',
    resinGrade: 'Cosmetic-Grade Crystal PET',
    leadTime: '5–7 Business Days',
    summary:
      'Sleek straight-walled cylindrical bottle with crisp flat shoulders for lotions, toners, handwash, and personal care.',
  },
  {
    id: 'slim-round-shoulder',
    name: 'Slim Round-Shoulder Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-06-slim-round-shoulder.jpg',
    alt: 'Clear Slim Round-Shoulder PET Bottle',
    capacities: '150 ml, 250 ml, 400 ml',
    neckFinish: '24/410 Screw / Mist',
    resinGrade: 'Food & Cosmetic Grade PET',
    leadTime: '5–7 Business Days',
    summary:
      'Slender tall silhouette with smooth round shoulders designed for hair oils, mist sprays, and premium beverages.',
  },
  {
    id: 'ribbed-globe-round',
    name: 'Ribbed Globe Round Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-07-ribbed-globe.jpg',
    alt: 'Clear Ribbed Globe Round PET Bottle',
    capacities: '200 ml, 300 ml, 500 ml',
    neckFinish: '28 mm / 38 mm CTC',
    resinGrade: 'Food-Grade Virgin PET',
    leadTime: '5–7 Business Days',
    summary:
      'Compact spherical ribbed bottle ideal for honey, specialty juices, confectionery, and boutique food packaging.',
  },
  {
    id: 'emerald-ribbed-oil',
    name: 'Emerald Ribbed Edible Oil Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-08-green-ribbed-oil.jpg',
    alt: 'Emerald Green Ribbed Edible Oil PET Bottle',
    capacities: '500 ml, 1 L',
    neckFinish: '28 mm Oil-Spout Neck',
    resinGrade: 'Food-Grade Tinted Virgin PET',
    leadTime: '5–7 Business Days',
    summary:
      'UV-tinted green ribbed bottle crafted to protect coconut oil, sesame oil, herbal oils, and specialty liquids.',
  },
  {
    id: 'tall-boston-round',
    name: 'Tall Boston Round Bullet Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-09-tall-boston-round.jpg',
    alt: 'Clear Tall Boston Round Bullet PET Bottle',
    capacities: '300 ml, 500 ml, 750 ml',
    neckFinish: '24/410 & 28/410',
    resinGrade: 'Food & Pharma Grade Virgin PET',
    leadTime: '5–7 Business Days',
    summary:
      'Smooth unribbed rounded-shoulder bottle offering a clean 360-degree label panel for cosmetics, syrups, and beverages.',
  },
  {
    id: 'compact-flat-cylinder',
    name: 'Compact Flat-Shoulder Cylinder Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-10-short-flat-cylinder.jpg',
    alt: 'Clear Compact Flat-Shoulder Cylinder PET Bottle',
    capacities: '100 ml, 150 ml, 200 ml',
    neckFinish: '20/410 & 24/410',
    resinGrade: 'Cosmetic-Grade Virgin PET',
    leadTime: '5–7 Business Days',
    summary:
      'Compact straight-sided flat-shoulder bottle tailored for serums, travel-size toiletries, concentrates, and oils.',
  },
  {
    id: 'square-faceted-long-neck',
    name: 'Square Faceted Long-Neck Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-11-square-long-neck.jpg',
    alt: 'Clear Square Faceted Long-Neck PET Bottle',
    capacities: '500 ml, 750 ml, 1 L',
    neckFinish: '28 mm ROPP / Tamper-Evident',
    resinGrade: 'Food-Grade Heavy-Wall PET',
    leadTime: '7–10 Business Days',
    summary:
      'Sharp chamfered square profile with an elongated pouring neck for gourmet sauces, vinegar, syrups, and spirits.',
  },
  {
    id: 'tall-red-cap-spice-jar',
    name: 'Tall Cylindrical Spice & Pantry PET Jar',
    category: 'jar',
    categoryLabel: 'PET Jar',
    img: '/assets/products/product-12-tall-red-cap-jar.jpg',
    alt: 'Tall Cylindrical Spice & Pantry PET Jar',
    capacities: '500 ml, 750 ml, 1 L',
    neckFinish: '73 mm Wide-Mouth Screw',
    resinGrade: 'Food-Grade Virgin PET',
    leadTime: '5–7 Business Days',
    summary:
      'Crystal-clear tall cylindrical PET jar with a glossy red screw lid for spices, pulses, dry fruits, and pantry storage.',
  },
  {
    id: 'wide-mouth-ribbed-storage-jar',
    name: 'Wide-Mouth Ribbed Storage PET Jar',
    category: 'jar',
    categoryLabel: 'PET Jar',
    img: '/assets/products/product-13-wide-mouth-ribbed-jar.jpg',
    alt: 'Wide-Mouth Ribbed Storage PET Jar',
    capacities: '1 L, 2 L, 3 L, 5 L',
    neckFinish: '96 mm / 110 mm Wide-Mouth',
    resinGrade: 'Food-Grade High-Clarity Virgin PET',
    leadTime: '5–7 Business Days',
    summary:
      'Heavy-duty wide-mouth ribbed PET jar with airtight red screw closure, ideal for pickles, snacks, dry fruits, and bulk foods.',
  },
  {
    id: 'compact-wide-mouth-jar',
    name: 'Compact Wide-Mouth PET Jar',
    category: 'jar',
    categoryLabel: 'PET Jar',
    img: '/assets/products/product-14-compact-red-cap-jar.jpg',
    alt: 'Compact Wide-Mouth PET Jar',
    capacities: '100 ml, 200 ml, 250 ml',
    neckFinish: '73 mm / 83 mm Ribbed Cap',
    resinGrade: 'Food & Cosmetic Grade Virgin PET',
    leadTime: '5–7 Business Days',
    summary:
      'Low-profile wide-mouth PET jar with ribbed red screw cap crafted for honey, ghee, spreads, creams, and gourmet samples.',
  },
  {
    id: 'conical-shoulder-ribbed',
    name: 'Conical-Shoulder Ribbed PET Bottle',
    category: 'pet',
    categoryLabel: 'PET',
    img: '/assets/products/product-15-conical-ribbed-bottle.jpg',
    alt: 'Conical-Shoulder Ribbed Clear PET Bottle',
    capacities: '500 ml, 1 L',
    neckFinish: '28 mm PCO / ROPP',
    resinGrade: 'Food-Grade Virgin PET',
    leadTime: '3–5 Business Days',
    summary:
      'High-clarity tapered-shoulder PET bottle with reinforced horizontal waist ribs for water, juices, edible oils, and beverages.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'stretch-blow-floor',
    title: 'Stretch Blow Molding Line',
    caption: 'Infrared preform heating & automated multi-cavity bottle forming.',
    img: '/src/assets/images/plastic_blow_molding_line_1796464280044.jpg',
    alt: 'Automated PET plastic bottle stretch blow molding machine',
  },
  {
    id: 'conveyor-inspection',
    title: 'High-Speed Conveyor Line',
    caption: 'Crystal-clear PET beverage bottles aligned for inline quality checks.',
    img: '/src/assets/images/pet_bottle_conveyor_dark_1796464279557.jpg',
    alt: 'Clear PET bottles moving along stainless steel factory conveyor',
  },
  {
    id: 'cnc-mold-cavity',
    title: 'CNC Mirror-Finish Mold Tooling',
    caption: 'Custom precision stainless steel cavities built for tight neck tolerances.',
    img: '/src/assets/images/plastic_mold_tooling_macro_1796464280508.jpg',
    alt: 'Mirror-finish stainless steel bottle blow mold cavity',
  },
  {
    id: 'virgin-pet-preforms',
    title: 'Virgin PET Preform Hoppers',
    caption: 'Desiccant-dried 100% virgin food-grade PET resin hoppers in Attingal.',
    img: '/src/assets/images/sustainable_rpet_preforms_1796619417405.jpg',
    alt: 'Virgin food-grade PET resin pellets and bottle preforms',
  },
  {
    id: 'bulk-dispatch-bay',
    title: 'High-Capacity Dispatch Bay',
    caption: 'Shrink-wrapped palletized inventory staged for scheduled Kerala delivery.',
    img: '/src/assets/images/bulk_bottle_dispatch_bay_1796619417504.jpg',
    alt: 'Palletized bottles staged in automated plastics factory warehouse',
  },
  {
    id: 'qc-metrology-lab',
    title: 'Inline QC & Metrology Lab',
    caption: 'Digital thread calibration, top-load testing, and batch verification.',
    img: '/src/assets/images/bottle_precision_qc_lab_1796619418774.jpg',
    alt: 'Precision caliper inspection on molded PET bottle neck',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rajesh-kumar',
    name: 'Rajesh Kumar',
    role: 'CEO',
    company: 'FreshPack Ltd.',
    quote:
      'A.A. Plastics exceeded our expectations with exceptional quality and timely delivery. Their attention to detail is remarkable.',
  },
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    role: 'Director',
    company: 'PureBev Co.',
    quote:
      'A.A. Plastics helped us create custom packaging that perfectly represents our brand with outstanding service and innovative solutions.',
  },
  {
    id: 'amit-patel',
    name: 'Amit Patel',
    role: 'Founder',
    company: 'DrinkPure',
    quote:
      'The quality of their PET bottles is unmatched. Professional team, reliable delivery, and competitive pricing make them our preferred partner.',
  },
  {
    id: 'sneha-reddy',
    name: 'Sneha Reddy',
    role: 'Marketing Head',
    company: 'CleanCorp',
    quote:
      'A.A. Plastics transformed our packaging vision into reality. Their custom molding solutions gave us the competitive edge we needed.',
  },
  {
    id: 'vikash-singh',
    name: 'Vikash Singh',
    role: 'Operations Manager',
    company: 'FlexiPack',
    quote:
      'Reliable, efficient, and always on time. A.A. Plastics handles our bulk orders seamlessly, maintaining consistent quality throughout.',
  },
];
