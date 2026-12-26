export type Classification = 'studio' | 'room_hall' | 'two_rooms';
export type AvailabilityStatus = 'available' | 'rented';

export interface HeroSlide {
  id: number;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  image: string;
  tagAr: string;
  tagEn: string;
}

export interface District {
  id: number;
  slug: string;
  nameAr: string;
  nameEn: string;
  regionAr: string;
  regionEn: string;
  unitCount: number;
  buildingCount: number;
  startingPrice: number;
  image: string;
  summaryAr: string;
  summaryEn: string;
  landmarksAr: string[];
  landmarksEn: string[];
}

export interface Building {
  id: number;
  slug: string;
  nameAr: string;
  nameEn: string;
  districtId: number;
  districtAr: string;
  districtEn: string;
  streetAr: string;
  streetEn: string;
  totalUnits: number;
  image: string;
  featured: boolean;
  descriptionAr: string;
  descriptionEn: string;
  highlightsAr: string[];
  highlightsEn: string[];
}

export interface Property {
  slug: string;
  titleAr: string;
  titleEn: string;
  districtId: number;
  districtAr: string;
  districtEn: string;
  buildingId: number;
  buildingNameAr: string;
  buildingNameEn: string;
  classification: Classification;
  status: AvailabilityStatus;
  monthlyPrice: number;
  semiAnnualPrice?: number;
  annualPrice?: number;
  rooms: number;
  halls: number;
  bathrooms: number;
  areaSqm?: number;
  featured?: boolean;
  mainImage: string;
  gallery: string[];
  googleMapsLink?: string;
  supervisorPhone: string;
  fallbackPhone: string;
  descriptionAr: string;
  descriptionEn: string;
  amenitiesAr: string[];
  amenitiesEn: string[];
  distancesAr: string[];
  distancesEn: string[];
}

export interface ArticleSection {
  headingAr: string;
  headingEn: string;
  paragraphsAr: string[];
  paragraphsEn: string[];
  bulletsAr?: string[];
  bulletsEn?: string[];
}

export interface BlogArticle {
  slugAr: string;
  slugEn: string;
  titleAr: string;
  titleEn: string;
  categoryId: 'guides' | 'rentals' | 'market' | 'apartments';
  categoryAr: string;
  categoryEn: string;
  dateAr: string;
  dateEn: string;
  readTimeAr: string;
  readTimeEn: string;
  author: string;
  trending: boolean;
  coverImage: string;
  excerptAr: string;
  excerptEn: string;
  sections: ArticleSection[];
}

export const CONTACT_INFO = {
  phoneDisplay: '00966 55 545 8305',
  phoneHref: 'tel:+966555458305',
  whatsappHref: 'https://wa.me/966555458305',
  supervisorPhone: '053 957 7702',
  email: 'kkaseem@hotmail.com',
  addressAr: 'الرياض، المملكة العربية السعودية',
  addressEn: 'Riyadh, Kingdom of Saudi Arabia',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    tagAr: 'تجربة عقارية فاخرة · الرياض',
    tagEn: 'LUXURY REAL ESTATE EXPERIENCE · RIYADH',
    titleAr: 'نسوّق، نطور، ونوفر تجربة سكن متكاملة',
    titleEn: 'We Market, Develop, and Curate Complete Living',
    subtitleAr:
      'استمتع بأرقى تجارب السكن في شقق مفروشة تجمع بين الأصالة والحداثة في أبرز أحياء الرياض، بإدارة متكاملة وعقود موثقة عبر إيجار.',
    subtitleEn:
      'Experience elevated living in fully furnished apartments uniting Saudi warmth and modern hospitality across Riyadh’s premier districts, backed by Ejar-documented leases.',
    image: 'https://mashimarketing.com/storage/sliders/iTMO5HzA07tp43JFKRzMuWtcwC071lppQgemaBbR.png',
  },
  {
    id: 2,
    tagAr: 'مواقع استراتيجية · 7 أحياء في الرياض',
    tagEn: 'PRIME LOCATIONS · 7 RIYADH DISTRICTS',
    titleAr: 'شقق مجهزة في مواقع مميزة',
    titleEn: 'Turnkey Residences in Distinguished Addresses',
    subtitleAr:
      'اكتشف شققنا الفاخرة ذات التصميمات العصرية واللمسة العربية الأصيلة، على بعد دقائق من مترو الرياض وكافد والواجهات الحيوية.',
    subtitleEn:
      'Discover thoughtfully designed furnished apartments minutes from Riyadh Metro stations, KAFD, medical cities, and Boulevard Riyadh City.',
    image: 'https://mashimarketing.com/storage/sliders/EdnTvjCwoz9SYsvTOUX6KpxEcd6eIfLafYvLE05j.png',
  },
  {
    id: 3,
    tagAr: 'تشغيل وإدارة سكنية احترافية',
    tagEn: 'HOSPITALITY-GRADE MANAGEMENT',
    titleAr: 'نوفر السكن… ونصنع الراحة',
    titleEn: 'We Provide the Residence… and Craft the Comfort',
    subtitleAr:
      'تمتع بحياة هادئة ومتكاملة في مجمعاتنا السكنية المدارة بعناية، مع خدمات شاملة ومرونة في عقود الإيجار الشهري والنصف سنوي والسنوي.',
    subtitleEn:
      'Enjoy serene, turnkey living inside our managed residential complexes with inclusive utilities and flexible monthly, semi-annual, and annual leasing.',
    image: 'https://mashimarketing.com/storage/sliders/eIt2iYT4aAQLACIetr0FgD3J4AJUDTsuXg9r1P3c.jpg',
  },
];

export const PLATFORM_STATS = [
  {
    value: '111+',
    labelAr: 'منزل متاح ومُدار',
    labelEn: 'Managed Residences',
    noteAr: 'ضمن 190 وحدة سكنية مسجلة',
    noteEn: 'Across 190 total listed units',
  },
  {
    value: '1,940+',
    labelAr: 'صفقة وعقد ناجح',
    labelEn: 'Successful Leases',
    noteAr: 'عقود موثقة عبر منصة إيجار',
    noteEn: 'Documented via Ejar platform',
  },
  {
    value: '11',
    labelAr: 'مجمع وعمارة سكنية',
    labelEn: 'Residential Complexes',
    noteAr: 'تغطي 7 أحياء رئيسية في الرياض',
    noteEn: 'Spanning 7 key Riyadh districts',
  },
  {
    value: '7',
    labelAr: 'أحياء استراتيجية بالرياض',
    labelEn: 'Prime Riyadh Districts',
    noteAr: 'من العليا والعقيق إلى النرجس والعارض',
    noteEn: 'From Al Olaya & Al Aqeeq to Al Narjis',
  },
];

export const DISTRICTS: District[] = [
  {
    id: 7,
    slug: 'al-olaya',
    nameAr: 'العليا',
    nameEn: 'Al Olaya',
    regionAr: 'وسط الرياض',
    regionEn: 'Central Riyadh',
    unitCount: 90,
    buildingCount: 1,
    startingPrice: 3000,
    image: 'https://mashimarketing.com/storage/buildings/6a6339e84c239.webp',
    summaryAr:
      'قلب الرياض النابض على شارع العليا العام، على بُعد دقيقة مشيًا من محطة مترو وزارة الداخلية وقريب من أبرز المستشفيات وشارع التحلية.',
    summaryEn:
      'The vibrant commercial heart of central Riyadh along Olaya Street — a 1-minute walk to Ministry of Interior Metro Station and minutes from top medical cities.',
    landmarksAr: ['دقيقة مشيًا لمترو وزارة الداخلية', '3 كم لمدينة الملك فهد الطبية', '4 كم لشارع التحلية'],
    landmarksEn: ['1-min walk to Ministry of Interior Metro', '3 km to King Fahad Medical City', '4 km to Tahlia Street'],
  },
  {
    id: 8,
    slug: 'al-aqeeq',
    nameAr: 'العقيق',
    nameEn: 'Al Aqeeq',
    regionAr: 'شمال الرياض',
    regionEn: 'North Riyadh',
    unitCount: 20,
    buildingCount: 1,
    startingPrice: 3500,
    image: 'https://mashimarketing.com/storage/buildings/6a33fc35b7373.webp',
    summaryAr:
      'عنوان عصري راقٍ في شمال الرياض على بُعد 100 متر من حديقة العقيق و5 دقائق فقط من مركز الملك عبدالله المالي (كافد) وبوليفارد رياض سيتي.',
    summaryEn:
      'A premier North Riyadh address 100 meters from Al Aqiq Park and just 5 minutes from KAFD Financial District and Boulevard Riyadh City.',
    landmarksAr: ['5 دقائق عن كافد (KAFD)', '5 دقائق عن البوليفارد', '100 متر عن حديقة العقيق'],
    landmarksEn: ['5 min to KAFD Financial District', '5 min to Boulevard Riyadh City', '100m to Al Aqiq Park'],
  },
  {
    id: 4,
    slug: 'al-narjis',
    nameAr: 'النرجس',
    nameEn: 'Al Narjis',
    regionAr: 'شمال الرياض',
    regionEn: 'North Riyadh',
    unitCount: 20,
    buildingCount: 3,
    startingPrice: 2300,
    image: 'https://mashimarketing.com/storage/properties/yuIQZNif2e0YegDs8GRHUFqyIeK8yqWaVf5Oxft3.jpg',
    summaryAr:
      'أحد أسرع أحياء شمال الرياض نموًا وهدوءًا، يضم 3 مجمعات لماشي بالقرب من حديقة الملتقى وطريق أنس بن مالك وجامعة الأميرة نورة.',
    summaryEn:
      'One of North Riyadh’s fastest-growing residential districts featuring 3 Mashi complexes near Al Multaqa Park, Anas bin Malik Road, and Princess Nourah University.',
    landmarksAr: ['100 متر عن حديقة الملتقى', '10 دقائق لجامعة الأميرة نورة', '5 كم لمترو ساب'],
    landmarksEn: ['100m to Al Multaqa Park', '10 min to Princess Nourah University', '5 km to SAB Metro Station'],
  },
  {
    id: 5,
    slug: 'al-malaz',
    nameAr: 'الملز - حي جرير',
    nameEn: 'Al Malaz - Jarir',
    regionAr: 'وسط وشرق الرياض',
    regionEn: 'Central-East Riyadh',
    unitCount: 20,
    buildingCount: 1,
    startingPrice: 3800,
    image: 'https://mashimarketing.com/storage/properties/MijiIxbKgKhNUtORQWUZdAZh1lcZ2Z6JPrbvzJgY.jpg',
    summaryAr:
      'حي سكني عريق ومتكامل الخدمات بالقرب من منتزه الملك عبدالله ومستشفى قوى الأمن والمستشفى العسكري ومحطة مترو صلاح الدين.',
    summaryEn:
      'An established, walkable central neighborhood near King Abdullah Park, Security Forces Hospital, Military Hospital, and Salah Al-Din Metro Station.',
    landmarksAr: ['7 دقائق لمنتزه الملك عبدالله', '3 كم لمستشفى قوى الأمن', '2.5 كم لمترو صلاح الدين'],
    landmarksEn: ['7 min to King Abdullah Park', '3 km to Security Forces Hospital', '2.5 km to Salah Al-Din Metro'],
  },
  {
    id: 3,
    slug: 'al-arid',
    nameAr: 'العارض',
    nameEn: 'Al Arid',
    regionAr: 'شمال الرياض',
    regionEn: 'North Riyadh',
    unitCount: 17,
    buildingCount: 3,
    startingPrice: 3000,
    image: 'https://mashimarketing.com/storage/buildings/6a3230a648d00.webp',
    summaryAr:
      'وجهة هادئة للعائلات والمهنيين في شمال الرياض عبر 3 مجمعات حديثة قريبة من مطار الملك خالد الدولي ومحطة مترو ساب.',
    summaryEn:
      'A serene North Riyadh enclave for families and professionals across 3 modern Mashi complexes close to King Khalid Airport and SAB Metro Station.',
    landmarksAr: ['15 دقيقة لمطار الملك خالد', '5 كم لمترو ساب (الخط الأزرق)', '17 دقيقة لجامعة نورة'],
    landmarksEn: ['15 min to King Khalid Airport', '5 km to SAB Blue Line Metro', '17 min to Princess Nourah Univ.'],
  },
  {
    id: 6,
    slug: 'west-al-uraija',
    nameAr: 'العريجاء الغربي',
    nameEn: 'West Al Uraija',
    regionAr: 'غرب الرياض',
    regionEn: 'West Riyadh',
    unitCount: 14,
    buildingCount: 1,
    startingPrice: 3500,
    image: 'https://mashimarketing.com/storage/buildings/8rby8wNr6XKwqvqfPSEGA3hJ3yGhvDsPi9zBi7iL.jpg',
    summaryAr:
      'موقع حيوي متصل بالدائري الغربي والجسر المعلق، بقيمة إيجارية مدروسة وقرب من محطة مترو الدوح وطريق القدية.',
    summaryEn:
      'Well-connected West Riyadh living 300m from the Western Ring Road and Suspension Bridge, with strong rental value and access to Al Doha Metro.',
    landmarksAr: ['دقيقتان عن الجسر المعلق', '3 كم لمترو الدوح (الخط البرتقالي)', '30 دقيقة عن القدية'],
    landmarksEn: ['2 min to Suspension Bridge', '3 km to Al Doha Orange Line Metro', '30 min to Qiddiya'],
  },
  {
    id: 2,
    slug: 'al-munsiyah',
    nameAr: 'المونسية',
    nameEn: 'Al Munsiyah',
    regionAr: 'شمال شرق الرياض',
    regionEn: 'Northeast Riyadh',
    unitCount: 9,
    buildingCount: 1,
    startingPrice: 3800,
    image: 'https://mashimarketing.com/storage/properties/X3vSwpqV2Z5fpA1lZ7XD7RlQqsu5CBsS4cnI3cWR.jpg',
    summaryAr:
      'حي سكني هادئ ومتكامل الخدمات اليومية في شمال شرق الرياض، على خطوات من المدارس والتموينات والمقاهي بتنوع شقق يناسب الأفراد والعائلات.',
    summaryEn:
      'A peaceful Northeast Riyadh community steps from schools, groceries, and cafés, offering studios, 1BR, and spacious 2BR family residences.',
    landmarksAr: ['شارع 381 المخدوم بالكامل', 'قريب من المدارس والتموينات', 'وحدات بأسطح خاصة'],
    landmarksEn: ['Fully serviced Street 381', 'Steps to schools & groceries', 'Units with private roof terraces'],
  },
];

export const BUILDINGS: Building[] = [
  {
    id: 13,
    slug: 'al-olaya-1',
    nameAr: 'العليا 1',
    nameEn: 'Al Olaya 1',
    districtId: 7,
    districtAr: 'العليا',
    districtEn: 'Al Olaya',
    streetAr: 'شارع العليا العام',
    streetEn: 'Olaya Main Street',
    totalUnits: 90,
    image: 'https://mashimarketing.com/storage/buildings/6a6339e84c239.webp',
    featured: true,
    descriptionAr:
      'شقق سكنية مفروشة في قلب حي العليا بموقع استراتيجي وسط الرياض، يجمع بين القرب المباشر من محطة المترو والجهات الحكومية والمدن الطبية وأبرز وجهات الأعمال.',
    descriptionEn:
      'Flagship furnished apartments in the heart of Al Olaya on Olaya Street, pairing immediate metro walkability with rapid access to government entities, major hospitals, and Tahlia Street.',
    highlightsAr: ['دقيقة مشيًا لمترو وزارة الداخلية', '3 كم لمدينة الملك فهد الطبية', '4 كم لشارع التحلية'],
    highlightsEn: ['1-min walk to Ministry of Interior Metro', '3 km to King Fahad Medical City', '4 km to Tahlia Street'],
  },
  {
    id: 12,
    slug: 'al-aqeeq-1',
    nameAr: 'العقيق 1',
    nameEn: 'Al Aqeeq 1',
    districtId: 8,
    districtAr: 'العقيق',
    districtEn: 'Al Aqeeq',
    streetAr: 'بالقرب من شارع التحلية · حديقة العقيق',
    streetEn: 'Near Tahlia St · Al Aqiq Park',
    totalUnits: 20,
    image: 'https://mashimarketing.com/storage/buildings/6a33fc35b7373.webp',
    featured: true,
    descriptionAr:
      'مجمع سكني عصري يضم 20 شقة متنوعة في حي العقيق بشمال الرياض، على بُعد خطوات من حديقة العقيق و5 دقائق من المركز المالي (كافد) وبوليفارد رياض سيتي.',
    descriptionEn:
      'A contemporary 20-unit residence in North Riyadh’s Al Aqeeq district, 100m from Al Aqiq Park and 5 minutes from KAFD Financial District and Boulevard Riyadh City.',
    highlightsAr: ['100 متر عن حديقة العقيق', '5 دقائق عن المركز المالي كافد', '5 دقائق عن البوليفارد'],
    highlightsEn: ['100m from Al Aqiq Park', '5 min to KAFD Financial District', '5 min to Boulevard Riyadh City'],
  },
  {
    id: 1,
    slug: 'al-munsiyah-1',
    nameAr: 'المونسيه 1',
    nameEn: 'Al Munsiyah 1',
    districtId: 2,
    districtAr: 'المونسية',
    districtEn: 'Al Munsiyah',
    streetAr: 'شارع 381',
    streetEn: 'Street 381',
    totalUnits: 9,
    image: 'https://mashimarketing.com/storage/properties/X3vSwpqV2Z5fpA1lZ7XD7RlQqsu5CBsS4cnI3cWR.jpg',
    featured: true,
    descriptionAr:
      'شقق سكنية مختارة في حي المونسية على بُعد خطوات من كافة الخدمات اليومية والمدارس، بتصاميم عملية تشمل الاستديوهات وشقق الغرفة والغرفتين ووحدات بأسطح خاصة.',
    descriptionEn:
      'Curated residences in Al Munsiyah steps from daily services and schools, featuring practical studio, 1BR, and 2BR layouts including private roof-terrace apartments.',
    highlightsAr: ['خطوات من التموينات والمدارس', 'استديوهات وغرفة وغرفتين', 'خيارات بأسطح خاصة'],
    highlightsEn: ['Steps to groceries & schools', 'Studios, 1BR & 2BR units', 'Private roof terrace options'],
  },
  {
    id: 2,
    slug: 'al-arid-1',
    nameAr: 'العارض 1',
    nameEn: 'Al Arid 1',
    districtId: 3,
    districtAr: 'العارض',
    districtEn: 'Al Arid',
    streetAr: 'شارع عبدالله بن العاص',
    streetEn: 'Abdullah Bin Al-As Street',
    totalUnits: 8,
    image: 'https://mashimarketing.com/storage/buildings/6a3230a648d00.webp',
    featured: true,
    descriptionAr:
      'عمارة سكنية هادئة تضم 8 شقق مجهزة في حي العارض بشمال الرياض، بدخول ذكي وقرب من المقاهي والمطاعم ومحطة مترو ساب ومطار الملك خالد الدولي.',
    descriptionEn:
      'A calm 8-unit residence in North Riyadh’s Al Arid district with smart entry, near dining, cafés, SAB Blue Line Metro Station, and King Khalid International Airport.',
    highlightsAr: ['15 دقيقة عن المطار الدولي', '5 كم عن مترو ساب', 'مناسب للسكن العائلي الهادئ'],
    highlightsEn: ['15 min to King Khalid Airport', '5 km to SAB Metro Station', 'Quiet family-friendly building'],
  },
  {
    id: 3,
    slug: 'al-arid-2',
    nameAr: 'العارض 2',
    nameEn: 'Al Arid 2',
    districtId: 3,
    districtAr: 'العارض',
    districtEn: 'Al Arid',
    streetAr: 'شارع محمد الصيرفي',
    streetEn: 'Mohammed Al Sirefi Street',
    totalUnits: 4,
    image: 'https://mashimarketing.com/storage/properties/liKO3F4PjbKhJn60dPPMfPhtsao6ZbFeuEnohdrT.jpg',
    featured: false,
    descriptionAr:
      'وحدات سكنية مختارة بخصوصية عالية في حي العارض على شارع محمد الصيرفي، بالقرب من الطرق الرئيسية والخدمات اليومية ومحطة مترو ساب.',
    descriptionEn:
      'Boutique 4-unit residence in Al Arid on Mohammed Al Sirefi Street offering high privacy with rapid access to North Riyadh highways and SAB Metro.',
    highlightsAr: ['مجمع بوتيكي من 4 وحدات', 'قريب من الخدمات والمقاهي', '5 كم عن مترو ساب'],
    highlightsEn: ['Boutique 4-unit privacy', 'Close to cafés & services', '5 km to SAB Metro Station'],
  },
  {
    id: 4,
    slug: 'al-arid-3',
    nameAr: 'العارض 3',
    nameEn: 'Al Arid 3',
    districtId: 3,
    districtAr: 'العارض',
    districtEn: 'Al Arid',
    streetAr: 'شارع محمد بن أبان',
    streetEn: 'Mohammed bin Aban Street',
    totalUnits: 5,
    image: 'https://mashimarketing.com/storage/properties/54VYtcrO8QXcIhV05Il9GQDm9LpVchAeNyfYY2NK.jpg',
    featured: false,
    descriptionAr:
      'شقق مفروشة واسعة في حي العارض على شارع محمد بن أبان، تضم وحدات عائلية بمطابخ كبيرة ومرافق مريحة بالقرب من الطرق المحورية.',
    descriptionEn:
      'Spacious furnished apartments in Al Arid on Mohammed bin Aban Street, including family layouts with full kitchens and convenient highway access.',
    highlightsAr: ['مساحات عائلية رحبة', 'شامل الصيانة والمرافق', '5 كم عن مترو ساب'],
    highlightsEn: ['Generous family layouts', 'Utilities & maintenance options', '5 km to SAB Metro Station'],
  },
  {
    id: 5,
    slug: 'al-narjis-1',
    nameAr: 'النرجس 1',
    nameEn: 'Al Narjis 1',
    districtId: 4,
    districtAr: 'النرجس',
    districtEn: 'Al Narjis',
    streetAr: 'شارع مالك بن أنس',
    streetEn: 'Malik bin Anas Street',
    totalUnits: 7,
    image: 'https://mashimarketing.com/storage/properties/yuIQZNif2e0YegDs8GRHUFqyIeK8yqWaVf5Oxft3.jpg',
    featured: false,
    descriptionAr:
      'عمارة سكنية حديثة في حي النرجس على بُعد 100 متر فقط من حديقة الملتقى، وتوفر خيارات مرنة تبدأ من الغرف المجهزة حتى الاستديوهات بأسطح خاصة.',
    descriptionEn:
      'Modern residence in Al Narjis just 100 meters from Al Multaqa Park, offering flexible furnished units from compact rooms to roof-terrace studios.',
    highlightsAr: ['100 متر عن حديقة الملتقى', 'شامل الكهرباء والماء والإنترنت', '5 كم عن مترو ساب'],
    highlightsEn: ['100m from Al Multaqa Park', 'Utilities & internet included', '5 km to SAB Metro Station'],
  },
  {
    id: 6,
    slug: 'al-narjis-2',
    nameAr: 'النرجس 2',
    nameEn: 'Al Narjis 2',
    districtId: 4,
    districtAr: 'النرجس',
    districtEn: 'Al Narjis',
    streetAr: 'شارع 95 · قرب طريق أبو بكر الصديق',
    streetEn: 'Street 95 · Near Abu Bakr Al Siddiq Rd',
    totalUnits: 9,
    image: 'https://mashimarketing.com/storage/properties/yY3ezmI8ZC1uYCeNYce4hKouotGGKIwG1eNB4wPR.jpg',
    featured: false,
    descriptionAr:
      'شقق مفروشة داخل مجمع سكني هادئ يوفر الخصوصية والأمان في حي النرجس بالقرب من طريق أبو بكر الصديق والخدمات المتكاملة.',
    descriptionEn:
      'Furnished apartments inside a peaceful, private residential compound in Al Narjis near Abu Bakr Al Siddiq Road.',
    highlightsAr: ['داخل مجمع سكني خاص', 'قريب من طريق أبو بكر الصديق', 'أجواء سكنية هادئة'],
    highlightsEn: ['Private residential compound', 'Near Abu Bakr Al Siddiq Rd', 'Calm living atmosphere'],
  },
  {
    id: 7,
    slug: 'al-narjis-3',
    nameAr: 'النرجس 3',
    nameEn: 'Al Narjis 3',
    districtId: 4,
    districtAr: 'النرجس',
    districtEn: 'Al Narjis',
    streetAr: 'جنوب النرجس · شارع 211',
    streetEn: 'South Al Narjis · Street 211',
    totalUnits: 4,
    image: 'https://mashimarketing.com/storage/properties/EmVi8qdc2UbYUkJMw3D7jjISoGid0NX94qLOJLMS.jpg',
    featured: false,
    descriptionAr:
      'شقق سكنية مميزة في جنوب حي النرجس بالقرب من طريق أنس بن مالك، وعلى بُعد 10 دقائق فقط بالسيارة من جامعة الأميرة نورة بنت عبدالرحمن.',
    descriptionEn:
      'Well-positioned apartments in South Al Narjis near Anas bin Malik Road, just a 10-minute drive from Princess Nourah University.',
    highlightsAr: ['10 دقائق لجامعة الأميرة نورة', 'قريب من طريق أنس بن مالك', 'خصوصية عالية (4 وحدات)'],
    highlightsEn: ['10 min to Princess Nourah Univ.', 'Near Anas bin Malik Road', 'Boutique 4-unit building'],
  },
  {
    id: 8,
    slug: 'al-malaz-1',
    nameAr: 'الملز 1',
    nameEn: 'Al Malaz 1',
    districtId: 5,
    districtAr: 'الملز - حي جرير',
    districtEn: 'Al Malaz - Jarir',
    streetAr: 'شارع أبي الفضائل العبادي',
    streetEn: 'Abu Al Fada’il Al Abbadi Street',
    totalUnits: 20,
    image: 'https://mashimarketing.com/storage/properties/MijiIxbKgKhNUtORQWUZdAZh1lcZ2Z6JPrbvzJgY.jpg',
    featured: false,
    descriptionAr:
      'مجمع سكني يضم 20 شقة مفروشة في حي جرير بالملز بالقرب من منتزه الملك عبدالله والمستشفيات الكبرى ومحطة باص 303 ومترو صلاح الدين.',
    descriptionEn:
      '20 furnished studios, 1BR, and 2BR apartments in Jarir – Al Malaz near King Abdullah Park, major hospitals, Bus 303, and Salah Al-Din Metro.',
    highlightsAr: ['7 دقائق لمنتزه الملك عبدالله', '3 كم لمستشفى قوى الأمن', '2.5 كم لمترو صلاح الدين'],
    highlightsEn: ['7 min to King Abdullah Park', '3 km to Security Forces Hospital', '2.5 km to Salah Al-Din Metro'],
  },
  {
    id: 9,
    slug: 'al-uraija-1',
    nameAr: 'العريجاء 1',
    nameEn: 'Al Uraija 1',
    districtId: 6,
    districtAr: 'العريجاء الغربي',
    districtEn: 'West Al Uraija',
    streetAr: 'شارع ينبع · قرب الدائري الغربي',
    streetEn: 'Yanbu Street · Near Western Ring Rd',
    totalUnits: 14,
    image: 'https://mashimarketing.com/storage/buildings/8rby8wNr6XKwqvqfPSEGA3hJ3yGhvDsPi9zBi7iL.jpg',
    featured: false,
    descriptionAr:
      '14 وحدة سكنية متنوعة في حي العريجاء الغربي على بُعد 300 متر من الدائري الغربي ودقيقتين من الجسر المعلق و3 كم من محطة مترو الدوح.',
    descriptionEn:
      '14 furnished studios, 1BR, and 2BR apartments in West Al Uraija, 300m from the Western Ring Road, 2 minutes from the Suspension Bridge, and 3 km from Al Doha Metro.',
    highlightsAr: ['300 متر عن الدائري الغربي', 'دقيقتان عن الجسر المعلق', '3 كم عن مترو الدوح'],
    highlightsEn: ['300m to Western Ring Road', '2 min to Suspension Bridge', '3 km to Al Doha Metro'],
  },
];

export const PROPERTIES: Property[] = [
  {
    slug: 'al-olaya-1-apt-615-studio',
    titleAr: 'العليا 1 - شقة 615 (استديو فاخر)',
    titleEn: 'Al Olaya 1 — Residence 615 (Furnished Studio)',
    districtId: 7,
    districtAr: 'العليا',
    districtEn: 'Al Olaya',
    buildingId: 13,
    buildingNameAr: 'العليا 1',
    buildingNameEn: 'Al Olaya 1',
    classification: 'studio',
    status: 'available',
    monthlyPrice: 3000,
    rooms: 1,
    halls: 0,
    bathrooms: 1,
    featured: true,
    mainImage: 'https://mashimarketing.com/storage/properties/6b12e6da68c52.webp',
    gallery: [
      'https://mashimarketing.com/storage/properties/6b12e6da68c52.webp',
      'https://mashimarketing.com/storage/properties/6b12e6dabf77a.webp',
      'https://mashimarketing.com/storage/properties/6b12e6db233cb.webp',
      'https://mashimarketing.com/storage/properties/6b12e6db7ab45.webp',
      'https://mashimarketing.com/storage/properties/6b12e6dbd252e.webp',
    ],
    googleMapsLink: 'https://maps.app.goo.gl/Jj2GxkFA1csfdpFQA?g_st=iw',
    supervisorPhone: '053 957 7702',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'استوديو مفروش فاخر وجاهز للسكن الفوري للإيجار الشهري في قلب الرياض بحي العليا على شارع العليا العام، بتجهيزات فندقية عصرية وقرب مباشر من محطة مترو وزارة الداخلية والجهات الحكومية والمدن الطبية.',
    descriptionEn:
      'Move-in ready luxury furnished studio for monthly lease in central Riyadh on Olaya Street, offering contemporary finishes and a 1-minute walk to Ministry of Interior Metro Station.',
    amenitiesAr: ['مفروش بالكامل', 'عقد إيجار موثق', 'موقع مركزي على شارع العليا', 'تكييف سبليت', 'إشراف وصيانة للعمارة', 'إنترنت عالي السرعة'],
    amenitiesEn: ['Fully Furnished', 'Ejar Documented Lease', 'Central Olaya Street', 'Split A/C', 'On-Site Supervision', 'High-Speed Internet'],
    distancesAr: ['دقيقة مشيًا لمحطة مترو وزارة الداخلية', '3 دقائق مشيًا لوزارة الداخلية', '3 كم لمدينة الملك فهد الطبية', '4 كم لشارع التحلية'],
    distancesEn: ['1-min walk to Ministry of Interior Metro', '3-min walk to Ministry of Interior', '3 km to King Fahad Medical City', '4 km to Tahlia Street'],
  },
  {
    slug: 'al-arid-1-apt-4-two-bedrooms',
    titleAr: 'العارض 1 - شقة 4 (غرفتين وصالة)',
    titleEn: 'Al Arid 1 — Residence 4 (Two Bedrooms & Living)',
    districtId: 3,
    districtAr: 'العارض',
    districtEn: 'Al Arid',
    buildingId: 2,
    buildingNameAr: 'العارض 1',
    buildingNameEn: 'Al Arid 1',
    classification: 'two_rooms',
    status: 'available',
    monthlyPrice: 5000,
    semiAnnualPrice: 29000,
    annualPrice: 55000,
    rooms: 2,
    halls: 1,
    bathrooms: 1,
    featured: true,
    mainImage: 'https://mashimarketing.com/storage/properties/nx1pHBk8SyFHJUl5aVazdGkZNsF3b8fMtGH0tWdV.jpg',
    gallery: [
      'https://mashimarketing.com/storage/properties/nx1pHBk8SyFHJUl5aVazdGkZNsF3b8fMtGH0tWdV.jpg',
      'https://mashimarketing.com/storage/properties/liKO3F4PjbKhJn60dPPMfPhtsao6ZbFeuEnohdrT.jpg',
      'https://mashimarketing.com/storage/properties/54VYtcrO8QXcIhV05Il9GQDm9LpVchAeNyfYY2NK.jpg',
      'https://mashimarketing.com/storage/properties/yY3ezmI8ZC1uYCeNYce4hKouotGGKIwG1eNB4wPR.jpg',
      'https://mashimarketing.com/storage/properties/EmVi8qdc2UbYUkJMw3D7jjISoGid0NX94qLOJLMS.jpg',
    ],
    googleMapsLink: 'https://maps.google.com/?q=24.875132,46.609032',
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'شقة دور أول مفروشة فاخرة مكونة من غرفتي نوم وصالة ومطبخ مجهز بجميع أدوات الطبخ وحمام في حي العارض بشمال الرياض. مجهزة بدخول ذكي وتلفزيون 65 بوصة وغسالة ملابس ومكوى وطاولة كوي، وشاملة الكهرباء والماء والإنترنت وتوثيق العقد في منصة إيجار.',
    descriptionEn:
      'First-floor luxury furnished two-bedroom apartment in North Riyadh’s Al Arid district. Features smart keyless entry, 65-inch TV, fully stocked cookware kitchen, washing machine, iron & board, inclusive electricity/water/internet, and Ejar contract.',
    amenitiesAr: ['دخول ذكي', 'تلفزيون 65 بوصة', 'مطبخ مجهز بأدوات الطبخ', 'غسالة ملابس ومكوى', 'شامل الكهرباء والماء والإنترنت', 'توثيق عقد إيجار'],
    amenitiesEn: ['Smart Keyless Entry', '65-inch Smart TV', 'Fully Equipped Kitchen', 'Washer & Ironing Set', 'Utilities & Wi-Fi Included', 'Ejar Contract'],
    distancesAr: ['15 دقيقة لمطار الملك خالد الدولي', '17 دقيقة لجامعة الأميرة نورة', '20 دقيقة لبوليفارد رياض سيتي', '5 كم لمترو ساب'],
    distancesEn: ['15 min to King Khalid Airport', '17 min to Princess Nourah Univ.', '20 min to Boulevard Riyadh City', '5 km to SAB Metro Station'],
  },
  {
    slug: 'al-olaya-1-apt-614-balcony',
    titleAr: 'العليا 1 - شقة 614 (غرفة وصالة مع بلكونة)',
    titleEn: 'Al Olaya 1 — Residence 614 (1BR with Private Balcony)',
    districtId: 7,
    districtAr: 'العليا',
    districtEn: 'Al Olaya',
    buildingId: 13,
    buildingNameAr: 'العليا 1',
    buildingNameEn: 'Al Olaya 1',
    classification: 'room_hall',
    status: 'rented',
    monthlyPrice: 6000,
    semiAnnualPrice: 33000,
    annualPrice: 60000,
    rooms: 1,
    halls: 1,
    bathrooms: 1,
    featured: true,
    mainImage: 'https://mashimarketing.com/storage/properties/6b13482dce7d8.webp',
    gallery: [
      'https://mashimarketing.com/storage/properties/6b13482dce7d8.webp',
      'https://mashimarketing.com/storage/properties/6b13482e2d7bb.webp',
      'https://mashimarketing.com/storage/properties/6b13482e81c3b.webp',
      'https://mashimarketing.com/storage/properties/6b13482ed8cf1.webp',
      'https://mashimarketing.com/storage/properties/6b13482f3af37.webp',
    ],
    googleMapsLink: 'https://maps.app.goo.gl/Jj2GxkFA1csfdpFQA?g_st=iw',
    supervisorPhone: '053 957 7702',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'شقة مفروشة فاخرة على شارع العليا العام تضم غرفة نوم وصالة ومطبخ مجهز بالكامل وحمام وبلكونة خاصة وأثاث جديد، مزودة بتلفزيون 65 بوصة وغسالة أوتوماتيكية ومكواة، شاملة الكهرباء والمياه والإنترنت وتوثيق العقد عبر منصة إيجار.',
    descriptionEn:
      'Signature furnished one-bedroom residence with private balcony on Olaya Street featuring brand-new furnishings, fully equipped kitchen, 65-inch TV, automatic washer, inclusive utilities and internet, and Ejar contract documentation.',
    amenitiesAr: ['بلكونة خاصة', 'أثاث جديد فاخر', 'تلفزيون 65 بوصة', 'مطبخ مجهز بالكامل', 'غسالة أوتوماتيكية', 'شامل الكهرباء والماء والإنترنت'],
    amenitiesEn: ['Private Balcony', 'New Luxury Furniture', '65-inch TV', 'Fully Equipped Kitchen', 'Automatic Washer', 'Utilities & Wi-Fi Included'],
    distancesAr: ['دقيقة مشيًا لمحطة مترو وزارة الداخلية', '3 كم لمدينة الملك فهد الطبية', '4 كم لشارع التحلية', '20 دقيقة لبوليفارد رياض سيتي'],
    distancesEn: ['1-min walk to Ministry of Interior Metro', '3 km to King Fahad Medical City', '4 km to Tahlia Street', '20 min to Boulevard Riyadh City'],
  },
  {
    slug: 'al-olaya-1-apt-612-studio',
    titleAr: 'العليا 1 - شقة 612 (استديو)',
    titleEn: 'Al Olaya 1 — Residence 612 (Studio)',
    districtId: 7,
    districtAr: 'العليا',
    districtEn: 'Al Olaya',
    buildingId: 13,
    buildingNameAr: 'العليا 1',
    buildingNameEn: 'Al Olaya 1',
    classification: 'studio',
    status: 'available',
    monthlyPrice: 3500,
    rooms: 1,
    halls: 0,
    bathrooms: 1,
    featured: true,
    mainImage: 'https://mashimarketing.com/storage/properties/6b13461638dc5.webp',
    gallery: [
      'https://mashimarketing.com/storage/properties/6b13461638dc5.webp',
      'https://mashimarketing.com/storage/properties/6b12e6da68c52.webp',
    ],
    googleMapsLink: 'https://maps.app.goo.gl/Jj2GxkFA1csfdpFQA?g_st=iw',
    supervisorPhone: '053 957 7702',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'استوديو مفروش متاح للإيجار الشهري في عمارة العليا 1 بقلب الرياض، مثالي للتنفيذيين والأفراد الباحثين عن سكن فندقي هادئ على خطوات من المترو.',
    descriptionEn:
      'Available furnished studio in Al Olaya 1 tailored for executives and professionals seeking refined turnkey living steps from the metro.',
    amenitiesAr: ['متاح للسكن الفوري', 'مفروش بالكامل', 'عقد إيجار موثق', 'قرب مباشر من المترو'],
    amenitiesEn: ['Immediate Move-In', 'Fully Furnished', 'Ejar Documented', 'Steps from Metro'],
    distancesAr: ['دقيقة مشيًا لمحطة مترو وزارة الداخلية', '3 كم لمدينة الملك فهد الطبية'],
    distancesEn: ['1-min walk to Ministry of Interior Metro', '3 km to King Fahad Medical City'],
  },
  {
    slug: 'al-uraija-1-apt-6-two-bedrooms',
    titleAr: 'العريجاء 1 - شقة 6 (غرفتين وصالة)',
    titleEn: 'Al Uraija 1 — Residence 6 (Two Bedrooms & Living)',
    districtId: 6,
    districtAr: 'العريجاء الغربي',
    districtEn: 'West Al Uraija',
    buildingId: 9,
    buildingNameAr: 'العريجاء 1',
    buildingNameEn: 'Al Uraija 1',
    classification: 'two_rooms',
    status: 'available',
    monthlyPrice: 4000,
    rooms: 2,
    halls: 1,
    bathrooms: 1,
    featured: true,
    mainImage: 'https://mashimarketing.com/storage/properties/MzNcFAXpPqQe39CLDuYLRMLOWwxpGZSKQjASaHat.jpg',
    gallery: ['https://mashimarketing.com/storage/properties/MzNcFAXpPqQe39CLDuYLRMLOWwxpGZSKQjASaHat.jpg'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'شقة مفروشة غرفتين وصالة متاحة للإيجار الشهري في حي العريجاء الغربي على شارع ينبع، على بُعد 300 متر من الدائري الغربي ودقيقتين من الجسر المعلق و3 كم من مترو الدوح.',
    descriptionEn:
      'Available furnished two-bedroom family apartment in West Al Uraija on Yanbu Street, 300m from the Western Ring Road and 3 km from Al Doha Metro Station.',
    amenitiesAr: ['متاحة للسكن الفوري', 'شقة عائلية غرفتين وصالة', 'مطبخ مجهز', 'توثيق عقد إيجار'],
    amenitiesEn: ['Available Immediately', '2BR Family Layout', 'Equipped Kitchen', 'Ejar Contract'],
    distancesAr: ['300 متر عن الدائري الغربي', 'دقيقتان عن الجسر المعلق', '3 كم عن مترو الدوح', '18 دقيقة لحدائق الملك عبدالله'],
    distancesEn: ['300m to Western Ring Road', '2 min to Suspension Bridge', '3 km to Al Doha Metro', '18 min to King Abdullah Gardens'],
  },
  {
    slug: 'al-narjis-1-apt-7-compact-room',
    titleAr: 'النرجس 1 - شقة 7 (غرفة مجهزة)',
    titleEn: 'Al Narjis 1 — Residence 7 (Furnished Compact Suite)',
    districtId: 4,
    districtAr: 'النرجس',
    districtEn: 'Al Narjis',
    buildingId: 5,
    buildingNameAr: 'النرجس 1',
    buildingNameEn: 'Al Narjis 1',
    classification: 'studio',
    status: 'available',
    monthlyPrice: 2300,
    rooms: 1,
    halls: 0,
    bathrooms: 1,
    areaSqm: 12,
    featured: true,
    mainImage: 'https://mashimarketing.com/storage/properties/yuvaWg34TrGIHf5Zw2JlKs3W0M30MoUQqao4vP2h.png',
    gallery: ['https://mashimarketing.com/storage/properties/yuvaWg34TrGIHf5Zw2JlKs3W0M30MoUQqao4vP2h.png'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'غرفة مجهزة بمساحة 12 مترًا مع مطبخ مجهز بأدوات الطبخ وحمام وغسالة ملابس ومكوى في حي النرجس على بُعد 100 متر من حديقة الملتقى، شاملة الكهرباء والماء والإنترنت والصيانة.',
    descriptionEn:
      'Efficient 12 sqm furnished suite with equipped cookware kitchen, washing machine, iron, and full utilities + maintenance included — 100m from Al Multaqa Park in Al Narjis.',
    amenitiesAr: ['مطبخ مجهز بأدوات الطبخ', 'غسالة ملابس ومكوى', 'شامل الكهرباء والماء والإنترنت', 'شامل الصيانة طوال العقد'],
    amenitiesEn: ['Equipped Cookware Kitchen', 'Washer & Iron', 'Utilities & Wi-Fi Included', 'Full Contract Maintenance'],
    distancesAr: ['100 متر عن حديقة الملتقى', '5 كم عن مترو ساب (الخط الأزرق)'],
    distancesEn: ['100m from Al Multaqa Park', '5 km to SAB Blue Line Metro'],
  },
  {
    slug: 'al-arid-1-apt-5-studio',
    titleAr: 'العارض 1 - شقة 5 (استديو)',
    titleEn: 'Al Arid 1 — Residence 5 (Studio)',
    districtId: 3,
    districtAr: 'العارض',
    districtEn: 'Al Arid',
    buildingId: 2,
    buildingNameAr: 'العارض 1',
    buildingNameEn: 'Al Arid 1',
    classification: 'studio',
    status: 'available',
    monthlyPrice: 3000,
    rooms: 1,
    halls: 0,
    bathrooms: 1,
    featured: true,
    mainImage: 'https://mashimarketing.com/storage/properties/ayAgaTZzTYa2J82nJLcgkCmp0Va5MPQjPYM6RfBF.jpg',
    gallery: ['https://mashimarketing.com/storage/properties/ayAgaTZzTYa2J82nJLcgkCmp0Va5MPQjPYM6RfBF.jpg'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'استوديو مفروش متاح للإيجار الشهري في عمارة العارض 1 على شارع عبدالله بن العاص شمال الرياض، قريب من الخدمات اليومية ومحطة مترو ساب.',
    descriptionEn:
      'Available furnished studio for monthly rent in Al Arid 1 on Abdullah Bin Al-As Street, North Riyadh, close to daily services and SAB Metro Station.',
    amenitiesAr: ['متاح للسكن الفوري', 'مفروش بالكامل', 'عقد إيجار موثق', 'قرب من الخدمات اليومية'],
    amenitiesEn: ['Available Immediately', 'Fully Furnished', 'Ejar Documented', 'Close to Daily Services'],
    distancesAr: ['15 دقيقة لمطار الملك خالد', '5 كم عن مترو ساب'],
    distancesEn: ['15 min to King Khalid Airport', '5 km to SAB Metro Station'],
  },
  {
    slug: 'al-olaya-1-apt-613-room-hall',
    titleAr: 'العليا 1 - شقة 613 (غرفة وصالة)',
    titleEn: 'Al Olaya 1 — Residence 613 (1 Bedroom & Living)',
    districtId: 7,
    districtAr: 'العليا',
    districtEn: 'Al Olaya',
    buildingId: 13,
    buildingNameAr: 'العليا 1',
    buildingNameEn: 'Al Olaya 1',
    classification: 'room_hall',
    status: 'rented',
    monthlyPrice: 5500,
    rooms: 1,
    halls: 1,
    bathrooms: 1,
    mainImage: 'https://mashimarketing.com/storage/properties/6b13479c05b76.webp',
    gallery: ['https://mashimarketing.com/storage/properties/6b13479c05b76.webp'],
    googleMapsLink: 'https://maps.app.goo.gl/Jj2GxkFA1csfdpFQA?g_st=iw',
    supervisorPhone: '053 957 7702',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'شقة مفروشة غرفة وصالة بتصميم عصري في عمارة العليا 1 بقلب الرياض، مثالية لقربها المباشر من المترو ومراكز الأعمال.',
    descriptionEn:
      'Contemporary furnished one-bedroom residence in Al Olaya 1 in central Riyadh, steps from metro connectivity and business centers.',
    amenitiesAr: ['مفروش بالكامل', 'مطبخ مجهز', 'عقد إيجار موثق'],
    amenitiesEn: ['Fully Furnished', 'Equipped Kitchen', 'Ejar Documented'],
    distancesAr: ['دقيقة مشيًا لمترو وزارة الداخلية', '4 كم لشارع التحلية'],
    distancesEn: ['1-min walk to Ministry of Interior Metro', '4 km to Tahlia Street'],
  },
  {
    slug: 'al-aqeeq-1-apt-208-room-hall',
    titleAr: 'العقيق 1 - شقة 208 (غرفة وصالة)',
    titleEn: 'Al Aqeeq 1 — Residence 208 (1 Bedroom & Living)',
    districtId: 8,
    districtAr: 'العقيق',
    districtEn: 'Al Aqeeq',
    buildingId: 12,
    buildingNameAr: 'العقيق 1',
    buildingNameEn: 'Al Aqeeq 1',
    classification: 'room_hall',
    status: 'rented',
    monthlyPrice: 5000,
    rooms: 1,
    halls: 1,
    bathrooms: 1,
    mainImage: 'https://mashimarketing.com/storage/properties/8VImXhLcVOXSOcFtPQrOB4IPvin0dDkWNC4mhz7t.jpg',
    gallery: ['https://mashimarketing.com/storage/properties/8VImXhLcVOXSOcFtPQrOB4IPvin0dDkWNC4mhz7t.jpg'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'شقة مفروشة غرفة وصالة بتصميم عصري في حي العقيق على بُعد 100 متر من حديقة العقيق و5 دقائق من البوليفارد والمركز المالي (كافد).',
    descriptionEn:
      'Modern furnished one-bedroom apartment in Al Aqeeq, 100m from Al Aqiq Park and 5 minutes from Boulevard Riyadh City and KAFD.',
    amenitiesAr: ['تصميم عصري', 'قرب مباشر من كافد', 'مطبخ مجهز', 'توثيق عقد إيجار'],
    amenitiesEn: ['Contemporary Interiors', '5 min to KAFD', 'Equipped Kitchen', 'Ejar Contract'],
    distancesAr: ['100 متر عن حديقة العقيق', '5 دقائق عن المركز المالي كافد', '5 دقائق عن البوليفارد'],
    distancesEn: ['100m to Al Aqiq Park', '5 min to KAFD', '5 min to Boulevard Riyadh City'],
  },
  {
    slug: 'al-aqeeq-1-apt-112-studio',
    titleAr: 'العقيق 1 - شقة 112 (استديو)',
    titleEn: 'Al Aqeeq 1 — Residence 112 (Studio)',
    districtId: 8,
    districtAr: 'العقيق',
    districtEn: 'Al Aqeeq',
    buildingId: 12,
    buildingNameAr: 'العقيق 1',
    buildingNameEn: 'Al Aqeeq 1',
    classification: 'studio',
    status: 'rented',
    monthlyPrice: 3500,
    rooms: 1,
    halls: 0,
    bathrooms: 1,
    mainImage: 'https://mashimarketing.com/storage/properties/Qg11EhuDuJDRlxa8BpFW4q3HK6OwP4Tbz1EFfSiZ.jpg',
    gallery: ['https://mashimarketing.com/storage/properties/Qg11EhuDuJDRlxa8BpFW4q3HK6OwP4Tbz1EFfSiZ.jpg'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'استوديو مفروش حديث في حي العقيق بالقرب من شارع التحلية والمركز المالي والبوليفارد والخدمات اليومية في شمال الرياض.',
    descriptionEn:
      'Contemporary furnished studio in Al Aqeeq near Tahlia Street, minutes from KAFD, Boulevard, and North Riyadh dining.',
    amenitiesAr: ['مفروش حديث', 'موقع شمال الرياض', 'عقد إيجار موثق'],
    amenitiesEn: ['Modern Furnishings', 'Prime North Riyadh', 'Ejar Contract'],
    distancesAr: ['5 دقائق عن كافد', '100 متر عن حديقة العقيق'],
    distancesEn: ['5 min to KAFD', '100m to Al Aqiq Park'],
  },
  {
    slug: 'al-narjis-1-apt-5-roof-studio',
    titleAr: 'النرجس 1 - شقة 5 (استديو مع سطح خاص)',
    titleEn: 'Al Narjis 1 — Residence 5 (Studio with Roof Terrace)',
    districtId: 4,
    districtAr: 'النرجس',
    districtEn: 'Al Narjis',
    buildingId: 5,
    buildingNameAr: 'النرجس 1',
    buildingNameEn: 'Al Narjis 1',
    classification: 'studio',
    status: 'rented',
    monthlyPrice: 3500,
    rooms: 1,
    halls: 0,
    bathrooms: 1,
    mainImage: 'https://mashimarketing.com/storage/properties/yuIQZNif2e0YegDs8GRHUFqyIeK8yqWaVf5Oxft3.jpg',
    gallery: ['https://mashimarketing.com/storage/properties/yuIQZNif2e0YegDs8GRHUFqyIeK8yqWaVf5Oxft3.jpg'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'استوديو مفروش مع سطح خاص واسع في حي النرجس على شارع مالك بن أنس، قريب من حديقة الملتقى ومحطة مترو ساب والخدمات اليومية.',
    descriptionEn:
      'Furnished studio featuring a private outdoor roof terrace in Al Narjis on Malik bin Anas Street, near Al Multaqa Park and SAB Metro.',
    amenitiesAr: ['سطح خاص', 'مفروش بالكامل', 'عقد إيجار موثق'],
    amenitiesEn: ['Private Roof Terrace', 'Fully Furnished', 'Ejar Contract'],
    distancesAr: ['100 متر عن حديقة الملتقى', '5 كم عن مترو ساب'],
    distancesEn: ['100m to Al Multaqa Park', '5 km to SAB Metro'],
  },
  {
    slug: 'al-malaz-1-apt-2-room-hall',
    titleAr: 'الملز 1 - شقة 2 (غرفة وصالة)',
    titleEn: 'Al Malaz 1 — Residence 2 (1 Bedroom & Living)',
    districtId: 5,
    districtAr: 'الملز - حي جرير',
    districtEn: 'Al Malaz - Jarir',
    buildingId: 8,
    buildingNameAr: 'الملز 1',
    buildingNameEn: 'Al Malaz 1',
    classification: 'room_hall',
    status: 'rented',
    monthlyPrice: 3800,
    rooms: 1,
    halls: 1,
    bathrooms: 1,
    mainImage: 'https://mashimarketing.com/storage/properties/u8pJeUalTxOFRizWBi8f2jFpwKcGbb61OEdiviqA.jpg',
    gallery: ['https://mashimarketing.com/storage/properties/u8pJeUalTxOFRizWBi8f2jFpwKcGbb61OEdiviqA.jpg'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'شقة مفروشة غرفة وصالة ومطبخ وحمام في حي جرير بالملز، قريبة من مستشفى قوى الأمن والمستشفى العسكري ومنتزه الملك عبدالله ومحطة مترو صلاح الدين.',
    descriptionEn:
      'Furnished one-bedroom apartment in Jarir – Al Malaz near Security Forces Hospital, Military Hospital, King Abdullah Park, and Salah Al-Din Metro.',
    amenitiesAr: ['مطبخ مجهز', 'قرب المستشفيات الكبرى', 'عقد إيجار موثق'],
    amenitiesEn: ['Equipped Kitchen', 'Near Major Hospitals', 'Ejar Contract'],
    distancesAr: ['3 كم لمستشفى قوى الأمن', '7 دقائق لمنتزه الملك عبدالله', '2.5 كم لمترو صلاح الدين'],
    distancesEn: ['3 km to Security Forces Hospital', '7 min to King Abdullah Park', '2.5 km to Salah Al-Din Metro'],
  },
  {
    slug: 'al-malaz-1-apt-8-room-hall',
    titleAr: 'الملز 1 - شقة 8 (غرفة وصالة واسعة)',
    titleEn: 'Al Malaz 1 — Residence 8 (Spacious 1BR & Living)',
    districtId: 5,
    districtAr: 'الملز - حي جرير',
    districtEn: 'Al Malaz - Jarir',
    buildingId: 8,
    buildingNameAr: 'الملز 1',
    buildingNameEn: 'Al Malaz 1',
    classification: 'room_hall',
    status: 'rented',
    monthlyPrice: 4500,
    rooms: 1,
    halls: 1,
    bathrooms: 1,
    mainImage: 'https://mashimarketing.com/storage/properties/MijiIxbKgKhNUtORQWUZdAZh1lcZ2Z6JPrbvzJgY.jpg',
    gallery: ['https://mashimarketing.com/storage/properties/MijiIxbKgKhNUtORQWUZdAZh1lcZ2Z6JPrbvzJgY.jpg'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'شقة مفروشة غرفة وصالة واسعة في عمارة الملز 1 بشارع أبي الفضائل العبادي، موقع هادئ ومخدوم على بُعد 3 دقائق مشيًا من محطة باص 303.',
    descriptionEn:
      'Generously proportioned furnished 1-bedroom apartment in Al Malaz 1 on Abu Al Fada’il Al Abbadi Street, a 3-minute walk from Bus Station 303.',
    amenitiesAr: ['مساحة صالة واسعة', 'مطبخ مجهز', 'عقد إيجار موثق'],
    amenitiesEn: ['Spacious Living Area', 'Equipped Kitchen', 'Ejar Contract'],
    distancesAr: ['3 دقائق مشيًا لباص 303', '2.5 كم لمترو صلاح الدين'],
    distancesEn: ['3-min walk to Bus 303', '2.5 km to Salah Al-Din Metro'],
  },
  {
    slug: 'al-munsiyah-1-apt-7-roof',
    titleAr: 'المونسيه 1 - شقة 7 (غرفة وصالة مع سطح)',
    titleEn: 'Al Munsiyah 1 — Residence 7 (1BR with Roof Terrace)',
    districtId: 2,
    districtAr: 'المونسية',
    districtEn: 'Al Munsiyah',
    buildingId: 1,
    buildingNameAr: 'المونسيه 1',
    buildingNameEn: 'Al Munsiyah 1',
    classification: 'room_hall',
    status: 'rented',
    monthlyPrice: 3800,
    rooms: 1,
    halls: 1,
    bathrooms: 1,
    mainImage: 'https://mashimarketing.com/storage/properties/hLFvIQrxGad6Z09g00tVJpYdIVUpQYwsLwVIbNiI.jpg',
    gallery: ['https://mashimarketing.com/storage/properties/hLFvIQrxGad6Z09g00tVJpYdIVUpQYwsLwVIbNiI.jpg'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'شقة مفروشة غرفة وصالة مع سطح خاص في حي المونسية على شارع 381، على بُعد خطوات من التموينات والمغاسل والمدارس.',
    descriptionEn:
      'Furnished one-bedroom apartment with a private roof terrace in Al Munsiyah on Street 381, steps from groceries, laundries, and schools.',
    amenitiesAr: ['سطح خاص', 'مفروش بالكامل', 'حي مخدوم بالكامل'],
    amenitiesEn: ['Private Roof Terrace', 'Fully Furnished', 'Walkable Services'],
    distancesAr: ['شارع 381 المخدوم', 'خطوات من التموينات والمدارس'],
    distancesEn: ['Serviced Street 381', 'Steps from groceries & schools'],
  },
  {
    slug: 'al-munsiyah-1-apt-2-two-bedrooms',
    titleAr: 'المونسيه 1 - شقة 2 (غرفتين وصالة)',
    titleEn: 'Al Munsiyah 1 — Residence 2 (2 Bedrooms & 2 Baths)',
    districtId: 2,
    districtAr: 'المونسية',
    districtEn: 'Al Munsiyah',
    buildingId: 1,
    buildingNameAr: 'المونسيه 1',
    buildingNameEn: 'Al Munsiyah 1',
    classification: 'two_rooms',
    status: 'rented',
    monthlyPrice: 5500,
    rooms: 2,
    halls: 1,
    bathrooms: 2,
    mainImage: 'https://mashimarketing.com/storage/properties/X3vSwpqV2Z5fpA1lZ7XD7RlQqsu5CBsS4cnI3cWR.jpg',
    gallery: ['https://mashimarketing.com/storage/properties/X3vSwpqV2Z5fpA1lZ7XD7RlQqsu5CBsS4cnI3cWR.jpg'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'شقة عائلية مفروشة غرفتين وصالة وحمامين بتصميم عملي مريح في حي المونسية بشمال شرق الرياض.',
    descriptionEn:
      'Family-oriented furnished two-bedroom, two-bathroom apartment with living room in Al Munsiyah, Northeast Riyadh.',
    amenitiesAr: ['حمامان', 'تصميم عائلي رحب', 'مطبخ مجهز', 'عقد إيجار موثق'],
    amenitiesEn: ['2 Full Bathrooms', 'Family Layout', 'Equipped Kitchen', 'Ejar Contract'],
    distancesAr: ['قريب من المدارس والتموينات', 'شمال شرق الرياض'],
    distancesEn: ['Near schools & groceries', 'Northeast Riyadh'],
  },
  {
    slug: 'al-uraija-1-apt-3-room-hall',
    titleAr: 'العريجاء 1 - شقة 3 (غرفة وصالة)',
    titleEn: 'Al Uraija 1 — Residence 3 (1 Bedroom & Living)',
    districtId: 6,
    districtAr: 'العريجاء الغربي',
    districtEn: 'West Al Uraija',
    buildingId: 9,
    buildingNameAr: 'العريجاء 1',
    buildingNameEn: 'Al Uraija 1',
    classification: 'room_hall',
    status: 'rented',
    monthlyPrice: 3500,
    rooms: 1,
    halls: 1,
    bathrooms: 1,
    mainImage: 'https://mashimarketing.com/storage/properties/5nhPWKXzXzPBbwDbn0rCdRiBYBweXaJRPyscp4m2.jpg',
    gallery: ['https://mashimarketing.com/storage/properties/5nhPWKXzXzPBbwDbn0rCdRiBYBweXaJRPyscp4m2.jpg'],
    supervisorPhone: '00966 55 545 8305',
    fallbackPhone: '00966 55 545 8305',
    descriptionAr:
      'شقة مفروشة غرفة وصالة في حي العريجاء الغربي قريبة من الخدمات اليومية والدائري الغربي وحدائق الملك عبدالله العالمية.',
    descriptionEn:
      'Furnished one-bedroom apartment in West Al Uraija close to daily services, Western Ring Road, and King Abdullah International Gardens.',
    amenitiesAr: ['مفروش بالكامل', 'قرب الدائري الغربي', 'عقد إيجار موثق'],
    amenitiesEn: ['Fully Furnished', 'Near Western Ring Rd', 'Ejar Contract'],
    distancesAr: ['300 متر عن الدائري الغربي', '3 كم عن مترو الدوح'],
    distancesEn: ['300m to Western Ring Rd', '3 km to Al Doha Metro'],
  },
];

export const BLOG_CATEGORIES = [
  { id: 'all', labelAr: 'كل المقالات', labelEn: 'All Articles' },
  { id: 'rentals', labelAr: 'الإيجارات', labelEn: 'Property Rentals' },
  { id: 'guides', labelAr: 'دليل ونصائح العقارات', labelEn: 'Real Estate Guides & Tips' },
  { id: 'market', labelAr: 'السوق العقاري السعودي', labelEn: 'Saudi Real Estate Market' },
  { id: 'apartments', labelAr: 'الشقق والفلل', labelEn: 'Apartments & Villas' },
] as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slugAr: 'furnished-apartment-kitchen-riyadh-guide',
    slugEn: 'furnished-apartment-kitchen-riyadh-guide',
    titleAr: 'المطبخ في الشقة المفروشة: ما الذي تجده فعلًا وما تسأل عنه قبل الحجز؟',
    titleEn: 'The Kitchen in a Furnished Apartment: What You Actually Get and What to Ask Before Booking',
    categoryId: 'guides',
    categoryAr: 'دليل ونصائح العقارات',
    categoryEn: 'Real Estate Guides & Tips',
    dateAr: '٢٢ ديسمبر ٢٠٢٦',
    dateEn: 'December 22, 2026',
    readTimeAr: '٥ دقائق للقراءة',
    readTimeEn: '5 min read',
    author: 'Esraa · Mashi Editorial',
    trending: true,
    coverImage: 'https://mashimarketing.com/storage/blog/media/G7ho8wTKbCtoU8miWeNnG1mmeXwEb0RJC8oqZEH8.webp',
    excerptAr:
      'تفتح إعلان شقة مفروشة في الرياض، ترى صورة مطبخ لامع، فتفترض أنك ستطبخ من أول يوم. هذا الدليل العملي يشرح ما الذي يعنيه تجهيز المطبخ فعلًا وما تسأل عنه قبل توقيع العقد.',
    excerptEn:
      'You open a furnished apartment listing in Riyadh, see a gleaming kitchen photo, and assume you can cook on day one. Here is what “equipped” means in practice and what to ask before signing.',
    sections: [
      {
        headingAr: 'لماذا تختلف صورة المطبخ عن الواقع؟',
        headingEn: 'Why the Kitchen Photo Rarely Tells the Full Story',
        paragraphsAr: [
          'المطبخ هو أغلى جزء في تجهيز أي شقة مفروشة، وهو أيضًا أكثر جزء يختصره المعلنون في الصور. صورة واحدة بزاوية واسعة تُظهر خزائن وأرضية، ولا تُظهر ما بداخل الأدراج أو إن كانت الأجهزة تعمل بكفاءة.',
          'النتيجة أن الأسرة التي تخطط للطبخ اليومي تكتشف بعد أسبوع أنها تشتري أدوات بمبلغ لم تحسبه، أو تعتمد على الطعام الجاهز أكثر مما أرادت. الأمر لا يتعلق بالرفاهية بل براحة الحياة اليومية من أول ليلة.',
        ],
        paragraphsEn: [
          'The kitchen is the costliest part of furnishing any residence, and the easiest room to compress into a single wide-angle photograph. A picture shows cabinetry and stone counters, not what sits inside the drawers.',
          'For residents planning to cook daily, verifying kitchen readiness beforehand prevents surprise out-of-pocket expenses and ensures day-one comfort.',
        ],
      },
      {
        headingAr: 'قائمة الأسئلة الأساسية قبل الحجز',
        headingEn: 'Essential Questions to Ask Before Booking',
        paragraphsAr: [
          'في وصف وحدات ماشي مثل العارض 1 والنرجس 1 والملز 1 والعليا 1، نحرص على توضيح تفاصيل تجهيز المطبخ بوضوح، ومع ذلك يُنصح دائمًا بمراجعة النقاط الست التالية أثناء المعاينة:',
        ],
        paragraphsEn: [
          'Across Mashi listings in Al Arid 1, Al Narjis 1, Al Malaz 1, and Al Olaya 1, unit descriptions specify kitchen readiness clearly. During your viewing, confirm these six essentials:',
        ],
        bulletsAr: [
          'أدوات الطبخ: هل تتوفر القدور والمقالي والأطباق وأدوات المائدة بعدد أفراد الأسرة؟',
          'الأجهزة الأساسية: هل الثلاجة والموقد أو الفرن ضمن تجهيز الوحدة وتعمل جميعها؟',
          'مصدر الطاقة: هل الطبخ كهربائي أم غاز، وهل الفواتير مشمولة ضمن الإيجار الشهري؟',
          'مساحة التخزين والتهوية: هل تكفي الخزائن لمؤن الشهر، وهل يتوفر شفاط هواء؟',
          'الصيانة الدورية: من يتحمل صيانة أعطال الأجهزة والسباكة طوال مدة العقد؟',
        ],
        bulletsEn: [
          'Cookware: Are pots, pans, plates, glasses, and utensils stocked for your household size?',
          'Appliances: Are refrigerator, hob/oven, and microwave included and tested?',
          'Energy & Utilities: Is cooking electric or gas, and are electricity, water, and Wi-Fi included?',
          'Storage & Ventilation: Is cabinet capacity adequate, with an extractor hood or window?',
          'Maintenance: Does the building operator cover electrical and plumbing maintenance during the lease?',
        ],
      },
      {
        headingAr: 'المطبخ والفاتورة الشهرية الشاملة',
        headingEn: 'The Kitchen and Your All-Inclusive Monthly Budget',
        paragraphsAr: [
          'جزء مهم من قرار السكن يتعلق بالشفافية في الفاتورة الشهرية. العديد من وحدات ماشي — مثل النرجس 1 والعارض 1 والعليا 1 — تشمل الكهرباء والمياه والإنترنت، بل وتمتد في بعض المباني لتشمل صيانة الكهرباء والسباكة طوال مدة العقد الموثق عبر منصة إيجار.',
        ],
        paragraphsEn: [
          'Transparency around monthly operating costs matters just as much as appliances. Many Mashi residences across Al Narjis 1, Al Arid 1, and Al Olaya 1 include electricity, water, internet, and ongoing maintenance under documented Ejar contracts.',
        ],
      },
    ],
  },
  {
    slugAr: 'two-bedroom-apartment-monthly-rent-riyadh-al-arad',
    slugEn: 'two-bedroom-apartment-monthly-rent-riyadh-al-arad',
    titleAr: 'شقة غرفتين وصالة للإيجار الشهري في الرياض: وحدة العارض 1 المتاحة الآن بـ5,000 ريال',
    titleEn: 'Two-Bedroom Apartment for Monthly Rent in Riyadh: Al Arid 1 at 5,000 SAR',
    categoryId: 'rentals',
    categoryAr: 'الإيجارات',
    categoryEn: 'Property Rentals',
    dateAr: '٢٢ ديسمبر ٢٠٢٦',
    dateEn: 'December 22, 2026',
    readTimeAr: '٤ دقائق للقراءة',
    readTimeEn: '4 min read',
    author: 'Esraa · Mashi Editorial',
    trending: true,
    coverImage: 'https://mashimarketing.com/storage/blog/media/2TOUCn9WoSpYeRYwfJLlrWlUVHAZLvjxFP7z3Lxh.webp',
    excerptAr:
      'تبحث عن شقة غرفتين وصالة للإيجار الشهري في شمال الرياض؟ قراءة تفصيلية لما تقدمه شقة العارض 1 بسعر 5,000 ريال شهريًا شامل المرافق والدخول الذكي.',
    excerptEn:
      'Searching for a two-bedroom monthly apartment in North Riyadh? A clear breakdown of what Al Arid 1 Residence 4 delivers at SAR 5,000/month with inclusive utilities and smart access.',
    sections: [
      {
        headingAr: 'ماذا يشمل مبلغ 5,000 ريال شهريًا في العارض 1؟',
        headingEn: 'What SAR 5,000/Month Actually Includes at Al Arid 1',
        paragraphsAr: [
          'عند مقارنة الإعلانات في شمال الرياض، غالبًا ما يخفي السعر المبدئي تكاليف الكهرباء والإنترنت والماء ورسوم التوثيق. في شقة 4 بعمارة العارض 1، يشمل الإيجار الشهري 5,000 ريال جميع الفواتير الأساسية مع دخول ذكي وتلفزيون 65 بوصة ومطبخ متكامل.',
          'كما تتوفر خيارات مرنة للتعاقد النصف سنوي بقيمة 29,000 ريال أو السنوي بقيمة 55,000 ريال موثقة رسميًا عبر منصة إيجار.',
        ],
        paragraphsEn: [
          'When comparing North Riyadh listings, headline rents often exclude electricity, water, and internet. At Al Arid 1 Residence 4, the SAR 5,000 monthly rate bundles core utilities alongside smart entry, a 65-inch TV, and a fully stocked kitchen.',
          'Longer-term residents can also lock in preferred rates at SAR 29,000 semi-annually or SAR 55,000 annually via Ejar.',
        ],
      },
    ],
  },
  {
    slugAr: 'apartments-3000-riyadh',
    slugEn: 'apartments-3000-riyadh',
    titleAr: 'شقق بـ3000 ريال في الرياض: ماذا تحصل عليه فعلًا في العليا والعريجاء والنرجس؟',
    titleEn: 'Apartments at SAR 3,000 in Riyadh: What You Actually Get in Al Olaya, Al Uraija, and Al Narjis',
    categoryId: 'rentals',
    categoryAr: 'الإيجارات',
    categoryEn: 'Property Rentals',
    dateAr: '٢٢ ديسمبر ٢٠٢٦',
    dateEn: 'December 22, 2026',
    readTimeAr: '٦ دقائق للقراءة',
    readTimeEn: '6 min read',
    author: 'Esraa · Mashi Editorial',
    trending: true,
    coverImage: 'https://mashimarketing.com/storage/blog/media/dTx46ZCTTuU6fDKDiTYxlrkzdDMYoRYK379eUm0I.webp',
    excerptAr:
      'ثلاثة آلاف ريال شهريًا رقم يتكرر كثيرًا في بحث المستأجرين في الرياض. مقارنة واقعية بين العليا والعارض والنرجس والعريجاء لمساعدتك على اختيار الحي الأنسب.',
    excerptEn:
      'SAR 3,000/month is one of Riyadh’s most searched rental benchmarks. A candid comparison across Al Olaya, Al Arid, Al Narjis, and West Al Uraija.',
    sections: [
      {
        headingAr: 'الموازنة بين الموقع والمساحة في أحياء الرياض',
        headingEn: 'Balancing Location and Space Across Riyadh Districts',
        paragraphsAr: [
          'في قلب الرياض بحي العليا (العليا 1 - شقة 615)، تمنحك ميزانية 3,000 ريال شهريًا استوديو مفروشًا على بُعد دقيقة مشيًا من مترو وزارة الداخلية. أما في شمال الرياض بحي العارض أو النرجس، فتحصل على هدوء الأحياء الجديدة وقرب الحدائق وطريق المطار.',
        ],
        paragraphsEn: [
          'In central Al Olaya (Al Olaya 1, Residence 615), SAR 3,000/month places you in a furnished studio one minute from Ministry of Interior Metro. In North Riyadh (Al Arid and Al Narjis), the same tier trades downtown proximity for calm residential avenues and airport connectivity.',
        ],
      },
    ],
  },
  {
    slugAr: 'second-floor-no-lift-furnished-flat-riyadh',
    slugEn: 'second-floor-no-lift-furnished-flat-riyadh',
    titleAr: 'دور ثانٍ بلا مصعد: ماذا تسأل قبل حجز شقة مفروشة في الرياض؟',
    titleEn: 'A Second Floor Without a Lift: What to Ask Before Booking a Furnished Flat',
    categoryId: 'apartments',
    categoryAr: 'الشقق والفلل',
    categoryEn: 'Apartments & Villas',
    dateAr: '٢١ ديسمبر ٢٠٢٦',
    dateEn: 'December 21, 2026',
    readTimeAr: '٤ دقائق للقراءة',
    readTimeEn: '4 min read',
    author: 'Esraa · Mashi Editorial',
    trending: false,
    coverImage: 'https://mashimarketing.com/storage/blog/media/abJuvDA1erhZNZBNo8feTw2dzEY6Q6oyYWkAVq2Q.webp',
    excerptAr:
      'تفاصيل الدور والمصعد ومواقف السيارات قد تبدو ثانوية عند استعراض الصور، لكنها تصنع الفارق الأكبر في راحتك اليومية عند نقل الحقائب والمشتريات.',
    excerptEn:
      'Floor level, elevator access, and parking details rarely show up in interior photos—yet they shape everyday comfort more than almost any finish.',
    sections: [
      {
        headingAr: 'أسئلة الوصول والحركة داخل المبنى',
        headingEn: 'Building Access Questions Worth Asking Early',
        paragraphsAr: [
          'قبل اعتماد الحجز، تحقق دائمًا من رقم الدور، توفر المصعد، عرض المداخل، وقرب المواقف المخصصة من باب العمارة — خصوصًا للعائلات أو الإقامات الطويلة.',
        ],
        paragraphsEn: [
          'Before committing to a lease, verify floor number, elevator availability, entryway width, and proximity to parking—especially for families or multi-month stays.',
        ],
      },
    ],
  },
  {
    slugAr: 'reading-monthly-lease-clause-by-clause-riyadh',
    slugEn: 'reading-monthly-lease-clause-by-clause-riyadh',
    titleAr: 'قراءة عقد الإيجار الشهري سطرًا بسطر: ستة بنود تحميك في الرياض',
    titleEn: 'Reading a Monthly Lease Clause by Clause: Six Clauses That Protect You in Riyadh',
    categoryId: 'market',
    categoryAr: 'السوق العقاري السعودي',
    categoryEn: 'Saudi Real Estate Market',
    dateAr: '٢١ ديسمبر ٢٠٢٦',
    dateEn: 'December 21, 2026',
    readTimeAr: '٥ دقائق للقراءة',
    readTimeEn: '5 min read',
    author: 'Esraa · Mashi Editorial',
    trending: false,
    coverImage: 'https://mashimarketing.com/storage/blog/media/TIrdBfBW7if6OS4YjUCSZ34KNqCGxx2zWoN89w6V.webp',
    excerptAr:
      'دليل واضح لقراءة بنود عقد الإيجار الشهري الموثق في منصة إيجار: من التأمين المسترد وشمولية الفواتير حتى شروط التجديد والإخلاء.',
    excerptEn:
      'A clear walkthrough of the six clauses every Riyadh tenant should review inside an Ejar monthly contract: security deposits, included utilities, maintenance, and renewal terms.',
    sections: [
      {
        headingAr: 'لماذا يحميك التوثيق الرسمي عبر منصة إيجار؟',
        headingEn: 'Why Official Ejar Documentation Protects Both Parties',
        paragraphsAr: [
          'توثيق العقد عبر منصة إيجار يضمن وضوح القيمة الإيجارية، وتواريخ السداد، والخدمات المشمولة، ومسؤولية الصيانة دون أي وعود شفهية غير موثقة.',
        ],
        paragraphsEn: [
          'Formalizing your lease via Saudi Arabia’s Ejar platform locks in rent amounts, payment schedules, included utilities, and maintenance responsibilities in writing.',
        ],
      },
    ],
  },
  {
    slugAr: 'al-aqiq-or-al-arad-monthly-housing-north-riyadh',
    slugEn: 'al-aqiq-or-al-arad-monthly-housing-north-riyadh',
    titleAr: 'العقيق أم العارض؟ سكن شهري في شمال الرياض بين 3,000 و5,000 ريال',
    titleEn: 'Al Aqeeq or Al Arid? Monthly Housing in North Riyadh from 3,000 to 5,000 SAR',
    categoryId: 'market',
    categoryAr: 'السوق العقاري السعودي',
    categoryEn: 'Saudi Real Estate Market',
    dateAr: '٢٠ ديسمبر ٢٠٢٦',
    dateEn: 'December 20, 2026',
    readTimeAr: '٥ دقائق للقراءة',
    readTimeEn: '5 min read',
    author: 'Esraa · Mashi Editorial',
    trending: false,
    coverImage: 'https://mashimarketing.com/storage/blog/media/GsZReYet82PwzCMSxyEuHOYSghD8c50MgYKWfSq8.webp',
    excerptAr:
      'مقارنة مباشرة بين حي العقيق (قرب كافد والبوليفارد) وحي العارض (الهدوء وقرب المطار) لمساعدتك في اختيار الأنسب لأسلوب حياتك وميزانيتك.',
    excerptEn:
      'A side-by-side comparison of Al Aqeeq (minutes to KAFD and Boulevard) versus Al Arid (quiet streets and rapid airport access) across the SAR 3,000–5,000 monthly range.',
    sections: [
      {
        headingAr: 'متى تختار العقيق ومتى تختار العارض؟',
        headingEn: 'Choosing Between Al Aqeeq and Al Arid',
        paragraphsAr: [
          'إذا كان عملك اليومي في المركز المالي (كافد) أو تفضل القرب المباشر من البوليفارد وحديقة العقيق، فإن العقيق 1 يمنحك ميزة الوقت اليومي. أما إن كنت تبحث عن مساحة أوسع بسعر أقل وهدوء عائلي وقرب من المطار، فإن مجمعات العارض 1–3 تمثل الخيار الأمثل.',
        ],
        paragraphsEn: [
          'If your daily commute centers on KAFD or you want 5-minute access to Boulevard Riyadh City, Al Aqeeq 1 saves hours every week. If larger layouts, quieter streets, and 15-minute airport proximity top your list, Al Arid 1–3 deliver exceptional value.',
        ],
      },
    ],
  },
];

export const ABOUT_CONTENT = {
  eyebrowAr: 'عن الشركة',
  eyebrowEn: 'ABOUT MASHI',
  titleAr: 'شركة ماشي للتسويق العقاري',
  titleEn: 'Mashi Real Estate Marketing',
  bodyAr:
    'شركة ماشي شركة سعودية متخصصة في تشغيل وإدارة الشقق المفروشة وتأجير الوحدات السكنية بأسلوب عصري يلبي احتياجات الأفراد والعائلات. نحرص على تقديم وحدات سكنية مجهزة بمواقع مميزة، مع اهتمام عالٍ بالنظافة والراحة وسهولة الحجز وخدمة العملاء، لنوفّر تجربة سكن عملية ومريحة تجمع بين الجودة والسعر المناسب.',
  bodyEn:
    'Mashi is a Saudi real estate company specializing in operating and managing fully furnished apartments and residential rentals with a contemporary standard tailored for individuals and families. We deliver move-in ready residences in distinguished Riyadh locations—combining cleanliness, effortless booking, transparent Ejar leases, and attentive hospitality.',
  visionAr:
    'نسعى لأن نكون الخيار الأول في تشغيل وإدارة الشقق المفروشة في الرياض عبر تقديم معيار سكني راقٍ يوازن بين جودة الضيافة ووضوح الإجراءات وقيمة الموقع.',
  visionEn:
    'Our vision is to be Riyadh’s foremost operator of managed furnished apartments—setting a refined residential benchmark uniting hospitality-grade care, transparent leasing, and prime urban locations.',
  image: 'https://mashimarketing.com/storage/sliders/eIt2iYT4aAQLACIetr0FgD3J4AJUDTsuXg9r1P3c.jpg',
  pillars: [
    {
      index: '01',
      titleAr: 'استشارات عقارية مخصصة',
      titleEn: 'Personalized Real Estate Consulting',
      descAr: 'نساعدك في اختيار الحي والمجمع والوحدة الأنسب لطبيعة عملك وميزانيتك ومدة إقامتك.',
      descEn: 'Tailored guidance matching your commute, lifestyle, budget, and lease horizon to the ideal Riyadh district.',
    },
    {
      index: '02',
      titleAr: 'وصول حصري لوحدات ومجمعات مُدارة',
      titleEn: 'Exclusive Access to Managed Residences',
      descAr: 'محفظة مباشرة تضم 190 وحدة سكنية في 11 عمارة ومجمعًا سكنيًا بمواقع منتقاة في الرياض.',
      descEn: 'Direct portfolio access to 190 residences across 11 curated buildings without middleman friction.',
    },
    {
      index: '03',
      titleAr: 'إدارة أملاك متكاملة وشفافة',
      titleEn: 'Comprehensive & Transparent Management',
      descAr: 'عقود موثقة عبر منصة إيجار، مشرفون مخصصون لكل مجمع، ووضوح تام في الفواتير والخدمات.',
      descEn: 'Ejar-documented contracts, dedicated on-site building supervisors, and full clarity on utilities and maintenance.',
    },
  ],
};

export const WHY_CHOOSE_US = [
  {
    index: '01',
    titleAr: 'إرشادات الخبراء',
    titleEn: 'Expert Guidance',
    descAr:
      'فريق متخصص بمعرفة دقيقة بأحياء الرياض وشبكة المترو والمراكز الحيوية لتوجيهك نحو القرار السكني الأدق.',
    descEn:
      'Specialists with deep street-level knowledge of Riyadh districts, metro corridors, and urban amenities guiding every decision.',
  },
  {
    index: '02',
    titleAr: 'خدمة مخصصة',
    titleEn: 'Custom Service',
    descAr:
      'خيارات مرنة بين الاستديوهات الفندقية وشقق الغرفة والغرفتين، بعقود شهرية أو نصف سنوية أو سنوية تناسب جدولك.',
    descEn:
      'Flexible choices across studios, 1BR, and 2BR residences with monthly, semi-annual, or annual terms aligned to your schedule.',
  },
  {
    index: '03',
    titleAr: 'عملية شفافة',
    titleEn: 'Transparent Process',
    descAr:
      'أسعار واضحة دون رسوم خفية، وتوثيق رسمي فوري عبر منصة إيجار يضمن حقوق المستأجر والمالك بالكامل.',
    descEn:
      'Upfront pricing with zero hidden fees and official Ejar lease documentation protecting every agreement from day one.',
  },
  {
    index: '04',
    titleAr: 'دعم استثنائي',
    titleEn: 'Exceptional Support',
    descAr:
      'مشرفون متواجدون للمعاينة الفورية، وقنوات تواصل مباشرة للصيانة وخدمة السكان طوال فترة إقامتك.',
    descEn:
      'Dedicated building supervisors for swift viewings and responsive resident care throughout your entire stay.',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    nameAr: 'جود',
    nameEn: 'Joud',
    cityAr: 'الرياض',
    cityEn: 'Riyadh',
    rating: 5,
    quoteAr: '«اتعاملت معهم ومررررررررررررررررررررررررره كويسين»',
    quoteEn: '“I dealt with the Mashi team and they were genuinely wonderful from start to finish.”',
    verifiedNoteAr: 'تقييم موثق من عملاء ماشي',
    verifiedNoteEn: 'Verified Mashi Resident Review',
  },
  {
    id: 2,
    nameAr: 'محمد كشك',
    nameEn: 'Mohammed Kashk',
    cityAr: 'الطائف',
    cityEn: 'Taif',
    rating: 5,
    quoteAr: '«مرة راااااااااائع»',
    quoteEn: '“Truly outstanding experience and residence quality.”',
    verifiedNoteAr: 'تقييم موثق من عملاء ماشي',
    verifiedNoteEn: 'Verified Mashi Resident Review',
  },
  {
    id: 3,
    nameAr: 'محمد سليمان',
    nameEn: 'Mohammed Sulaiman',
    cityAr: 'الرياض',
    cityEn: 'Riyadh',
    rating: 5,
    quoteAr: '«تجربة متميزة وخدمة راقية — ❤❤»',
    quoteEn: '“Exceptional experience and warm hospitality — ❤❤”',
    verifiedNoteAr: 'تقييم موثق من عملاء ماشي',
    verifiedNoteEn: 'Verified Mashi Resident Review',
  },
];

export function formatClassification(classification: Classification, locale: 'ar' | 'en'): string {
  const map: Record<Classification, { ar: string; en: string }> = {
    studio: { ar: 'استديو', en: 'Studio' },
    room_hall: { ar: 'غرفة وصالة', en: '1 Bed & Living' },
    two_rooms: { ar: 'غرفتين وصالة', en: '2 Beds & Living' },
  };
  return map[classification][locale];
}

export function formatPrice(amount: number, locale: 'ar' | 'en'): string {
  const formatted = amount.toLocaleString('en-US');
  return locale === 'ar' ? `${formatted} ر.س` : `SAR ${formatted}`;
}
