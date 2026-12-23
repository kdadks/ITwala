import { NextPage } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import { useSupabaseClient, useUser } from '@supabase/auth-helpers-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Star,
  AlertTriangle,
  MessageSquareQuote,
  ExternalLink,
  Loader2,
  Settings,
} from 'lucide-react';
import { Testimonial, DEFAULT_TESTIMONIALS } from '@/components/home/Testimonials';
import { MediaPicker } from '@/components/admin/media/MediaPicker';

interface SectionHeader {
  badge: string;
  title: string;
  subtitle: string;
}

const DEFAULT_HEADER: SectionHeader = {
  badge: 'Client Success Stories',
  title: 'What Our Clients & Students Say',
  subtitle: 'Real outcomes delivered to enterprise clients and learners across 7+ industries worldwide.',
};

const EMPTY_FORM: Omit<Testimonial, 'id'> = {
  name: '',
  role: '',
  image: '',
  quote: '',
  rating: 5,
  metric: '',
  metricLabel: '',
};

const AdminTestimonialsPage: NextPage = () => {
  const supabase = useSupabaseClient();
  const user = useUser();
  const router = useRouter();

  const [isAdmin, setIsAdmin] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [header, setHeader] = useState<SectionHeader>(DEFAULT_HEADER);
  const [items, setItems] = useState<Testimonial[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Testimonial | null>(null);
  const [formData, setFormData] = useState<Omit<Testimonial, 'id'>>(EMPTY_FORM);

  const [showHeaderSettings, setShowHeaderSettings] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      setAuthChecked(true);
      return;
    }

    supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()
      .then(({ data }) => {
        if (data?.role === 'admin' || user.email === 'admin@itwala.com') {
          setIsAdmin(true);
        } else {
          router.push('/admin');
        }
        setAuthChecked(true);
      });
  }, [user, supabase, router]);

  useEffect(() => {
    if (authChecked && !user) {
      router.push('/admin/login');
    }
  }, [authChecked, user, router]);

  const fetchTestimonials = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('content_sections')
        .select('id, content')
        .eq('name', 'page_home_testimonials')
        .maybeSingle();

      if (error) throw error;

      if (data?.content) {
        const parsed = typeof data.content === 'string' ? JSON.parse(data.content) : data.content;
        if (Array.isArray(parsed)) {
          setHeader(DEFAULT_HEADER);
          setItems(parsed.length > 0 ? parsed : DEFAULT_TESTIMONIALS);
        } else if (parsed && typeof parsed === 'object') {
          setHeader({
            badge: parsed.badge || DEFAULT_HEADER.badge,
            title: parsed.title || DEFAULT_HEADER.title,
            subtitle: parsed.subtitle || DEFAULT_HEADER.subtitle,
          });
          setItems(
            Array.isArray(parsed.items) && parsed.items.length > 0
              ? parsed.items
              : DEFAULT_TESTIMONIALS
          );
        } else {
          setHeader(DEFAULT_HEADER);
          setItems(DEFAULT_TESTIMONIALS);
        }
      } else {
        setHeader(DEFAULT_HEADER);
        setItems(DEFAULT_TESTIMONIALS);
      }
    } catch (err: any) {
      console.error('Error loading testimonials:', err);
      toast.error(err.message || 'Failed to load testimonials');
      setItems(DEFAULT_TESTIMONIALS);
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    if (isAdmin) {
      fetchTestimonials();
    }
  }, [isAdmin, fetchTestimonials]);

  const persistTestimonials = async (nextHeader: SectionHeader, nextItems: Testimonial[]) => {
    setIsSaving(true);
    try {
      const payload = JSON.stringify({
        badge: nextHeader.badge.trim() || DEFAULT_HEADER.badge,
        title: nextHeader.title.trim() || DEFAULT_HEADER.title,
        subtitle: nextHeader.subtitle.trim() || DEFAULT_HEADER.subtitle,
        items: nextItems,
      });

      const { data: existing } = await supabase
        .from('content_sections')
        .select('id')
        .eq('name', 'page_home_testimonials')
        .maybeSingle();

      if (existing?.id) {
        const { error } = await supabase
          .from('content_sections')
          .update({ content: payload, updated_at: new Date().toISOString() })
          .eq('id', existing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('content_sections')
          .insert([{ name: 'page_home_testimonials', content: payload }]);
        if (error) throw error;
      }

      setHeader(nextHeader);
      setItems(nextItems);
      return true;
    } catch (err: any) {
      console.error('Error saving testimonials:', err);
      toast.error(err.message || 'Failed to save testimonials');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEditModal = (item: Testimonial) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      role: item.role,
      image: item.image,
      quote: item.quote,
      rating: item.rating || 5,
      metric: item.metric || '',
      metricLabel: item.metricLabel || '',
    });
    setIsModalOpen(true);
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.quote.trim()) {
      toast.error('Name and quote are required');
      return;
    }

    if (
      formData.image &&
      !formData.image.startsWith('/') &&
      !formData.image.startsWith('http://') &&
      !formData.image.startsWith('https://')
    ) {
      toast.error('Image path must start with "/" or be a full URL (http:// or https://)');
      return;
    }

    let nextItems: Testimonial[];
    if (editingItem) {
      nextItems = items.map((t) =>
        t.id === editingItem.id ? { ...formData, id: editingItem.id } : t
      );
    } else {
      const nextId = items.reduce((max, t) => Math.max(max, Number(t.id) || 0), 0) + 1;
      nextItems = [{ ...formData, id: nextId }, ...items];
    }

    const ok = await persistTestimonials(header, nextItems);
    if (ok) {
      toast.success(editingItem ? 'Testimonial updated!' : 'Testimonial added!');
      setIsModalOpen(false);
      setEditingItem(null);
      setFormData(EMPTY_FORM);
    }
  };

  const handleDelete = async (id: number) => {
    const nextItems = items.filter((t) => t.id !== id);
    const ok = await persistTestimonials(header, nextItems);
    if (ok) {
      toast.success('Testimonial deleted!');
      setDeleteConfirmId(null);
    }
  };

  const handleSaveHeader = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await persistTestimonials(header, items);
    if (ok) {
      toast.success('Section header updated!');
      setShowHeaderSettings(false);
    }
  };

  if (!authChecked || !isAdmin) {
    return (
      <main className="flex-1 flex items-center justify-center bg-gray-50 min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </main>
    );
  }

  return (
    <>
      <Head>
        <title>Testimonials — Admin | ITwala Academy</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <main className="flex-1 bg-gray-50 min-h-screen">
        {/* Header Bar */}
        <div className="bg-white border-b border-gray-200 sticky top-[57px] z-30">
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <MessageSquareQuote className="w-6 h-6 text-primary-600" />
                Testimonials
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Manage stories displayed in the Home page &ldquo;Client Success Stories&rdquo; section.
              </p>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                View Home
              </Link>
              <button
                type="button"
                onClick={() => setShowHeaderSettings(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Settings className="w-4 h-4" />
                Section Header
              </button>
              <button
                type="button"
                onClick={openCreateModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg hover:shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                Add Testimonial
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Header Preview */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <span className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary-600 text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />
                  {header.badge}
                </span>
                <h2 className="text-xl font-bold text-gray-900">{header.title}</h2>
                <p className="text-sm text-gray-500 mt-1">{header.subtitle}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary-600">{items.length}</div>
                <div className="text-xs uppercase tracking-wider text-gray-400">
                  Total Stories
                </div>
              </div>
            </div>
          </div>

          {/* Testimonials Grid */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
            </div>
          ) : items.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 py-16 text-center">
              <MessageSquareQuote className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-1">No testimonials yet</h3>
              <p className="text-sm text-gray-500 mb-5">
                Add your first client or student success story to display on the home page.
              </p>
              <button
                type="button"
                onClick={openCreateModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Testimonial
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
                >
                  <div className="h-1 w-full bg-gradient-to-r from-primary-500 to-secondary-500" />
                  <div className="p-5 flex flex-col flex-1">
                    {/* Top actions & rating */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < (item.rating || 5)
                                ? 'text-accent-500 fill-accent-500'
                                : 'text-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit testimonial"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(item.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete testimonial"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Quote */}
                    <blockquote className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-4 flex-1">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>

                    {/* Metric */}
                    {(item.metric || item.metricLabel) && (
                      <div className="mb-4">
                        <span className="inline-block bg-primary-50 border border-primary-100 rounded-lg px-3 py-1.5">
                          <span className="text-base font-bold text-primary-600 block leading-none">
                            {item.metric}
                          </span>
                          {item.metricLabel && (
                            <span className="text-[10px] uppercase tracking-wider text-primary-400 mt-0.5 block">
                              {item.metricLabel}
                            </span>
                          )}
                        </span>
                      </div>
                    )}

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden border border-primary-100 bg-primary-50 flex items-center justify-center shrink-0">
                        {item.image && (item.image.startsWith('/') || item.image.startsWith('http')) ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                            unoptimized={item.image.endsWith('.svg')}
                          />
                        ) : (
                          <span className="text-sm font-bold text-primary-600">
                            {item.name ? item.name.charAt(0).toUpperCase() : '?'}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-gray-900 text-sm truncate">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-400 truncate">{item.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add / Edit Testimonial Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
              onClick={() => setIsModalOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8 max-h-[90vh] overflow-y-auto"
              >
                <form onSubmit={handleSaveItem}>
                  <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                    <h2 className="text-xl font-bold text-gray-900">
                      {editingItem ? 'Edit Testimonial' : 'Add New Testimonial'}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Client / Student Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g., RaahiRides or Priya Sharma"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Role / Company *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.role}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          placeholder="e.g., CTO, Acme Corp"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Quote / Success Story *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.quote}
                        onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                        placeholder="Share the outcome ITWala helped deliver..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Metric Value
                        </label>
                        <input
                          type="text"
                          value={formData.metric}
                          onChange={(e) => setFormData({ ...formData, metric: e.target.value })}
                          placeholder="e.g., +40% or 10K+"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Metric Label
                        </label>
                        <input
                          type="text"
                          value={formData.metricLabel}
                          onChange={(e) =>
                            setFormData({ ...formData, metricLabel: e.target.value })
                          }
                          placeholder="e.g., Online Orders"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Rating
                        </label>
                        <div className="flex items-center gap-1 h-[42px]">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setFormData({ ...formData, rating: star })}
                              className="p-1 focus:outline-none"
                              aria-label={`Set rating to ${star} stars`}
                            >
                              <Star
                                className={`w-6 h-6 transition-colors ${
                                  star <= formData.rating
                                    ? 'text-accent-500 fill-accent-500'
                                    : 'text-gray-300 hover:text-accent-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Client Logo / Avatar
                      </label>
                      <input
                        type="text"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        placeholder="/images/logo.png or https://example.com/photo.jpg"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent mb-2"
                      />
                      <MediaPicker
                        value={formData.image}
                        onChange={(url) => setFormData({ ...formData, image: url })}
                        accept="image"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Choose from Media Library, upload a new image, or enter a URL/path. Leave blank to show initials.
                      </p>
                    </div>
                  </div>

                  <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg hover:shadow-md disabled:opacity-60 transition-all"
                    >
                      {isSaving ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      {editingItem ? 'Save Changes' : 'Add Testimonial'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Section Header Settings Modal */}
        <AnimatePresence>
          {showHeaderSettings && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowHeaderSettings(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
              >
                <form onSubmit={handleSaveHeader}>
                  <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-gray-900">Section Header Settings</h2>
                    <button
                      type="button"
                      onClick={() => setShowHeaderSettings(false)}
                      className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Badge</label>
                      <input
                        type="text"
                        value={header.badge}
                        onChange={(e) => setHeader({ ...header, badge: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
                      <input
                        type="text"
                        value={header.title}
                        onChange={(e) => setHeader({ ...header, title: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Subtitle</label>
                      <textarea
                        rows={2}
                        value={header.subtitle}
                        onChange={(e) => setHeader({ ...header, subtitle: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>
                  <div className="bg-gray-50 px-6 py-4 flex items-center justify-end gap-3 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={() => setShowHeaderSettings(false)}
                      className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-60"
                    >
                      <Save className="w-4 h-4" />
                      Save Header
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {deleteConfirmId !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setDeleteConfirmId(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
              >
                <div className="p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Delete Testimonial</h3>
                    <p className="text-sm text-gray-600">
                      Are you sure you want to remove this testimonial from the Client Success Stories section?
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 px-6 py-4 flex items-center justify-end gap-3 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmId(null)}
                    className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => deleteConfirmId !== null && handleDelete(deleteConfirmId)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-60"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
};

export async function getServerSideProps() {
  return { props: {} };
}

export default AdminTestimonialsPage;
