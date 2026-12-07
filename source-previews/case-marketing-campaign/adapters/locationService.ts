import {COUNTRY_LOCATIONS} from '@/constants/locations';
export const suggestLocations=async({query}:{query:string})=>COUNTRY_LOCATIONS.filter(item=>item.name.toLowerCase().includes((query||'').toLowerCase()));
