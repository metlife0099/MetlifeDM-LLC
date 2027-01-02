import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Clock, Video, ArrowUpRight, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { Container, Section, Eyebrow, HeroImage } from '@/components/ui/Layout.jsx';
import { Input, Textarea, Select, Checkbox } from '@/components/ui/index.jsx';
import Button from '@/components/ui/Button.jsx';
import Seo from '@/components/seo/Seo.jsx';
import { leadsApi } from '@/api/index.js';
import { getErrorMessage } from '@/api/client.js';
import { BUDGET_OPTIONS, TIMELINE_OPTIONS, SERVICE_CATEGORIES } from '@/utils/constants.js';
import { cn } from '@/utils/format.js';
import { consultationDates, formatConsultationDate } from '@/utils/consultationDates.js';
import { trackEvent } from '@/utils/analytics.js';

const consultationSchema = z.object({
  firstName: z.string().trim().min(2, 'At least 2 characters'),
  lastName: z.string().trim().min(2, 'At least 2 characters'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  company: z.string().optional(),
  website: z.string().url('Enter a valid URL').optional().or(z.literal('')),
  role: z.string().optional(),
  preferredDate: z.string().min(1, 'Pick a date'),
  preferredTimeSlot: z.string().min(1, 'Pick a time'),
  timezone: z.string().default('America/New_York'),
  durationMinutes: z.number().default(30),
  meetingType: z.enum(['google_meet', 'zoom', 'phone', 'in_person']).default('google_meet'),
  servicesInterested: z.array(z.string()).optional(),
  projectGoals: z.string().min(10, 'Tell us a bit about your goals'),
  budget: z.string().optional(),
  urgency: z.enum(['immediate', '1-3_months', '3-6_months', 'exploring']).default('exploring'),
  additionalNotes: z.string().optional(),
  agreeTerms: z.literal(true, { errorMap: () => ({ message: 'Please accept the terms' }) }),
});

const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00',
];

const MEETING_TYPES = [
  { value: 'google_meet', label: 'Google Meet', icon: Video },
  { value: 'zoom', label: 'Zoom', icon: Video },
  { value: 'phone', label: 'Phone', icon: Clock },
];

const TIMEZONES = [
  { value: 'America/New_York', label: 'Eastern Time' },
  { value: 'America/Chicago', label: 'Central Time' },
  { value: 'America/Denver', label: 'Mountain Time' },
  { value: 'America/Los_Angeles', label: 'Pacific Time' },
];

export default function ConsultationPage() {
  const [dates, setDates] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      preferredDate: '',
      preferredTimeSlot: '',
      timezone: 'America/New_York',
      durationMinutes: 30,
      meetingType: 'google_meet',
      urgency: 'exploring',
      servicesInterested: [],
    },
  });

  const services = watch('servicesInterested') || [];
  const timezone = watch('timezone');
  const selectedDate = watch('preferredDate');
  const selectedTime = watch('preferredTimeSlot');
  const meetingType = watch('meetingType');

  // A static deployment can outlive every date available at build time.
  useEffect(() => {
    const refresh = () => {
      const options = consultationDates(timezone);
      setDates(options);
      if (!options.includes(getValues('preferredDate'))) {
        setValue('preferredDate', options[0]);
        setValue('preferredTimeSlot', '');
      }
    };
    refresh();
    window.addEventListener('focus', refresh);
    return () => window.removeEventListener('focus', refresh);
  }, [timezone, getValues, setValue]);

  const mutation = useMutation({
    mutationFn: leadsApi.bookConsultation,
    onSuccess: () => {
      trackEvent('generate_lead', { lead_source: 'consultation_form', form_name: 'consultation_form' });
      toast.success('Consultation request received. We will confirm availability by email.');
      reset({
        preferredDate: selectedDate,
        preferredTimeSlot: '',
        timezone,
        durationMinutes: 30,
        meetingType: 'google_meet',
        urgency: 'exploring',
        servicesInterested: [],
      });
    },
    onError: (e) => toast.error(getErrorMessage(e)),
  });

  const onSubmit = (data) => {
    // eslint-disable-next-line no-unused-vars
    const { agreeTerms, ...payload } = data;
    const options = consultationDates(timezone);
    if (!options.includes(payload.preferredDate)) {
      setDates(options);
      setValue('preferredDate', options[0]);
      setValue('preferredTimeSlot', '');
      toast.error('That date has passed. Please choose a new date and time.');
      return;
    }
    // Unfilled optional fields (empty Select/Input) come through as "" —
    // strip them so the backend's optional/enum validators see them as
    // absent rather than an invalid empty-string value.
    Object.keys(payload).forEach((key) => {
      if (payload[key] === '') delete payload[key];
    });
    mutation.mutate(payload);
  };

  const toggleService = (val) => {
    const next = services.includes(val)
      ? services.filter((s) => s !== val)
      : [...services, val];
    setValue('servicesInterested', next);
  };


  return (
    <>
      <Seo
        title="Book a Digital Marketing Consultation"
        description="Request a 30-minute consultation with MetlifeDM to discuss your business goals, current marketing constraints, preferred schedule and useful next steps."
        keywords="free marketing consultation, book a growth strategy call, marketing audit consultation, free SEO consultation, digital marketing strategy call"
      />

      <Section tone="ink" spacing="lg" divider={false} className="relative">
        <HeroImage
          src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=1920&q=80&auto=format&fit=crop"
          alt="A strategy conversation"
        />
        <Container className="relative z-10">
          <Eyebrow number="00" light>Consultation / 30-minute call request</Eyebrow>
          <h1 className="text-display-hero mt-8 max-w-4xl text-ivory">
            Request a strategy call.<br />
            <span className="text-italic-fraunces text-ultra-soft">We&apos;ll confirm the time.</span>
          </h1>
          <p className="text-ivory/75 text-lg mt-8 max-w-xl leading-relaxed">
            Tell us what you want to discuss and choose a preferred window. We&apos;ll review the request and confirm an available time by email.
          </p>

          {/* What to expect */}
          <div className="mt-14 grid gap-px bg-hairline border border-hairline md:grid-cols-4">
            {[
              { icon: '01', title: 'Send brief', body: 'Fill out the form. Takes 2 minutes.' },
              { icon: '02', title: 'Availability review', body: 'We check your preferred date and time.' },
              { icon: '03', title: 'Get confirmation', body: 'We email the final time and meeting details.' },
              { icon: '04', title: 'Have the call', body: 'Discuss goals, constraints and useful next steps.' },
            ].map((s) => (
              <div key={s.icon} className="bg-ivory p-6">
                <div className="num-plate text-slate text-xs mb-3">{s.icon}</div>
                <h2 className="text-display-sm mb-2">{s.title}</h2>
                <p className="text-slate text-xs leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <motion.form
            id="consultation-form"
            name="consultation_form"
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid gap-14 lg:grid-cols-[1.2fr_1fr]"
          >
            {/* Left: form fields */}
            <div className="space-y-10">
              <div>
                <Eyebrow number="01">About you</Eyebrow>
                <div className="mt-6 space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <Input label="First name *" {...register('firstName')} error={errors.firstName?.message} />
                    <Input label="Last name *" {...register('lastName')} error={errors.lastName?.message} />
                  </div>
                  <div className="grid gap-6 md:grid-cols-2">
                    <Input label="Work email *" type="email" {...register('email')} error={errors.email?.message} />
                    <Input label="Phone *" type="tel" {...register('phone')} error={errors.phone?.message} />
                  </div>
                  <div className="grid gap-6 md:grid-cols-2">
                    <Input label="Company" {...register('company')} error={errors.company?.message} />
                    <Input label="Your role" {...register('role')} error={errors.role?.message} />
                  </div>
                  <Input label="Website" type="url" placeholder="https://" {...register('website')} error={errors.website?.message} />
                </div>
              </div>

              <div>
                <Eyebrow number="02">Your goals</Eyebrow>
                <div className="mt-6 space-y-6">
                  <Textarea
                    label="What are you trying to grow? *"
                    rows={5}
                    placeholder="Revenue targets, current bottlenecks, what you've tried before…"
                    {...register('projectGoals')}
                    error={errors.projectGoals?.message}
                  />

                  <div>
                    <span className="text-eyebrow block mb-3">Services of interest</span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_CATEGORIES.slice(0, 8).map((s) => {
                        const active = services.includes(s.value);
                        return (
                          <button
                            key={s.value}
                            type="button"
                            onClick={() => toggleService(s.value)}
                            className={cn(
                              'px-4 py-2 text-mono text-xs uppercase tracking-widest border transition-colors',
                              active ? 'bg-ink text-ivory border-ink' : 'border-hairline hover:border-ink'
                            )}
                          >
                            <span className="mr-1.5">{s.icon}</span>
                            {s.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <Select
                    label="Estimated budget"
                    {...register('budget')}
                    error={errors.budget?.message}
                    options={[{ value: '', label: 'Select…' }, ...BUDGET_OPTIONS]}
                  />

                  <Select
                    label="How soon are you looking to start?"
                    {...register('urgency')}
                    error={errors.urgency?.message}
                    options={TIMELINE_OPTIONS}
                  />

                  <Textarea
                    label="Anything else?"
                    rows={3}
                    placeholder="Optional. Anything a strategist should know before the call?"
                    {...register('additionalNotes')}
                  />
                </div>
              </div>
            </div>

            {/* Right: scheduling */}
            <div className="lg:sticky lg:top-32 lg:self-start space-y-8">
              <div>
                <Eyebrow number="03">Preferred date</Eyebrow>
                <p className="mt-3 text-xs leading-relaxed text-slate">Dates shown are request options, not live calendar availability.</p>
                <div className="mt-6 grid min-h-52 grid-cols-5 gap-2">
                  {dates.map((iso) => {
                    const active = selectedDate === iso;
                    return (
                      <button
                        key={iso}
                        type="button"
                        aria-pressed={active}
                        aria-label={formatConsultationDate(iso)}
                        onClick={() => setValue('preferredDate', iso, { shouldValidate: true })}
                        className={cn(
                          'px-1 py-3 border text-center transition-colors',
                          active ? 'bg-ink text-ivory border-ink' : 'border-hairline hover:border-ink'
                        )}
                      >
                        <div className="text-mono text-[0.65rem] uppercase tracking-widest opacity-60">
                          {formatConsultationDate(iso, { weekday: 'short' })}
                        </div>
                        <div className="text-display-sm mt-1 num-plate">
                          {Number(iso.slice(-2))}
                        </div>
                        <div className="text-mono text-[0.65rem] uppercase tracking-widest opacity-60 mt-1">
                          {formatConsultationDate(iso, { month: 'short' })}
                        </div>
                      </button>
                    );
                  })}
                </div>
                {errors.preferredDate && (
                  <div className="text-mono text-xs text-danger mt-2">{errors.preferredDate.message}</div>
                )}
              </div>

              <div>
                <Eyebrow number="04">Preferred time</Eyebrow>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={selectedTime === t}
                      onClick={() => setValue('preferredTimeSlot', t, { shouldValidate: true })}
                      className={cn(
                        'p-3 border text-mono text-xs uppercase tracking-widest transition-colors',
                        selectedTime === t
                          ? 'bg-ink text-ivory border-ink'
                          : 'border-hairline hover:border-ink'
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                {errors.preferredTimeSlot && (
                  <div className="text-mono text-xs text-danger mt-2">{errors.preferredTimeSlot.message}</div>
                )}
              </div>

              <Select
                label="Time zone"
                {...register('timezone')}
                options={TIMEZONES}
              />

              <div>
                <Eyebrow number="05">Meeting type</Eyebrow>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {MEETING_TYPES.map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={meetingType === value}
                      onClick={() => setValue('meetingType', value)}
                      className={cn(
                        'p-4 border flex flex-col items-center gap-2 transition-colors',
                        meetingType === value
                          ? 'bg-ink text-ivory border-ink'
                          : 'border-hairline hover:border-ink'
                      )}
                    >
                      <Icon size={18} strokeWidth={1.25} />
                      <span className="text-mono text-[0.65rem] uppercase tracking-widest">{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary card */}
              {selectedTime && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-ultra bg-ultra-tint p-6"
                >
                  <div className="text-mono text-xs uppercase tracking-widest text-ultra mb-3 flex items-center gap-2">
                    <Check size={12} strokeWidth={2} />
                    Requested window
                  </div>
                  <div className="text-display-sm">
                    {formatConsultationDate(selectedDate)}
                  </div>
                  <div className="text-mono text-sm text-ink mt-2">
                    {selectedTime} {TIMEZONES.find((item) => item.value === timezone)?.label} · 30 minutes · {MEETING_TYPES.find((m) => m.value === meetingType)?.label}
                  </div>
                </motion.div>
              )}

              <Checkbox
                label={
                  <>
                    I agree to MetlifeDM&apos;s{' '}
                    <a href="/privacy" className="link-underline text-ink">privacy policy</a>.
                  </>
                }
                {...register('agreeTerms')}
                error={errors.agreeTerms?.message}
              />

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? 'Sending…' : 'Submit consultation request'}
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </Button>
            </div>
          </motion.form>
        </Container>
      </Section>
    </>
  );
}
