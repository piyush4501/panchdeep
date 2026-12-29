export type CityCategory = 'sacred' | 'metro' | 'north' | 'west_central' | 'south_east';

export interface IndianCity {
  id: string;
  en: string;
  hi: string;
  state: string;
  stateHi: string;
  category: CityCategory;
  lat: number;
  lon: number;
}

export const CITY_CATEGORIES: { id: CityCategory; en: string; hi: string }[] = [
  { id: 'sacred', en: 'Sacred Tirthas', hi: 'पावन तीर्थ नगर' },
  { id: 'metro', en: 'Major Metros', hi: 'प्रमुख महानगर' },
  { id: 'north', en: 'North India', hi: 'उत्तर भारत' },
  { id: 'west_central', en: 'West & Central', hi: 'पश्चिम एवं मध्य भारत' },
  { id: 'south_east', en: 'South & East', hi: 'दक्षिण एवं पूर्व भारत' },
];

export const CITIES: IndianCity[] = [
  // Sacred Tirthas
  { id: 'varanasi', en: 'Varanasi (Kashi)', hi: 'वाराणसी (काशी)', state: 'Uttar Pradesh', stateHi: 'उत्तर प्रदेश', category: 'sacred', lat: 25.3176, lon: 82.9739 },
  { id: 'ayodhya', en: 'Ayodhya', hi: 'अयोध्या', state: 'Uttar Pradesh', stateHi: 'उत्तर प्रदेश', category: 'sacred', lat: 26.7922, lon: 82.1998 },
  { id: 'ujjain', en: 'Ujjain', hi: 'उज्जैन', state: 'Madhya Pradesh', stateHi: 'मध्य प्रदेश', category: 'sacred', lat: 23.1765, lon: 75.7885 },
  { id: 'prayagraj', en: 'Prayagraj', hi: 'प्रयागराज', state: 'Uttar Pradesh', stateHi: 'उत्तर प्रदेश', category: 'sacred', lat: 25.4358, lon: 81.8463 },
  { id: 'haridwar', en: 'Haridwar', hi: 'हरिद्वार', state: 'Uttarakhand', stateHi: 'उत्तराखंड', category: 'sacred', lat: 29.9457, lon: 78.1642 },
  { id: 'mathura', en: 'Mathura', hi: 'मथुरा', state: 'Uttar Pradesh', stateHi: 'उत्तर प्रदेश', category: 'sacred', lat: 27.4924, lon: 77.6737 },
  { id: 'puri', en: 'Puri', hi: 'पुरी', state: 'Odisha', stateHi: 'ओडिशा', category: 'sacred', lat: 19.8135, lon: 85.8312 },
  { id: 'tirupati', en: 'Tirupati', hi: 'तिरुपति', state: 'Andhra Pradesh', stateHi: 'आंध्र प्रदेश', category: 'sacred', lat: 13.6288, lon: 79.4192 },

  // Major Metros
  { id: 'delhi', en: 'New Delhi', hi: 'नई दिल्ली', state: 'Delhi', stateHi: 'दिल्ली', category: 'metro', lat: 28.6139, lon: 77.2090 },
  { id: 'mumbai', en: 'Mumbai', hi: 'मुंबई', state: 'Maharashtra', stateHi: 'महाराष्ट्र', category: 'metro', lat: 19.0760, lon: 72.8777 },
  { id: 'bengaluru', en: 'Bengaluru', hi: 'बेंगलुरु', state: 'Karnataka', stateHi: 'कर्नाटक', category: 'metro', lat: 12.9716, lon: 77.5946 },
  { id: 'kolkata', en: 'Kolkata', hi: 'कोलकाता', state: 'West Bengal', stateHi: 'पश्चिम बंगाल', category: 'metro', lat: 22.5726, lon: 88.3639 },
  { id: 'chennai', en: 'Chennai', hi: 'चेन्नई', state: 'Tamil Nadu', stateHi: 'तमिलनाडु', category: 'metro', lat: 13.0827, lon: 80.2707 },
  { id: 'hyderabad', en: 'Hyderabad', hi: 'हैदराबाद', state: 'Telangana', stateHi: 'तेलंगाना', category: 'metro', lat: 17.3850, lon: 78.4867 },
  { id: 'pune', en: 'Pune', hi: 'पुणे', state: 'Maharashtra', stateHi: 'महाराष्ट्र', category: 'metro', lat: 18.5204, lon: 73.8567 },
  { id: 'ahmedabad', en: 'Ahmedabad', hi: 'अहमदाबाद', state: 'Gujarat', stateHi: 'गुजरात', category: 'metro', lat: 23.0225, lon: 72.5714 },

  // North India
  { id: 'jaipur', en: 'Jaipur', hi: 'जयपुर', state: 'Rajasthan', stateHi: 'राजस्थान', category: 'north', lat: 26.9124, lon: 75.7873 },
  { id: 'lucknow', en: 'Lucknow', hi: 'लखनऊ', state: 'Uttar Pradesh', stateHi: 'उत्तर प्रदेश', category: 'north', lat: 26.8467, lon: 80.9462 },
  { id: 'kanpur', en: 'Kanpur', hi: 'कानपुर', state: 'Uttar Pradesh', stateHi: 'उत्तर प्रदेश', category: 'north', lat: 26.4499, lon: 80.3319 },
  { id: 'chandigarh', en: 'Chandigarh', hi: 'चंडीगढ़', state: 'Chandigarh', stateHi: 'चंडीगढ़', category: 'north', lat: 30.7333, lon: 76.7794 },
  { id: 'amritsar', en: 'Amritsar', hi: 'अमृतसर', state: 'Punjab', stateHi: 'पंजाब', category: 'north', lat: 31.6340, lon: 74.8723 },
  { id: 'dehradun', en: 'Dehradun', hi: 'देहरादून', state: 'Uttarakhand', stateHi: 'उत्तराखंड', category: 'north', lat: 30.3165, lon: 78.0322 },
  { id: 'jodhpur', en: 'Jodhpur', hi: 'जोधपुर', state: 'Rajasthan', stateHi: 'राजस्थान', category: 'north', lat: 26.2389, lon: 73.0243 },

  // West & Central India
  { id: 'indore', en: 'Indore', hi: 'इंदौर', state: 'Madhya Pradesh', stateHi: 'मध्य प्रदेश', category: 'west_central', lat: 22.7196, lon: 75.8577 },
  { id: 'bhopal', en: 'Bhopal', hi: 'भोपाल', state: 'Madhya Pradesh', stateHi: 'मध्य प्रदेश', category: 'west_central', lat: 23.2599, lon: 77.4126 },
  { id: 'nagpur', en: 'Nagpur', hi: 'नागपुर', state: 'Maharashtra', stateHi: 'महाराष्ट्र', category: 'west_central', lat: 21.1458, lon: 79.0882 },
  { id: 'surat', en: 'Surat', hi: 'सूरत', state: 'Gujarat', stateHi: 'गुजरात', category: 'west_central', lat: 21.1702, lon: 72.8311 },

  // South & East India
  { id: 'patna', en: 'Patna', hi: 'पटना', state: 'Bihar', stateHi: 'बिहार', category: 'south_east', lat: 25.5941, lon: 85.1376 },
  { id: 'ranchi', en: 'Ranchi', hi: 'रांची', state: 'Jharkhand', stateHi: 'झारखंड', category: 'south_east', lat: 23.3441, lon: 85.3096 },
  { id: 'bhubaneswar', en: 'Bhubaneswar', hi: 'भुवनेश्वर', state: 'Odisha', stateHi: 'ओडिशा', category: 'south_east', lat: 20.2961, lon: 85.8245 },
  { id: 'guwahati', en: 'Guwahati', hi: 'गुवाहाटी', state: 'Assam', stateHi: 'असम', category: 'south_east', lat: 26.1445, lon: 91.7362 },
  { id: 'kochi', en: 'Kochi', hi: 'कोच्चि', state: 'Kerala', stateHi: 'केरल', category: 'south_east', lat: 9.9312, lon: 76.2673 },
];

export function getCityById(id: string | undefined): IndianCity {
  return CITIES.find((c) => c.id === id) ?? CITIES.find((c) => c.id === 'delhi') ?? CITIES[0];
}
