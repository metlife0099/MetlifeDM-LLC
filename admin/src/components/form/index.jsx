import { forwardRef, useId, useState, useRef } from 'react';
import { Upload, X, Check, ChevronDown, Loader2 } from 'lucide-react';
import { cn } from '@/utils/format.js';
import { mediaApi } from '@/api/index.js';
import { getErrorMessage } from '@/api/client.js';

/* ————— Label ————— */
export const Label = ({ children, required, className, as: Component = 'label', ...props }) => (
  <Component
    className={cn(
      'block text-mono text-[0.65rem] uppercase tracking-widest text-slate mb-1.5',
      className
    )}
    {...props}
  >
    {children}
    {required && <span className="text-danger ml-0.5">*</span>}
  </Component>
);

/* ————— Field wrapper ————— */
const Field = ({ label, required, error, hint, htmlFor, errorId, hintId, children }) => (
  <div>
    {label && (
      <Label as={htmlFor ? 'label' : 'div'} {...(htmlFor ? { htmlFor } : {})} required={required}>
        {label}
      </Label>
    )}
    {children}
    {error && (
      <div id={errorId} role="alert" className="text-mono text-xs text-danger mt-1.5">
        {error}
      </div>
    )}
    {!error && hint && (
      <div id={hintId} className="text-mono text-xs text-slate mt-1.5">
        {hint}
      </div>
    )}
  </div>
);

/* ————— Input ————— */
export const Input = forwardRef(
  (
    {
      id,
      label,
      required,
      error,
      hint,
      className,
      prefix,
      suffix,
      'aria-describedby': describedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const controlId = id || generatedId;
    const errorId = `${controlId}-error`;
    const hintId = `${controlId}-hint`;
    const descriptionIds = [describedBy, error ? errorId : hint ? hintId : null]
      .filter(Boolean)
      .join(' ') || undefined;

    return (
      <Field
        label={label}
        required={required}
        error={error}
        hint={hint}
        htmlFor={controlId}
        errorId={errorId}
        hintId={hintId}
      >
        <div className={cn(
          'flex items-center border bg-surface transition-colors',
          error ? 'border-danger' : 'border-hairline-strong hover:border-slate focus-within:border-ultra'
        )}>
          {prefix && <span className="pl-3 text-slate">{prefix}</span>}
          <input
            id={controlId}
            ref={ref}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={descriptionIds}
            className={cn(
              'flex-1 px-3 py-2 text-sm bg-transparent placeholder:text-slate-soft focus:outline-none',
              className
            )}
            {...props}
          />
          {suffix && <span className="pr-3 text-slate">{suffix}</span>}
        </div>
      </Field>
    );
  }
);
Input.displayName = 'Input';

/* ————— Textarea ————— */
export const Textarea = forwardRef(
  ({ id, label, required, error, hint, className, 'aria-describedby': describedBy, ...props }, ref) => {
    const generatedId = useId();
    const controlId = id || generatedId;
    const errorId = `${controlId}-error`;
    const hintId = `${controlId}-hint`;
    const descriptionIds = [describedBy, error ? errorId : hint ? hintId : null]
      .filter(Boolean)
      .join(' ') || undefined;

    return (
      <Field label={label} required={required} error={error} hint={hint} htmlFor={controlId} errorId={errorId} hintId={hintId}>
        <textarea
          id={controlId}
          ref={ref}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={descriptionIds}
          className={cn(
            'w-full px-3 py-2 text-sm bg-surface border transition-colors placeholder:text-slate-soft focus:outline-none resize-none',
            error ? 'border-danger' : 'border-hairline-strong hover:border-slate focus:border-ultra',
            className
          )}
          rows={4}
          {...props}
        />
      </Field>
    );
  }
);
Textarea.displayName = 'Textarea';

/* ————— Select ————— */
export const Select = forwardRef(
  ({ id, label, required, error, hint, options = [], className, 'aria-describedby': describedBy, ...props }, ref) => {
    const generatedId = useId();
    const controlId = id || generatedId;
    const errorId = `${controlId}-error`;
    const hintId = `${controlId}-hint`;
    const descriptionIds = [describedBy, error ? errorId : hint ? hintId : null]
      .filter(Boolean)
      .join(' ') || undefined;

    return (
      <Field label={label} required={required} error={error} hint={hint} htmlFor={controlId} errorId={errorId} hintId={hintId}>
        <div className="relative">
          <select
            id={controlId}
            ref={ref}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={descriptionIds}
            className={cn(
              'w-full appearance-none px-3 py-2 pr-9 text-sm bg-surface border transition-colors focus:outline-none',
              error ? 'border-danger' : 'border-hairline-strong hover:border-slate focus:border-ultra',
              className
            )}
            {...props}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value} disabled={o.disabled}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            strokeWidth={1.5}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate pointer-events-none"
          />
        </div>
      </Field>
    );
  }
);
Select.displayName = 'Select';

/* ————— Checkbox ————— */
export const Checkbox = forwardRef(({ label, error, ...props }, ref) => (
  <div>
    <label className="inline-flex items-start gap-2.5 cursor-pointer select-none">
      <span className="relative mt-0.5">
        <input ref={ref} type="checkbox" className="peer sr-only" aria-invalid={error ? true : undefined} {...props} />
        <span
          className={cn(
            'block w-4 h-4 border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ultra peer-focus-visible:ring-offset-2',
            'border-hairline-strong bg-surface peer-checked:bg-ultra peer-checked:border-ultra',
            error && 'border-danger'
          )}
        />
        <Check
          size={12}
          strokeWidth={3}
          className="absolute inset-0 m-auto text-ivory opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
        />
      </span>
      {label && <span className="text-sm text-ink leading-tight">{label}</span>}
    </label>
    {error && <div role="alert" className="text-mono text-xs text-danger mt-1.5">{error}</div>}
  </div>
));
Checkbox.displayName = 'Checkbox';

/* ————— Switch ————— */
export const Switch = forwardRef(({ label, description, ...props }, ref) => (
  <label className="flex items-center justify-between gap-4 cursor-pointer select-none">
    <div className="flex-1">
      {label && <div className="text-sm text-ink">{label}</div>}
      {description && <div className="text-mono text-xs text-slate mt-1">{description}</div>}
    </div>
    <span className="relative shrink-0">
      <input ref={ref} type="checkbox" className="peer sr-only" {...props} />
      <span className="block w-9 h-5 bg-hairline-strong peer-checked:bg-ultra peer-focus-visible:ring-2 peer-focus-visible:ring-ultra peer-focus-visible:ring-offset-2 transition-colors rounded-full" />
      <span className="absolute top-0.5 left-0.5 w-4 h-4 bg-ivory rounded-full transition-transform peer-checked:translate-x-4" />
    </span>
  </label>
));
Switch.displayName = 'Switch';

/* ————— MultiSelect (simple chip-based) ————— */
export const MultiSelect = ({
  label,
  required,
  error,
  hint,
  options = [],
  value = [],
  onChange,
}) => {
  const toggle = (v) => {
    const next = value.includes(v) ? value.filter((x) => x !== v) : [...value, v];
    onChange?.(next);
  };
  return (
    <Field label={label} required={required} error={error} hint={hint}>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={label}>
        {options.map((o) => {
          const active = value.includes(o.value);
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => toggle(o.value)}
              aria-pressed={active}
              className={cn(
                'px-3 py-1.5 text-mono text-xs uppercase tracking-widest border transition-colors',
                active ? 'bg-ink text-ivory border-ink' : 'bg-surface text-ink border-hairline-strong hover:border-ink'
              )}
            >
              {o.icon && <span className="mr-1">{o.icon}</span>}
              {o.label}
            </button>
          );
        })}
      </div>
    </Field>
  );
};

/* ————— FileUpload ————— */
export const FileUpload = ({
  label,
  required,
  hint,
  accept,
  multiple = false,
  onChange,
  files = [],
  onRemove,
  error,
}) => {
  const ref = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const list = Array.from(e.dataTransfer.files || []);
    if (list.length) onChange?.(multiple ? list : list[0]);
  };

  return (
    <Field label={label} required={required} error={error} hint={hint}>
      <input
        ref={ref}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(e) => {
          const list = Array.from(e.target.files || []);
          if (list.length) onChange?.(multiple ? list : list[0]);
        }}
      />
      <button
        type="button"
        onClick={() => ref.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={cn(
          'w-full border border-dashed p-6 text-center transition-colors',
          dragOver ? 'border-ultra bg-ultra-tint' : 'border-hairline-strong hover:border-ink bg-surface'
        )}
      >
        <Upload size={20} strokeWidth={1.25} className="text-slate mx-auto mb-3" />
        <div className="text-mono text-xs uppercase tracking-widest">
          Drop {multiple ? 'files' : 'a file'} or click to browse
        </div>
        {accept && (
          <div className="text-mono text-[0.65rem] text-slate mt-1.5">{accept}</div>
        )}
      </button>

      {files?.length > 0 && (
        <div className="mt-3 space-y-2">
          {(Array.isArray(files) ? files : [files]).map((f, i) => (
            <div key={i} className="flex items-center justify-between border border-hairline p-3 bg-ivory-soft">
              <div className="min-w-0 flex-1">
                <div className="text-sm truncate">{f.name || f.url || 'File'}</div>
                {f.size && (
                  <div className="text-mono text-xs text-slate mt-0.5">
                    {(f.size / 1024).toFixed(0)} KB
                  </div>
                )}
              </div>
              {onRemove && (
                <button
                  type="button"
                  onClick={() => onRemove(i)}
                  className="text-slate hover:text-danger p-1"
                  aria-label="Remove file"
                >
                  <X size={14} strokeWidth={1.5} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </Field>
  );
};

/* ————— ImageUpload (single) —————
 * Uploads the picked file to the media library immediately (mediaApi.upload)
 * and reports back a persisted { url, publicId } object — never a raw File,
 * so callers can save the value as-is straight onto a Mongoose doc.
 */
export const ImageUpload = ({ label, value, onChange, hint, error, folder = 'general' }) => {
  const ref = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [localError, setLocalError] = useState('');
  const url = value?.url || (typeof value === 'string' ? value : null);

  const handleFile = async (file) => {
    if (!file) return;
    setLocalError('');
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      setLocalError('Choose a JPEG, PNG, WebP, or GIF image');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setLocalError('Image must be 5 MB or smaller');
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', folder);
      const result = await mediaApi.upload(fd);
      const doc = Array.isArray(result) ? result[0] : result?.media?.[0];
      if (!doc?.url) throw new Error('Upload failed');
      onChange?.({ url: doc.url, publicId: doc.publicId });
    } catch (e) {
      setLocalError(getErrorMessage(e));
    } finally {
      setUploading(false);
    }
  };

  return (
    <Field label={label} error={error || localError} hint={hint}>
      <input
        ref={ref}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) handleFile(file);
        }}
      />
      {url ? (
        <div className="relative w-full max-w-md border border-hairline bg-ivory-soft">
          <img src={url} alt="" className="w-full aspect-video object-cover" />
          {uploading && (
            <div className="absolute inset-0 bg-ink/60 grid place-items-center">
              <Loader2 size={20} className="text-ivory animate-spin" />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-ink/70 p-3 flex items-center justify-between">
            <span className="text-mono text-xs text-ivory">Uploaded</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => ref.current?.click()}
                disabled={uploading}
                className="text-mono text-xs uppercase tracking-widest text-ivory hover:text-ultra-soft disabled:opacity-50"
              >
                Change
              </button>
              <button
                type="button"
                onClick={() => onChange?.(null)}
                disabled={uploading}
                className="text-mono text-xs uppercase tracking-widest text-ivory hover:text-danger disabled:opacity-50"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => ref.current?.click()}
          disabled={uploading}
          className="w-full max-w-md aspect-video border border-dashed border-hairline-strong hover:border-ink bg-surface transition-colors flex flex-col items-center justify-center gap-2 disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 size={20} className="text-slate animate-spin" />
              <span className="text-mono text-xs uppercase tracking-widest text-slate">Uploading…</span>
            </>
          ) : (
            <>
              <Upload size={20} strokeWidth={1.25} className="text-slate" />
              <span className="text-mono text-xs uppercase tracking-widest text-slate">Upload image</span>
            </>
          )}
        </button>
      )}
    </Field>
  );
};

/* ————— Search input ————— */
export const SearchInput = ({ value, onChange, placeholder = 'Search…', className }) => (
  <div className={cn('relative', className)}>
    <input
      type="text"
      aria-label={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      className="w-full pl-9 pr-3 py-2 text-sm bg-surface border border-hairline-strong hover:border-slate focus:border-ultra focus:outline-none transition-colors placeholder:text-slate-soft"
    />
    <svg
      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  </div>
);
