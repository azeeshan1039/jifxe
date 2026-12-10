import { saveSettingsAction } from "@/app/actions/admin";
import { getSettings } from "@/lib/db";
import { isSupabaseConfigured } from "@/lib/supabase/admin";

export default async function AdminSettings() {
  const s = await getSettings();
  const supabase = isSupabaseConfigured();

  return (
    <div className="max-w-3xl">
      <p className="label">STORE</p>
      <h1 className="display-section mb-4 mt-2">SETTINGS.</h1>
      <p className="mb-8 text-sm text-mute">
        Database: {supabase ? "Supabase connected" : "Local JSON fallback (.data/store.json). Add Supabase env keys to use Postgres."}
      </p>
      <form action={saveSettingsAction} className="space-y-5 bg-paper p-6">
        <Field name="announcement" label="ANNOUNCEMENT BAR" defaultValue={s.announcement} />
        <div className="grid gap-5 md:grid-cols-2">
          <Field name="shippingFee" label="SHIPPING FEE" type="number" defaultValue={s.shippingFee} />
          <Field
            name="freeShippingThreshold"
            label="FREE SHIPPING OVER"
            type="number"
            defaultValue={s.freeShippingThreshold}
          />
        </div>
        <Field name="email" label="EMAIL" defaultValue={s.email} />
        <Field name="phone" label="PHONE" defaultValue={s.phone} />
        <Field name="location" label="LOCATION" defaultValue={s.location} />
        <Field name="hours" label="HOURS" defaultValue={s.hours} />
        <input type="hidden" name="whatsapp" defaultValue={s.whatsapp || s.phone} />
        <input type="hidden" name="instagram" defaultValue={s.instagram} />
        <input type="hidden" name="facebook" defaultValue={s.facebook} />
        <input type="hidden" name="pinterest" defaultValue={s.pinterest} />
        <Field name="heroEyebrow" label="HERO EYEBROW" defaultValue={s.heroEyebrow} />
        <Field name="heroTitle" label="HERO TITLE" defaultValue={s.heroTitle} />
        <TextAreaField name="heroSubtitle" label="HERO SUBTITLE" defaultValue={s.heroSubtitle} />
        <Field name="collectionEyebrow" label="COLLECTION EYEBROW" defaultValue={s.collectionEyebrow} />
        <Field name="collectionTitle" label="COLLECTION TITLE" defaultValue={s.collectionTitle} />
        <Field name="collectionLabel" label="COLLECTION LABEL" defaultValue={s.collectionLabel} />
        <Field name="collectionHeading" label="COLLECTION HEADING" defaultValue={s.collectionHeading} />
        <TextAreaField name="collectionBody" label="COLLECTION BODY" defaultValue={s.collectionBody} />
        <Field name="philosophyQuote" label="PHILOSOPHY QUOTE" defaultValue={s.philosophyQuote} />
        <TextAreaField name="philosophyBody" label="PHILOSOPHY BODY" defaultValue={s.philosophyBody} />
        <button className="bg-ink px-8 py-3 text-[11px] tracking-[0.16em] text-white">SAVE SETTINGS</button>
      </form>
    </div>
  );
}

function Field({
  name,
  label,
  defaultValue,
  type = "text",
}: {
  name: string;
  label: string;
  defaultValue?: string | number;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-[11px] tracking-[0.16em] text-mute">{label}</span>
      <input name={name} type={type} defaultValue={defaultValue} className="mt-2 w-full border border-line px-3 py-3" />
    </label>
  );
}

function TextAreaField({
  name,
  label,
  defaultValue,
}: {
  name: string;
  label: string;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="text-[11px] tracking-[0.16em] text-mute">{label}</span>
      <textarea name={name} rows={3} defaultValue={defaultValue} className="mt-2 w-full border border-line px-3 py-3" />
    </label>
  );
}
