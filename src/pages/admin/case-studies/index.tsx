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
  AlertTriangle,
  ExternalLink,
  Loader2,
  FileText,
} from 'lucide-react';
import { CASE_STUDIES_DATA, CaseStudyItem } from '@/data/consultingData';
import { MediaPicker } from '@/components/admin/media/MediaPicker';

const EMPTY_CASE_STUDY: CaseStudyItem = {
  slug: '',
  title: '',
  client: '',
  industry: '',
  category: 'Web Platform',
  logo: '',
  href: '',
  challenge: '',
  solution: '',
  approach: '',
  technologies: [],
  outcomes: [],
};

const AdminCaseStudiesPage: NextPage = () => {
  const supabase = useSupabaseClient();
  const user = useUser();
  const router = useRouter();

  const [isAdmin, setIsAdmin] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [items, setItems] = useState<CaseStudyItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [formData, setFormData] = useState<CaseStudyItem>(EMPTY_CASE_STUDY);
  const [techInput, setTechInput] = useState('');
  const [deleteConfirmSlug, setDeleteConfirmSlug] = useState<string | null>(null);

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
    if (authChecked && !user) router.push('/admin/login');
  }, [authChecked, user, router]);

  const fetchCaseStudies = useCallback(async () => {
    setIsLoading(true);
    try {
      const [{ data }, { data: seamusMedia }] = await Promise.all([
        supabase
          .from('content_sections')
          .select('id, content')
          .eq('name', 'page_case_studies_catalog')
          .maybeSingle(),
        supabase
          .from('media_assets')
          .select('public_url, original_name')
          .eq('type', 'image')
          .or('original_name.ilike.%seamus%,original_name.ilike.%foy%')
          .limit(1)
          .maybeSingle(),
      ]);

      let loaded: CaseStudyItem[] = CASE_STUDIES_DATA;
      if (data?.content) {
        const parsed =
          typeof data.content === 'string' ? JSON.parse(data.content) : data.content;
        if (Array.isArray(parsed) && parsed.length > 0) loaded = parsed;
      }

      if (seamusMedia?.public_url) {
        loaded = loaded.map((cs) =>
          !cs.logo && cs.slug.includes('seamus')
            ? { ...cs, logo: seamusMedia.public_url }
            : cs
        );
      }

      setItems(loaded);
    } catch (err: any) {
      toast.error(err.message || 'Failed to load case studies');
      setItems(CASE_STUDIES_DATA);
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    if (isAdmin) fetchCaseStudies();
  }, [isAdmin, fetchCaseStudies]);

  const persistCaseStudies = async (nextItems: CaseStudyItem[]) => {
    setIsSaving(true);
    try {
      const payload = JSON.stringify(nextItems);
      const { data: existing } = await supabase
        .from('content_sections')
        .select('id')
        .eq('name', 'page_case_studies_catalog')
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
          .insert([{ name: 'page_case_studies_catalog', content: payload }]);
        if (error) throw error;
      }

      setItems(nextItems);
      return true;
    } catch (err: any) {
      toast.error(err.message || 'Failed to save case studies');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const openCreateModal = () => {
    setEditingSlug(null);
    setFormData(EMPTY_CASE_STUDY);
    setTechInput('');
    setIsModalOpen(true);
  };

  const openEditModal = (cs: CaseStudyItem) => {
    setEditingSlug(cs.slug);
    setFormData({
      ...cs,
      technologies: [...(cs.technologies || [])],
      outcomes: (cs.outcomes || []).map((o) => ({ ...o })),
    });
    setTechInput('');
    setIsModalOpen(true);
  };

  const handleAddTech = () => {
    const val = techInput.trim();
    if (!val) return;
    setFormData((prev) => ({ ...prev, technologies: [...prev.technologies, val] }));
    setTechInput('');
  };

  const handleAddOutcome = () => {
    setFormData((prev) => ({
      ...prev,
      outcomes: [...prev.outcomes, { value: '', label: '' }],
    }));
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.client.trim() || !formData.title.trim()) {
      toast.error('Client name and title are required');
      return;
    }

    const slug =
      editingSlug ||
      formData.slug.trim() ||
      formData.client
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const record: CaseStudyItem = { ...formData, slug };
    const nextItems = editingSlug
      ? items.map((c) => (c.slug === editingSlug ? record : c))
      : [record, ...items];

    const ok = await persistCaseStudies(nextItems);
    if (ok) {
      toast.success(editingSlug ? 'Case study updated!' : 'Case study added!');
      setIsModalOpen(false);
      setEditingSlug(null);
    }
  };

  const handleDelete = async (slug: string) => {
    const nextItems = items.filter((c) => c.slug !== slug);
    const ok = await persistCaseStudies(nextItems);
    if (ok) {
      toast.success('Case study deleted!');
      setDeleteConfirmSlug(null);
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
        <title>Case Studies Management | Admin | ITwala</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <main className="flex-1 bg-gray-50 min-h-screen">
        <div className="bg-white border-b border-gray-200 sticky top-[57px] z-30">
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <FileText className="w-6 h-6 text-primary-600" />
                Case Studies
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Add, edit, or remove client case studies displayed on /case-studies. Pick logos directly from the Media Library.
              </p>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <Link
                href="/case-studies"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                <ExternalLink className="w-4 h-4" />
                View /case-studies
              </Link>
              <button
                type="button"
                onClick={openCreateModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg hover:shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add Case Study
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {isLoading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {items.map((cs) => (
                <div
                  key={cs.slug}
                  className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative w-12 h-12 rounded-xl bg-gray-50 border border-gray-200 p-1.5 flex items-center justify-center shrink-0">
                        {cs.logo ? (
                          <Image
                            src={cs.logo}
                            alt={`${cs.client} logo`}
                            width={40}
                            height={40}
                            className="object-contain max-h-9 w-auto"
                            unoptimized={cs.logo.endsWith('.svg')}
                          />
                        ) : (
                          <span className="text-xs font-extrabold text-primary-700">
                            {cs.client
                              .split(' ')
                              .map((w) => w[0])
                              .slice(0, 2)
                              .join('')}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-gray-900 truncate">{cs.client}</h3>
                        <p className="text-xs text-primary-600 truncate">
                          {cs.industry} · {cs.category}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditModal(cs)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmSlug(cs.slug)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-gray-800 mb-1.5">{cs.title}</p>
                  <p className="text-xs text-gray-600 line-clamp-3 mb-4 flex-1">{cs.solution}</p>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100">
                    {cs.technologies.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 bg-gray-100 text-gray-700 text-[11px] rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add / Edit Case Study Modal */}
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
                className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full my-8 max-h-[90vh] overflow-y-auto"
              >
                <form onSubmit={handleSaveItem}>
                  <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                    <h2 className="text-xl font-bold text-gray-900">
                      {editingSlug ? 'Edit Case Study' : 'Add New Case Study'}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Client Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.client}
                          onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Project URL
                        </label>
                        <input
                          type="url"
                          value={formData.href}
                          onChange={(e) => setFormData({ ...formData, href: e.target.value })}
                          placeholder="https://example.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Case Study Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Industry *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.industry}
                          onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                          placeholder="e.g., Construction & Field Services"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Category *
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white"
                        >
                          <option value="Web Platform">Web Platform</option>
                          <option value="Healthcare">Healthcare</option>
                          <option value="E-commerce">E-commerce</option>
                          <option value="Mobile App">Mobile App</option>
                          <option value="Consulting">Consulting</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Client Logo
                      </label>
                      <input
                        type="text"
                        value={formData.logo}
                        onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                        placeholder="/images/logo.png or https://..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                      />
                      <MediaPicker
                        value={formData.logo}
                        onChange={(url) => setFormData({ ...formData, logo: url })}
                        accept="image"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Business Challenge *
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={formData.challenge}
                        onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Solution Delivered *
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={formData.solution}
                        onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Approach
                      </label>
                      <input
                        type="text"
                        value={formData.approach}
                        onChange={(e) => setFormData({ ...formData, approach: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>

                    {/* Technologies */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Technologies
                      </label>
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={techInput}
                          onChange={(e) => setTechInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddTech();
                            }
                          }}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          placeholder="Add technology and press Enter"
                        />
                        <button
                          type="button"
                          onClick={handleAddTech}
                          className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium"
                        >
                          Add
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.technologies.map((tech, idx) => (
                          <span
                            key={`${tech}-${idx}`}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-secondary-50 text-secondary-700 rounded-full text-xs"
                          >
                            {tech}
                            <button
                              type="button"
                              onClick={() =>
                                setFormData((prev) => ({
                                  ...prev,
                                  technologies: prev.technologies.filter((_, i) => i !== idx),
                                }))
                              }
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Outcomes */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-sm font-medium text-gray-700">
                          Verified Outcomes
                        </label>
                        <button
                          type="button"
                          onClick={handleAddOutcome}
                          className="text-xs font-semibold text-primary-600 hover:text-primary-700"
                        >
                          + Add Outcome
                        </button>
                      </div>
                      <div className="space-y-2">
                        {formData.outcomes.map((o, i) => (
                          <div key={i} className="flex gap-2">
                            <input
                              type="text"
                              value={o.value}
                              onChange={(e) => {
                                const next = [...formData.outcomes];
                                next[i] = { ...next[i], value: e.target.value };
                                setFormData({ ...formData, outcomes: next });
                              }}
                              placeholder="Value (e.g., +40%)"
                              className="w-32 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                            />
                            <input
                              type="text"
                              value={o.label}
                              onChange={(e) => {
                                const next = [...formData.outcomes];
                                next[i] = { ...next[i], label: e.target.value };
                                setFormData({ ...formData, outcomes: next });
                              }}
                              placeholder="Label (e.g., Order Growth)"
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setFormData({
                                  ...formData,
                                  outcomes: formData.outcomes.filter((_, idx) => idx !== i),
                                })
                              }
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-60"
                    >
                      {isSaving ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      {editingSlug ? 'Save Changes' : 'Add Case Study'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirm */}
        <AnimatePresence>
          {deleteConfirmSlug && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setDeleteConfirmSlug(null)}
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
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Delete Case Study</h3>
                    <p className="text-sm text-gray-600">
                      Remove this case study from the public /case-studies page?
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmSlug(null)}
                    className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleDelete(deleteConfirmSlug)}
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

export default AdminCaseStudiesPage;
