import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  DoctorMediaInput,
  DoctorMediaItem,
  MEDIA_CONSTRAINTS,
  MediaPlatform,
} from '../types';
import { db, handleFirestoreError, OperationType } from './firebase';

const COLLECTION_NAME = 'doctorMedia';
const urlRegex = new RegExp(MEDIA_CONSTRAINTS.urlPattern);

export function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export function detectPlatform(rawUrl: string): MediaPlatform {
  const lower = rawUrl.toLowerCase();
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
  if (lower.includes('tiktok.com')) return 'tiktok';
  if (lower.includes('facebook.com') || lower.includes('fb.watch') || lower.includes('fb.com')) {
    return 'facebook';
  }
  if (lower.includes('instagram.com') || lower.includes('instagr.am')) return 'instagram';
  return 'other';
}

export function extractYouTubeVideoId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host.endsWith('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = parsed.pathname.split('/').filter(Boolean);
      if (['shorts', 'embed', 'live'].includes(parts[0]) && parts[1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[1])) {
        return parts[1];
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeMediaInput(input: DoctorMediaInput): DoctorMediaInput {
  return {
    doctorId: input.doctorId.trim(),
    mediaType: input.mediaType,
    platform: input.platform,
    title: input.title.trim().slice(0, MEDIA_CONSTRAINTS.titleMax),
    url: normalizeUrl(input.url).slice(0, MEDIA_CONSTRAINTS.urlMax),
    description: input.description.trim().slice(0, MEDIA_CONSTRAINTS.descriptionMax),
    published: Boolean(input.published),
  };
}

export function validateMediaInput(input: DoctorMediaInput): string | null {
  if (!(MEDIA_CONSTRAINTS.doctorIds as readonly string[]).includes(input.doctorId)) {
    return 'Please select a valid doctor.';
  }
  if (!(MEDIA_CONSTRAINTS.mediaTypes as readonly string[]).includes(input.mediaType)) {
    return 'Please choose Channel or Video.';
  }
  if (!(MEDIA_CONSTRAINTS.platforms as readonly string[]).includes(input.platform)) {
    return 'Please select a valid platform.';
  }
  if (input.title.length < MEDIA_CONSTRAINTS.titleMin) {
    return 'Title must be at least 2 characters.';
  }
  if (input.title.length > MEDIA_CONSTRAINTS.titleMax) {
    return `Title must be under ${MEDIA_CONSTRAINTS.titleMax} characters.`;
  }
  if (
    input.url.length < MEDIA_CONSTRAINTS.urlMin ||
    input.url.length > MEDIA_CONSTRAINTS.urlMax ||
    !urlRegex.test(input.url)
  ) {
    return 'Please enter a valid https:// or http:// link.';
  }
  if (input.description.length > MEDIA_CONSTRAINTS.descriptionMax) {
    return `Description must be under ${MEDIA_CONSTRAINTS.descriptionMax} characters.`;
  }
  return null;
}

function sortByCreatedDesc(items: DoctorMediaItem[]): DoctorMediaItem[] {
  return [...items].sort((a, b) => {
    const aTime = a.createdAt?.seconds ?? 0;
    const bTime = b.createdAt?.seconds ?? 0;
    return bTime - aTime;
  });
}

function mapDocToItem(id: string, data: Record<string, unknown>): DoctorMediaItem {
  return {
    id,
    doctorId: String(data.doctorId ?? ''),
    mediaType: (data.mediaType === 'channel' ? 'channel' : 'video'),
    platform: (MEDIA_CONSTRAINTS.platforms as readonly string[]).includes(String(data.platform))
      ? (data.platform as MediaPlatform)
      : 'other',
    title: String(data.title ?? ''),
    url: String(data.url ?? ''),
    description: String(data.description ?? ''),
    published: Boolean(data.published),
    createdAt: (data.createdAt as { seconds: number; nanoseconds: number } | null) ?? null,
    updatedAt: (data.updatedAt as { seconds: number; nanoseconds: number } | null) ?? null,
  };
}

export async function fetchPublishedMedia(): Promise<DoctorMediaItem[]> {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where('published', '==', true),
      limit(100)
    );
    const snapshot = await getDocs(q);
    return sortByCreatedDesc(snapshot.docs.map((d) => mapDocToItem(d.id, d.data())));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
  }
}

export async function fetchAllMedia(): Promise<DoctorMediaItem[]> {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where('published', 'in', [true, false]),
      limit(100)
    );
    const snapshot = await getDocs(q);
    return sortByCreatedDesc(snapshot.docs.map((d) => mapDocToItem(d.id, d.data())));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
  }
}

export async function createMedia(rawInput: DoctorMediaInput): Promise<DoctorMediaItem> {
  const clean = sanitizeMediaInput(rawInput);
  const validationError = validateMediaInput(clean);
  if (validationError) {
    throw new Error(validationError);
  }

  try {
    const ref = await addDoc(collection(db, COLLECTION_NAME), {
      ...clean,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    const nowSec = Math.floor(Date.now() / 1000);
    return {
      id: ref.id,
      ...clean,
      createdAt: { seconds: nowSec, nanoseconds: 0 },
      updatedAt: { seconds: nowSec, nanoseconds: 0 },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, COLLECTION_NAME);
  }
}

export async function updateMedia(id: string, rawInput: DoctorMediaInput): Promise<DoctorMediaItem> {
  const clean = sanitizeMediaInput(rawInput);
  const validationError = validateMediaInput(clean);
  if (validationError) {
    throw new Error(validationError);
  }

  const docPath = `${COLLECTION_NAME}/${id}`;
  try {
    await updateDoc(doc(db, COLLECTION_NAME, id), {
      ...clean,
      updatedAt: serverTimestamp(),
    });
    const nowSec = Math.floor(Date.now() / 1000);
    return {
      id,
      ...clean,
      updatedAt: { seconds: nowSec, nanoseconds: 0 },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteMedia(id: string): Promise<void> {
  const docPath = `${COLLECTION_NAME}/${id}`;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
