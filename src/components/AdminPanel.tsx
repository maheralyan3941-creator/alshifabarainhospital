import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Radio,
  RefreshCw,
  Trash2,
  Video,
  AlertCircle,
} from 'lucide-react';
import { DOCTORS } from '../data/doctorsData';
import {
  DoctorMediaInput,
  DoctorMediaItem,
  MEDIA_CONSTRAINTS,
  MediaPlatform,
  MediaType,
} from '../types';
import {
  createMedia,
  deleteMedia,
  detectPlatform,
  extractYouTubeVideoId,
  fetchAllMedia,
  sanitizeMediaInput,
  updateMedia,
  validateMediaInput,
} from '../lib/mediaService';

const EMPTY_FORM: DoctorMediaInput = {
  doctorId: DOCTORS[0].id,
  mediaType: 'channel',
  platform: 'youtube',
  title: '',
  url: '',
  description: '',
  published: true,
};

const PLATFORM_OPTIONS: { value: MediaPlatform; label: string }[] = [
  { value: 'youtube', label: 'YouTube' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'other', label: 'Other Link' },
];

export const AdminPanel: React.FC = () => {
  const [items, setItems] = useState<DoctorMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<DoctorMediaInput>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterDoctor, setFilterDoctor] = useState<string>('all');
  const [filterType, setFilterType] = useState<'all' | MediaType>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyItemId, setBusyItemId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAllMedia();
      setItems(data);
    } catch (err) {
      console.error(err);
      setFeedback({
        type: 'error',
        text: 'Could not load saved links from database. Please try refreshing.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const doctorMap = useMemo(() => {
    const map = new Map<string, (typeof DOCTORS)[number]>();
    DOCTORS.forEach((doc) => map.set(doc.id, doc));
    return map;
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (filterDoctor !== 'all' && item.doctorId !== filterDoctor) return false;
      if (filterType !== 'all' && item.mediaType !== filterType) return false;
      return true;
    });
  }, [items, filterDoctor, filterType]);

  const ytPreviewId =
    form.mediaType === 'video' && form.url.trim()
      ? extractYouTubeVideoId(form.url.trim())
      : null;

  const handleUrlChange = (url: string) => {
    const detected = url.trim().length > 4 ? detectPlatform(url) : form.platform;
    const ytId = detected === 'youtube' ? extractYouTubeVideoId(url.trim()) : null;
    setForm((prev) => ({
      ...prev,
      url,
      platform: detected,
      mediaType: ytId ? 'video' : prev.mediaType,
    }));

    // Auto-fill video title from YouTube oEmbed if user hasn't typed a title yet
    if (ytId && !form.title.trim()) {
      const normalized = `https://www.youtube.com/watch?v=${ytId}`;
      fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(normalized)}&format=json`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && typeof data.title === 'string' && data.title.trim()) {
            setForm((prev) =>
              prev.title.trim()
                ? prev
                : { ...prev, title: data.title.trim().slice(0, MEDIA_CONSTRAINTS.titleMax) }
            );
          }
        })
        .catch(() => {
          // Silently ignore if oEmbed is unavailable
        });
    }
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const clean = sanitizeMediaInput(form);
    const validationError = validateMediaInput(clean);
    if (validationError) {
      setFeedback({ type: 'error', text: validationError });
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const updated = await updateMedia(editingId, clean);
        setItems((prev) =>
          prev.map((item) =>
            item.id === editingId
              ? { ...item, ...updated, createdAt: item.createdAt }
              : item
          )
        );
        setFeedback({
          type: 'success',
          text: 'Updated successfully! Changes are now saved on the portfolio.',
        });
      } else {
        const created = await createMedia(clean);
        setItems((prev) => [created, ...prev]);
        setFeedback({
          type: 'success',
          text: 'Saved successfully! Link is now live on the portfolio.',
        });
      }
      resetForm();
    } catch (err) {
      console.error(err);
      setFeedback({
        type: 'error',
        text: 'Failed to save link. Please check your URL and try again.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item: DoctorMediaItem) => {
    setEditingId(item.id);
    setForm({
      doctorId: item.doctorId,
      mediaType: item.mediaType,
      platform: item.platform,
      title: item.title,
      url: item.url,
      description: item.description,
      published: item.published,
    });
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTogglePublished = async (item: DoctorMediaItem) => {
    setBusyItemId(item.id);
    setFeedback(null);
    try {
      const nextPublished = !item.published;
      await updateMedia(item.id, {
        doctorId: item.doctorId,
        mediaType: item.mediaType,
        platform: item.platform,
        title: item.title,
        url: item.url,
        description: item.description,
        published: nextPublished,
      });
      setItems((prev) =>
        prev.map((entry) =>
          entry.id === item.id ? { ...entry, published: nextPublished } : entry
        )
      );
      setFeedback({
        type: 'success',
        text: nextPublished ? 'Link is now visible on portfolio.' : 'Link is now hidden.',
      });
    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', text: 'Failed to update visibility.' });
    } finally {
      setBusyItemId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyItemId(id);
    setFeedback(null);
    try {
      await deleteMedia(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      if (editingId === id) {
        resetForm();
      }
      setConfirmDeleteId(null);
      setFeedback({ type: 'success', text: 'Deleted from portfolio.' });
    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', text: 'Failed to delete link.' });
    } finally {
      setBusyItemId(null);
    }
  };

  const goToPortfolio = () => {
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <header className="bg-neutral-950 border-b border-yellow-500/30 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-lg sm:text-2xl font-black text-yellow-400">
              Doctor Media Admin Panel
            </h1>
            <p className="text-xs text-gray-300 font-urdu">
              اپنے چینل اور ویڈیوز کے لنکس یہاں اپلوڈ کریں — خود بخود پورٹ فولیو میں محفوظ ہو جائیں گے
            </p>
          </div>
          <button
            type="button"
            onClick={goToPortfolio}
            className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-yellow-500 hover:text-black text-yellow-400 border border-yellow-500/40 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex-shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">View Portfolio</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-xs sm:text-sm font-medium ${
              feedback.type === 'success'
                ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                : 'bg-red-950/70 border-red-500/50 text-red-200'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Upload / Edit Form */}
        <section className="bg-neutral-950 border border-neutral-800 rounded-2xl p-5 sm:p-6 shadow-xl">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
              {editingId ? (
                <>
                  <Pencil className="w-5 h-5 text-yellow-400" />
                  Edit Channel / Video
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5 text-yellow-400" />
                  Add New Channel or Video
                </>
              )}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-gray-400 hover:text-white underline cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Row 1: Doctor & Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-yellow-400 mb-1.5">
                  Select Doctor / ڈاکٹر منتخب کریں *
                </label>
                <select
                  value={form.doctorId}
                  onChange={(e) => setForm((prev) => ({ ...prev, doctorId: e.target.value }))}
                  className="w-full bg-black border border-neutral-700 focus:border-yellow-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                >
                  {DOCTORS.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} — {doc.nameUrdu}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-yellow-400 mb-1.5">
                  Type / قسم *
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, mediaType: 'channel' }))}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                      form.mediaType === 'channel'
                        ? 'bg-yellow-500 text-black border-yellow-400'
                        : 'bg-black text-gray-300 border-neutral-700 hover:border-yellow-500/50'
                    }`}
                  >
                    <Radio className="w-4 h-4" />
                    Channel
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, mediaType: 'video' }))}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                      form.mediaType === 'video'
                        ? 'bg-yellow-500 text-black border-yellow-400'
                        : 'bg-black text-gray-300 border-neutral-700 hover:border-yellow-500/50'
                    }`}
                  >
                    <Video className="w-4 h-4" />
                    Video
                  </button>
                </div>
              </div>
            </div>

            {/* Row 2: URL & Platform */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-yellow-400 mb-1.5">
                  {form.mediaType === 'channel'
                    ? 'Channel Link / چینل لنک *'
                    : 'Video Link / ویڈیو لنک *'}
                </label>
                <input
                  type="text"
                  required
                  maxLength={MEDIA_CONSTRAINTS.urlMax}
                  placeholder={
                    form.mediaType === 'channel'
                      ? 'https://www.youtube.com/@doctorchannel'
                      : 'https://www.youtube.com/watch?v=...'
                  }
                  value={form.url}
                  onChange={(e) => handleUrlChange(e.target.value)}
                  className="w-full bg-black border border-neutral-700 focus:border-yellow-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-yellow-400 mb-1.5">
                  Platform / پلیٹ فارم
                </label>
                <select
                  value={form.platform}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      platform: e.target.value as MediaPlatform,
                    }))
                  }
                  className="w-full bg-black border border-neutral-700 focus:border-yellow-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                >
                  {PLATFORM_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* YouTube Card Template Preview */}
            {ytPreviewId && (
              <div className="max-w-sm rounded-2xl overflow-hidden border border-red-500/40 bg-black shadow-lg">
                <div className="relative aspect-video bg-neutral-900">
                  <img
                    src={`https://img.youtube.com/vi/${ytPreviewId}/hqdefault.jpg`}
                    alt="YouTube video preview"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-red-600 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                    YouTube Preview
                  </span>
                </div>
                <div className="p-3 space-y-1">
                  <p className="text-[11px] font-bold text-yellow-400">
                    {doctorMap.get(form.doctorId)?.name ?? ''}
                  </p>
                  <p className="text-sm font-bold text-white break-words">
                    {form.title.trim() || 'Video title will appear here...'}
                  </p>
                  {form.description.trim() && (
                    <p className="text-[11px] text-gray-300 font-urdu line-clamp-2">
                      {form.description.trim()}
                    </p>
                  )}
                  <p className="text-[10px] text-emerald-400 font-semibold pt-1">
                    Click karne par seedha YouTube app/site mein khulega
                  </p>
                </div>
              </div>
            )}

            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-yellow-400 mb-1.5">
                {form.mediaType === 'channel'
                  ? 'Channel Name / چینل کا نام *'
                  : 'Video Title / ویڈیو کا عنوان *'}
              </label>
              <input
                type="text"
                required
                minLength={MEDIA_CONSTRAINTS.titleMin}
                maxLength={MEDIA_CONSTRAINTS.titleMax}
                placeholder={
                  form.mediaType === 'channel'
                    ? 'e.g. Dr. Rizwan Official YouTube Channel'
                    : 'e.g. Depression aur Anxiety ka Ilaj'
                }
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                className="w-full bg-black border border-neutral-700 focus:border-yellow-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1.5">
                Details / تفصیل (Optional)
              </label>
              <textarea
                rows={2}
                maxLength={MEDIA_CONSTRAINTS.descriptionMax}
                placeholder="Write a short note about this channel or video..."
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                className="w-full bg-black border border-neutral-700 focus:border-yellow-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none font-urdu"
              />
              <p className="text-[11px] text-gray-500 text-right mt-1">
                {form.description.length}/{MEDIA_CONSTRAINTS.descriptionMax}
              </p>
            </div>

            {/* Published Toggle & Save */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <label className="inline-flex items-center gap-2.5 text-sm text-gray-200 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, published: e.target.checked }))
                  }
                  className="w-4 h-4 accent-yellow-500 cursor-pointer"
                />
                <span>
                  Show on Portfolio <span className="font-urdu text-gray-400">/ ویب سائٹ پر دکھائیں</span>
                </span>
              </label>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 disabled:opacity-60 text-black font-extrabold text-sm px-6 py-3 rounded-xl transition-all cursor-pointer shadow-lg"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : editingId ? (
                  'Update Link / اپ ڈیٹ کریں'
                ) : (
                  'Save to Portfolio / محفوظ کریں'
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Saved Items List */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-white">
              Saved Channels & Videos ({filteredItems.length})
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={filterDoctor}
                onChange={(e) => setFilterDoctor(e.target.value)}
                className="bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-yellow-500"
              >
                <option value="all">All Doctors</option>
                {DOCTORS.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name}
                  </option>
                ))}
              </select>

              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as 'all' | MediaType)}
                className="bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-yellow-500"
              >
                <option value="all">All Types</option>
                <option value="channel">Channels Only</option>
                <option value="video">Videos Only</option>
              </select>

              <button
                type="button"
                onClick={loadItems}
                className="inline-flex items-center gap-1.5 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 text-gray-300 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </div>

          {loading ? (
            <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-10 text-center text-gray-400 flex items-center justify-center gap-2 text-sm">
              <Loader2 className="w-4 h-4 animate-spin text-yellow-400" />
              Loading saved links...
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-10 text-center space-y-1">
              <p className="text-sm font-semibold text-gray-300">No channels or videos saved yet.</p>
              <p className="text-xs text-gray-500 font-urdu">
                اوپر دیے گئے فارم سے پہلا چینل یا ویڈیو لنک شامل کریں۔
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item) => {
                const doc = doctorMap.get(item.doctorId);
                const isBusy = busyItemId === item.id;

                return (
                  <div
                    key={item.id}
                    className={`bg-neutral-950 border rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 ${
                      item.published ? 'border-neutral-800' : 'border-neutral-800/60 opacity-75'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-yellow-500/15 text-yellow-400 border border-yellow-500/30">
                          {item.mediaType === 'channel' ? 'Channel' : 'Video'}
                        </span>
                        <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-neutral-900 text-gray-300 border border-neutral-700">
                          {item.platform}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                            item.published
                              ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                              : 'bg-neutral-900 text-gray-400 border-neutral-700'
                          }`}
                        >
                          {item.published ? 'Live' : 'Hidden'}
                        </span>
                      </div>

                      <p className="text-xs text-yellow-400/90 font-semibold">
                        {doc?.name ?? item.doctorId}
                      </p>

                      <h3 className="text-base font-extrabold text-white break-words">
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="text-xs text-gray-300 break-words font-urdu">
                          {item.description}
                        </p>
                      )}

                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 break-all"
                      >
                        <span>{item.url}</span>
                        <ExternalLink className="w-3 h-3 flex-shrink-0" />
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-neutral-800">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleEdit(item)}
                        className="inline-flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleTogglePublished(item)}
                        className="inline-flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-gray-200 text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        {item.published ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            Hide
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            Show
                          </>
                        )}
                      </button>

                      {confirmDeleteId === item.id ? (
                        <div className="flex items-center gap-2 ml-auto">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDelete(item.id)}
                            className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                          >
                            {isBusy ? 'Deleting...' : 'Confirm Delete'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-xs text-gray-400 hover:text-white cursor-pointer px-2"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="inline-flex items-center gap-1.5 bg-red-950/60 hover:bg-red-900/80 text-red-300 border border-red-500/30 text-xs font-bold px-3 py-1.5 rounded-lg ml-auto cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
