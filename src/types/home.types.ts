export interface HeroFeatureItem {
  id: string;
  title: string;
}

export interface SearchFilterState {
  query: string;
  city: string;
  specialty: string;
  insurance: string;
}

export interface SearchOption {
  label: string;
  value: string;
}
