export interface Doctor {
  id: string;
  name: string;
  nameUrdu: string;
  title: string;
  titleUrdu: string;
  degrees: string;
  degreesUrdu: string;
  hospital: string;
  hospitalUrdu: string;
  image: string;
  qualification: string;
  experience: string;
  specialization: string;
  departmentUrdu: string;
  showWhatsApp?: boolean;
}

export interface DiseaseService {
  id: number;
  englishName: string;
  urduName: string;
  category?: string;
  descriptionUrdu?: string;
}

export interface HealthTip {
  id: number;
  titleEnglish: string;
  titleUrdu: string;
  tipEnglish: string;
  tipUrdu: string;
}

export interface PackageService {
  id: string;
  title: string;
  price: string;
  descriptionUrdu: string;
  descriptionEnglish: string;
  features: string[];
}

export interface PatientReview {
  id: number;
  patientName: string;
  location: string;
  rating: number;
  reviewEnglish: string;
  reviewUrdu: string;
  date: string;
}

export interface BlogPost {
  id: number;
  title: string;
  urduTitle: string;
  image: string;
  shortDescriptionUrdu: string;
  fullArticleEnglish: string;
  fullArticleUrdu: string;
  author: string;
  readTime: string;
  date: string;
}

export interface AppointmentFormData {
  doctor: string;
  patientName: string;
  phone: string;
  service: string;
  location: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

export type MediaType = 'channel' | 'video';
export type MediaPlatform = 'youtube' | 'tiktok' | 'facebook' | 'instagram' | 'other';

export interface DoctorMediaItem {
  id: string;
  doctorId: string;
  mediaType: MediaType;
  platform: MediaPlatform;
  title: string;
  url: string;
  description: string;
  published: boolean;
  createdAt?: { seconds: number; nanoseconds: number } | null;
  updatedAt?: { seconds: number; nanoseconds: number } | null;
}

export interface DoctorMediaInput {
  doctorId: string;
  mediaType: MediaType;
  platform: MediaPlatform;
  title: string;
  url: string;
  description: string;
  published: boolean;
}

// Synchronized verbatim with firebase-blueprint.json
export const MEDIA_CONSTRAINTS = {
  doctorIds: [
    'dr-rizwan-mushtaq',
    'dr-mahar-imran-shafi-gutt',
    'dr-muhammad-saqib',
    'dr-muhammad-sajjad-dasti',
  ] as const,
  mediaTypes: ['channel', 'video'] as const,
  platforms: ['youtube', 'tiktok', 'facebook', 'instagram', 'other'] as const,
  titleMin: 2,
  titleMax: 120,
  urlMin: 8,
  urlMax: 500,
  urlPattern: '^https?://.+',
  descriptionMax: 400,
} as const;
