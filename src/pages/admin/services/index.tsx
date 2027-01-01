import { NextPage } from 'next';
import Head from 'next/head';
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
  Eye,
  EyeOff,
  AlertTriangle,
  ExternalLink,
  Loader2,
  Layers,
} from 'lucide-react';
import {
  DEFAULT_MANAGED_SERVICES,
  ManagedServiceItem,
} from '@/data/consultingData';

const EMPTY_SERVICE: Omit<ManagedServiceItem, 'id'> = {
  title: '',
  category: 'consulting',
  href: '/book-consultation',
  description: '',
  highlights: [],
  pricingHint: '',
  isActive: true,
  displayOrder: 1,
};

const AdminServicesPage: NextPage = () => {
  const supabase = useSupabaseClient();
  const user = useUser();
  const router = useRouter();

  const [isAdmin, setIsAdmin] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [items, setItems] = useState<ManagedServiceItem[]>([]);
  const [filterCat, setFilterCat] = useState<'all' | 'consulting' | 'development'>('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ManagedServiceItem | null>(null);
  const [formData, setFormData] = useState<Omit<ManagedServiceItem, 'id'>>(EMPTY_SERVICE);
  const [highlightInput, setHighlightInput] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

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

  const fetchServices = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('content_sections')
        .select('id, content')
        .eq('name', 'page_services_catalog')
        .maybeSingle();

      if (error) throw error;
      if (data?.content) {
        const parsed =
          typeof data.content === 'string' ? JSON.parse(data.content) : data.content;
        setItems(Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_MANAGED_SERVICES);
      } else {
        setItems(DEFAULT_MANAGED_SERVICES);
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to load services');
      setItems(DEFAULT_MANAGED_SERVICES);
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    if (isAdmin) fetchServices();
  }, [isAdmin, fetchServices]);

  const persistServices = async (nextItems: ManagedServiceItem[]) => {
    setIsSaving(true);
    try {
      const payload = JSON.stringify(nextItems);
      const { data: existing } = await supabase
        .from('content_sections')
        .select('id')
        .eq('name', 'page_services_catalog')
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
          .insert([{ name: 'page_services_catalog', content: payload }]);
        if (error) throw error;
      }

      setItems(nextItems);
      return true;
    } catch (err: any) {
      toast.error(err.message || 'Failed to save services');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({ ...EMPTY_SERVICE, displayOrder: items.length + 1 });
    setHighlightInput('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: ManagedServiceItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      category: item.category,
      href: item.href,
      description: item.description,
      highlights: [...(item.highlights || [])],
      pricingHint: item.pricingHint || '',
      isActive: item.isActive !== false,
      displayOrder: item.displayOrder || 1,
    });
    setHighlightInput('');
    setIsModalOpen(true);
  };

  const handleAddHighlight = () => {
    const val = highlightInput.trim();
    if (!val) return;
    setFormData((prev) => ({ ...prev, highlights: [...prev.highlights, val] }));
    setHighlightInput('');
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      toast.error('Title and description are required');
      return;
    }

    let nextItems: ManagedServiceItem[];
    if (editingItem) {
      nextItems = items.map((s) =>
        s.id === editingItem.id ? { ...formData, id: editingItem.id } : s
      );
    } else {
      const slug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const id = `${slug || 'service'}-${Date.now().toString(36)}`;
      nextItems = [...items, { ...formData, id }];
    }

    const ok = await persistServices(nextItems);
    if (ok) {
      toast.success(editingItem ? 'Service updated!' : 'Service added!');
      setIsModalOpen(false);
      setEditingItem(null);
    }
  };

  const handleToggleActive = async (item: ManagedServiceItem) => {
    const nextItems = items.map((s) =>
      s.id === item.id ? { ...s, isActive: !s.isActive } : s
    );
    const ok = await persistServices(nextItems);
    if (ok) toast.success(item.isActive ? 'Service hidden' : 'Service activated');
  };

  const handleDelete = async (id: string) => {
    const nextItems = items.filter((s) => s.id !== id);
    const ok = await persistServices(nextItems);
    if (ok) {
      toast.success('Service deleted!');
      setDeleteConfirmId(null);
    }
  };

  const filtered = [...items]
    .filter((s) => (filterCat === 'all' ? true : s.category === filterCat))
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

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
        <title>Services Management | Admin | ITwala</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <main className="flex-1 bg-gray-50 min-h-screen">
        <div className="bg-white border-b border-gray-200 sticky top-[57px] z-30">
          <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Layers className="w-6 h-6 text-primary-600" />
                Services Management
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Create, edit, reorder, or hide services shown on the public /services page.
              </p>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <Link
                href="/services"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                <ExternalLink className="w-4 h-4" />
                View /services
              </Link>
              <button
                type="button"
                onClick={openCreateModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg hover:shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add Service
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: `All (${items.length})` },
              {
                key: 'consulting',
                label: `Technology Consulting (${items.filter((i) => i.category === 'consulting').length})`,
              },
              {
                key: 'development',
                label: `Project & Product Development (${items.filter((i) => i.category === 'development').length})`,
              },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilterCat(tab.key as any)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  filterCat === tab.key
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-primary-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((svc) => (
                <div
                  key={svc.id}
                  className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col ${
                    svc.isActive === false ? 'opacity-60 border-gray-200' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        svc.category === 'consulting'
                          ? 'bg-primary-50 text-primary-700'
                          : 'bg-secondary-50 text-secondary-700'
                      }`}
                    >
                      {svc.category === 'consulting' ? 'Consulting' : 'Development'}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(svc)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleActive(svc)}
                        className={`p-1.5 rounded-lg ${
                          svc.isActive === false
                            ? 'text-green-600 hover:bg-green-50'
                            : 'text-amber-600 hover:bg-amber-50'
                        }`}
                        title={svc.isActive === false ? 'Activate' : 'Hide'}
                      >
                        {svc.isActive === false ? (
                          <Eye className="w-4 h-4" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(svc.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-gray-900 mb-1">{svc.title}</h3>
                  {svc.pricingHint && (
                    <p className="text-xs font-semibold text-primary-600 mb-2">{svc.pricingHint}</p>
                  )}
                  <p className="text-sm text-gray-600 mb-3 flex-1">{svc.description}</p>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                    <span className="truncate max-w-[180px]">{svc.href}</span>
                    <span>Order: {svc.displayOrder}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Create / Edit Modal */}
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
                      {editingItem ? 'Edit Service' : 'Add New Service'}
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
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Service Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        placeholder="e.g., Fractional CTO & Technology Leadership"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Category *
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              category: e.target.value as 'consulting' | 'development',
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white"
                        >
                          <option value="consulting">Technology Consulting</option>
                          <option value="development">Project &amp; Product Development</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Indicative Pricing
                        </label>
                        <input
                          type="text"
                          value={formData.pricingHint || ''}
                          onChange={(e) =>
                            setFormData({ ...formData, pricingHint: e.target.value })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          placeholder="e.g., €2,000 to €4,000"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Display Order
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={formData.displayOrder}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              displayOrder: parseInt(e.target.value, 10) || 1,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Destination Link (URL / Path) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.href}
                        onChange={(e) => setFormData({ ...formData, href: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        placeholder="/services/fractional-cto"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({ ...formData, description: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Highlights
                      </label>
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={highlightInput}
                          onChange={(e) => setHighlightInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddHighlight();
                            }
                          }}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          placeholder="Add bullet highlight and press Enter"
                        />
                        <button
                          type="button"
                          onClick={handleAddHighlight}
                          className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium"
                        >
                          Add
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {formData.highlights.map((h, i) => (
                          <span
                            key={`${h}-${i}`}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium"
                          >
                            {h}
                            <button
                              type="button"
                              onClick={() =>
                                setFormData((prev) => ({
                                  ...prev,
                                  highlights: prev.highlights.filter((_, idx) => idx !== i),
                                }))
                              }
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>

                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isActive}
                        onChange={(e) =>
                          setFormData({ ...formData, isActive: e.target.checked })
                        }
                        className="rounded border-gray-300 text-primary-600"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        Visible on public /services page
                      </span>
                    </label>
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
                      {editingItem ? 'Save Changes' : 'Create Service'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirm Modal */}
        <AnimatePresence>
          {deleteConfirmId && (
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
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Delete Service</h3>
                    <p className="text-sm text-gray-600">
                      Remove this service from the public /services page?
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmId(null)}
                    className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleDelete(deleteConfirmId)}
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

export default AdminServicesPage;
