import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Building2, ExternalLink, Edit3, Trash2, ArrowLeft, ArrowUp, ArrowDown, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader, FilterBar, Breadcrumbs } from '@/components/ui/PageHeader.jsx';
import DataTable from '@/components/ui/DataTable.jsx';
import { StatusPill, Card, PageLoader } from '@/components/ui/index.jsx';
import { Input, Textarea, Select, Switch, SearchInput, ImageUpload } from '@/components/form/index.jsx';
import RichEditor from '@/components/ui/RichEditor.jsx';
import { ConfirmDialog } from '@/components/ui/Modal.jsx';
import Button from '@/components/ui/Button.jsx';
import { industriesApi } from '@/api/index.js';
import { getErrorMessage } from '@/api/client.js';
import { useDebounce } from '@/hooks/index.js';
import { formatDate, slugify } from '@/utils/format.js';

export function IndustriesListPage() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState({ key: 'createdAt', direction: 'desc' });
  const [deleteId, setDeleteId] = useState(null);
  const debounced = useDebounce(search, 300);

  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'industries', { page, limit, debounced, status, sort }],
    queryFn: () =>
      industriesApi.list({
        page,
        limit,
        search: debounced,
        status: status || undefined,
        sortBy: sort.key,
        sortOrder: sort.direction,
      }),
  });

  const remove = useMutation({
    mutationFn: (id) => industriesApi.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'industries'] });
      toast.success('Industry deleted');
      setDeleteId(null);
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  const columns = [
    {
      key: 'name', label: 'Industry', sortable: true,
      render: (r) => (
        <div className="flex items-center gap-3">
          <span className="text-lg">{r.icon || '🏢'}</span>
          <Link to={`/content/industries/${r._id}`} className="text-sm text-ink hover:text-ultra">{r.name}</Link>
        </div>
      ),
    },
    { key: 'isPublished', label: 'Status', render: (r) => <StatusPill status={r.isPublished ? 'published' : 'draft'} /> },
    { key: 'updatedAt', label: 'Updated', render: (r) => <span className="text-mono text-xs text-slate">{formatDate(r.updatedAt, 'short')}</span> },
    {
      key: 'actions', label: '', align: 'right',
      render: (row) => (
        <div className="flex items-center justify-end gap-1">
          <Link to={`/content/industries/${row._id}`} className="p-1.5 text-slate hover:text-ink"><Edit3 size={13} /></Link>
          <button onClick={() => setDeleteId(row._id)} className="p-1.5 text-slate hover:text-danger"><Trash2 size={13} /></button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Content / Industries"
        title={<>Industries <span className="text-italic-fraunces text-ultra">served</span></>}
        subtitle="Vertical positioning — shown on /industries and the industries dropdown."
        actions={<Button to="/content/industries/new" icon={Plus}>New industry</Button>}
      />
      <FilterBar>
        <SearchInput value={search} onChange={setSearch} placeholder="Search industries…" className="w-64" />
        <Select
          className="w-32"
          options={[{ value: '', label: 'All statuses' }, { value: 'published', label: 'Published' }, { value: 'draft', label: 'Draft' }]}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />
      </FilterBar>
      <DataTable
        columns={columns} rows={data?.data || []} loading={isLoading}
        meta={data?.meta} onPageChange={setPage} onLimitChange={(l) => { setLimit(l); setPage(1); }}
        sort={sort} onSortChange={setSort}
        emptyIcon={Building2} emptyTitle="No industries yet" emptySubtitle="Add the verticals you serve."
        emptyAction={<Button to="/content/industries/new" icon={Plus}>New industry</Button>}
      />
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => remove.mutate(deleteId)} loading={remove.isPending} title="Delete this industry?" confirmLabel="Delete" variant="danger" />
    </>
  );
}

const workflowSchema = z.array(z.object({
  title: z.string().trim().min(1, 'Enter a step title').max(60),
  description: z.string().trim().min(1, 'Describe this step').max(220),
})).max(6);

function WorkflowFields({ field, workflow, register, errors }) {
  return (
    <>
      {workflow.fields.map((row, index) => (
        <fieldset key={row.id} className="border border-hairline-strong p-4 space-y-3">
          <legend className="text-sm px-2">Step {index + 1}</legend>
          <Input label="Step title" required maxLength={60} {...register(`${field}.${index}.title`)} error={errors[field]?.[index]?.title?.message} />
          <Textarea label="Step description" required rows={2} maxLength={220} {...register(`${field}.${index}.description`)} error={errors[field]?.[index]?.description?.message} />
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="xs" variant="ghost" icon={ArrowUp} disabled={!index} onClick={() => workflow.move(index, index - 1)}>Up</Button>
            <Button type="button" size="xs" variant="ghost" icon={ArrowDown} disabled={index === workflow.fields.length - 1} onClick={() => workflow.move(index, index + 1)}>Down</Button>
            <Button type="button" size="xs" variant="ghost" icon={Trash2} onClick={() => workflow.remove(index)}>Remove</Button>
          </div>
        </fieldset>
      ))}
      <Button type="button" size="sm" variant="ghost" icon={Plus} disabled={workflow.fields.length >= 6} onClick={() => workflow.append({ title: '', description: '' })}>Add step</Button>
    </>
  );
}

const industrySchema = z.object({
  name: z.string().min(1, 'Required'),
  slug: z.string().min(1, 'Required'),
  shortDescription: z.string().min(1, 'Required').max(400, 'Max 400 characters'),
  coverMode: z.enum(['editorial', 'upload']),
  imageAlt: z.string().trim().max(180).optional(),
  ctaLabel: z.string().trim().max(48).optional(),
  ctaPath: z.enum(['/consultation', '/contact', '/services']),
  workflowTitle: z.string().trim().max(90).optional(),
  hideWorkflow: z.boolean().optional(),
  workflow: workflowSchema,
  modelingWorkflow: workflowSchema.optional(),
  icon: z.string().optional(),
  isPublished: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  order: z.coerce.number().optional(),
  challenges: z.array(z.object({ title: z.string().optional(), description: z.string().optional() })).optional(),
  solutions: z.array(z.object({ title: z.string().optional(), description: z.string().optional(), icon: z.string().optional() })).optional(),
  seo: z.object({ metaTitle: z.string().optional(), metaDescription: z.string().optional() }).optional(),
});

export function IndustryEditPage() {
  const { id } = useParams();
  const isNew = id === 'new';
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [description, setDescription] = useState('');
  const [heroImage, setHeroImage] = useState(null);

  const { data: ind, isLoading } = useQuery({
    queryKey: ['admin', 'industry', id],
    queryFn: () => industriesApi.get(id),
    enabled: !isNew,
  });

  const { register, handleSubmit, control, reset, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(industrySchema),
    defaultValues: { name: '', slug: '', shortDescription: '', isPublished: true, isFeatured: false, challenges: [], solutions: [], seo: {}, coverMode: 'editorial', ctaPath: '/consultation', workflow: [], hideWorkflow: false },
  });

  const challengesArr = useFieldArray({ control, name: 'challenges' });
  const solutionsArr = useFieldArray({ control, name: 'solutions' });
  const workflow = useFieldArray({ control, name: 'workflow' });
  const modeling = useFieldArray({ control, name: 'modelingWorkflow' });
  const interior = watch('slug') === 'interior-design';

  useEffect(() => {
    if (ind && !isNew) {
      reset({
        ...ind,
        coverMode: ind.coverMode || 'editorial',
        ctaPath: ind.ctaPath || '/consultation',
        workflow: ind.workflow || [],
        modelingWorkflow: ind.modelingWorkflow || [],
        hideWorkflow: Boolean(ind.hideWorkflow),
        challenges: (ind.challenges || []).map((c) => ({ title: c.title || '', description: c.description || '' })),
        solutions: (ind.solutions || []).map((s) => ({ title: s.title || '', description: s.description || '', icon: s.icon || '' })),
      });
      setDescription(ind.description || '');
      setHeroImage(ind.heroImage || null);
    }
  }, [ind, isNew, reset]);

  const name = watch('name');
  useEffect(() => {
    if (isNew && name) setValue('slug', slugify(name));
  }, [name, isNew, setValue]);

  const save = useMutation({
    mutationFn: (payload) => {
      const clean = {
        ...payload,
        description,
        heroImage: heroImage?.url ? heroImage : null,
        coverMode: heroImage?.url ? payload.coverMode : 'editorial',
        seo: { ...ind?.seo, ...payload.seo },
        challenges: (payload.challenges || []).filter((c) => c.title || c.description),
        solutions: (payload.solutions || []).filter((s) => s.title || s.description || s.icon),
      };
      return isNew ? industriesApi.create(clean) : industriesApi.update(id, clean);
    },
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ['admin', 'industries'] });
      if (!isNew) qc.setQueryData(['admin', 'industry', id], data);
      toast.success(isNew ? 'Industry created' : 'Industry updated');
      if (isNew) navigate(`/content/industries/${data._id || data.industry?._id}`, { replace: true });
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  if (!isNew && isLoading) return <PageLoader label="Loading industry" />;

  const arrayField = (arr, fieldName, label, opts = {}) => (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div className="text-mono text-xs uppercase tracking-widest text-slate">{label}</div>
        <Button
          type="button" variant="ghost" size="xs" icon={Plus}
          onClick={() => arr.append(opts.withIcon ? { title: '', description: '', icon: '' } : { title: '', description: '' })}
        >Add</Button>
      </div>
      {arr.fields.length === 0 ? (
        <div className="text-slate text-sm">None yet.</div>
      ) : (
        <div className="space-y-3">
          {arr.fields.map((f, i) => (
            <div key={f.id} className="flex gap-2 items-start p-3 border border-hairline-strong">
              <div className="flex-1 space-y-2">
                <input
                  className="w-full px-3 py-2 text-sm bg-surface border border-hairline-strong focus:border-ultra focus:outline-none"
                  placeholder="Title"
                  {...register(`${fieldName}.${i}.title`)}
                />
                <textarea
                  className="w-full px-3 py-2 text-sm bg-surface border border-hairline-strong focus:border-ultra focus:outline-none"
                  placeholder="Description"
                  rows={2}
                  {...register(`${fieldName}.${i}.description`)}
                />
                {opts.withIcon && (
                  <input
                    className="w-full px-3 py-2 text-sm bg-surface border border-hairline-strong focus:border-ultra focus:outline-none"
                    placeholder="Icon (optional)"
                    {...register(`${fieldName}.${i}.icon`)}
                  />
                )}
              </div>
              <button type="button" onClick={() => arr.remove(i)} className="text-slate hover:text-danger p-2"><Trash2 size={13} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit((d) => save.mutate(d))}>
      <Breadcrumbs items={[
        { label: 'Content', href: '/content/industries' },
        { label: 'Industries', href: '/content/industries' },
        { label: isNew ? 'New' : ind?.name || 'Edit' },
      ]} />
      <PageHeader
        eyebrow={isNew ? 'Create · Industry' : `Editing · ${ind?.slug || ''}`}
        title={isNew ? 'New industry' : ind?.name || 'Edit industry'}
        actions={
          <>
            <Button type="button" variant="ghost" to="/content/industries" icon={ArrowLeft}>Back</Button>
            {!isNew && ind?.slug && (
              <Button type="button" variant="ghost" href={`${import.meta.env.VITE_PUBLIC_SITE_URL || ''}/industries/${ind.slug}`} target="_blank" iconRight={ExternalLink}>View live</Button>
            )}
            <Button type="submit" icon={Save} loading={save.isPending}>Save</Button>
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Card>
            <div className="text-eyebrow mb-4">01 / Basics</div>
            <div className="space-y-4">
              <Input label="Industry name" required {...register('name')} error={errors.name?.message} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Slug" required prefix="/industries/" {...register('slug')} error={errors.slug?.message} />
                <Input label="Icon (emoji)" placeholder="🏥" {...register('icon')} />
              </div>
              <Textarea
                label="Short description"
                required
                rows={3}
                placeholder="One or two sentences shown on industry cards and listings…"
                {...register('shortDescription')}
                error={errors.shortDescription?.message}
              />
            </div>
          </Card>

          <Card>
            <div className="text-eyebrow mb-4">02 / Cover and call to action</div>
            <div className="space-y-4">
              <ImageUpload label="Custom image" value={heroImage} onChange={(image) => {
                setHeroImage(image);
                setValue('coverMode', image?.url ? 'upload' : 'editorial');
                setValue('imageAlt', '');
              }} hint="Use a centered photo in landscape orientation (JPG, PNG or WebP)." />
              <Select label="Cover image" {...register('coverMode')} options={[
                { value: 'editorial', label: 'Industry artwork when available' },
                { value: 'upload', label: 'Use uploaded photo', disabled: !heroImage?.url },
              ]} hint="When artwork is selected, the uploaded photo can appear alongside the description." />
              <Input label="Image alt text" {...register('imageAlt')} maxLength={180} error={errors.imageAlt?.message} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Hero button text" placeholder="Book a consultation" maxLength={48} {...register('ctaLabel')} />
                <Select label="Button destination" {...register('ctaPath')} options={[
                  { value: '/consultation', label: 'Consultation' },
                  { value: '/contact', label: 'Contact' },
                  { value: '/services', label: 'All services' },
                ]} />
              </div>
            </div>
          </Card>

          <Card>
            <div className="text-eyebrow mb-4">03 / Workflow</div>
            <div className="space-y-4">
              <Switch label={interior ? 'Hide both workflows on this page' : 'Hide workflow on this page'} {...register('hideWorkflow')} />
              <Input label={interior ? 'Website workflow heading' : 'Workflow heading'} placeholder={interior ? 'Website and marketing workflow' : 'How we work'} maxLength={90} {...register('workflowTitle')} />
              <p className="text-sm text-slate">Leave the list empty for the standard industry workflow. Add up to six steps to replace it.</p>
              <WorkflowFields field="workflow" workflow={workflow} register={register} errors={errors} />
              {interior && (
                <div className="space-y-4 pt-5 border-t border-hairline">
                  <h3 className="text-sm font-medium">3D modeling workflow</h3>
                  <p className="text-sm text-slate">These steps are independent of the website workflow. Leave empty for the standard modeling process.</p>
                  <WorkflowFields field="modelingWorkflow" workflow={modeling} register={register} errors={errors} />
                </div>
              )}
            </div>
          </Card>

          <Card>
            <div className="text-eyebrow mb-4">04 / Description</div>
            <RichEditor value={description} onChange={setDescription} placeholder="Describe how MetlifeDM helps this industry…" />
          </Card>

          <Card>
            <div className="text-eyebrow mb-4">05 / Challenges & solutions</div>
            <div className="grid gap-6 xl:grid-cols-2">
              {arrayField(challengesArr, 'challenges', 'Challenges')}
              {arrayField(solutionsArr, 'solutions', 'Solutions', { withIcon: true })}
            </div>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card>
            <div className="text-eyebrow mb-4">Publish</div>
            <div className="space-y-4">
              <Switch label="Published" {...register('isPublished')} />
              <Switch label="Featured" {...register('isFeatured')} />
              <Input label="Display order" type="number" {...register('order')} />
            </div>
          </Card>
          <Card>
            <div className="text-eyebrow mb-4">SEO</div>
            <div className="space-y-4">
              <Input label="Meta title" {...register('seo.metaTitle')} />
              <Textarea label="Meta description" rows={3} {...register('seo.metaDescription')} />
            </div>
          </Card>
        </aside>
      </div>
    </form>
  );
}
