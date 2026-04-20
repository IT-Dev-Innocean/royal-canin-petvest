'use client';

import { Icon } from '@iconify/react';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { useRegistrationForm } from '@/context/RegistrationFormContext';
import { PrivacySection } from '@/components/registration/PrivacySection';
import { RoyalCaninLogo } from '@/components/registration/RoyalCaninLogo';
import {
  RegistrationStyledSelect,
  type RegistrationStyledOption,
} from '@/components/registration/RegistrationStyledSelect';
import {
  INDONESIA_CITY_OPTIONS_BY_PROVINCE,
  INDONESIA_PROVINCE_OPTIONS,
} from '@/lib/indonesia-regions';
import type {
  GenderOption,
  PetGenderOption,
  PetSpeciesOption,
  SocialMediaPlatform,
} from '@/types/registration';

const GENDER_OPTIONS: RegistrationStyledOption[] = [
  { value: 'laki_laki', label: 'Laki-laki' },
  { value: 'perempuan', label: 'Perempuan' },
  { value: 'lainnya', label: 'Lainnya' },
];

const PET_SPECIES_OPTIONS: RegistrationStyledOption[] = [
  { value: 'anjing', label: 'Anjing' },
  { value: 'kucing', label: 'Kucing' },
  { value: 'kelinci', label: 'Kelinci' },
  { value: 'burung', label: 'Burung' },
  { value: 'lainnya', label: 'Lainnya' },
];

const PET_GENDER_OPTIONS: RegistrationStyledOption[] = [
  { value: 'jantan', label: 'Jantan' },
  { value: 'betina', label: 'Betina' },
  { value: 'tidak_diketahui', label: 'Tidak diketahui' },
];

const SOCIAL_MEDIA_CHOICES: {
  value: SocialMediaPlatform;
  label: string;
}[] = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'x', label: 'X (Twitter)' },
  { value: 'shopee', label: 'Shopee' },
  { value: 'lainnya', label: 'Lainnya' },
];

const fieldInputClass =
  'w-full rounded-sm border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#e2001a] focus:outline-none focus:ring-1 focus:ring-[#e2001a]';

function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className='mb-1.5 block text-sm font-bold text-neutral-900'>
      {children}
      {required ? <span className='text-rc-red'> *</span> : null}
    </label>
  );
}

function toggleSocialPlatform(
  current: SocialMediaPlatform[],
  key: SocialMediaPlatform,
  checked: boolean
): SocialMediaPlatform[] {
  if (checked) {
    return current.includes(key) ? current : [...current, key];
  }
  return current.filter((p) => p !== key);
}

export function RegistrationFormView() {
  const router = useRouter();
  const { form, setField, submit, submitting, submitError } =
    useRegistrationForm();

  const cityOptions = useMemo(() => {
    if (!form.province) return [];
    return INDONESIA_CITY_OPTIONS_BY_PROVINCE[form.province] ?? [];
  }, [form.province]);

  return (
    <main className='relative min-h-screen overflow-hidden pb-16'>
      <div
        className='pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-neutral-100/80 blur-2xl'
        aria-hidden
      />
      <div
        className='pointer-events-none absolute -left-20 bottom-24 h-56 w-56 rounded-full bg-neutral-100/80 blur-2xl'
        aria-hidden
      />

      <div className='relative mx-auto flex max-w-lg flex-col gap-6 px-4 pb-8 pt-8'>
        <RoyalCaninLogo className='mb-2' />

        <form
          className='flex flex-col gap-4'
          onSubmit={(e) => {
            e.preventDefault();
            void submit();
          }}>
          <div className='rounded-md border border-neutral-200/90 bg-white p-5 shadow-sm sm:p-6'>
            <div className='flex flex-col gap-5'>
              <div>
                <FieldLabel htmlFor='name' required>
                  Nama
                </FieldLabel>
                <input
                  id='name'
                  name='name'
                  type='text'
                  autoComplete='name'
                  required
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  placeholder='Nama lengkap'
                  className={fieldInputClass}
                />
              </div>

              <div>
                <FieldLabel htmlFor='mobileNumber' required>
                  Nomor ponsel
                </FieldLabel>
                <input
                  id='mobileNumber'
                  name='mobileNumber'
                  type='tel'
                  inputMode='numeric'
                  autoComplete='tel'
                  required
                  minLength={10}
                  maxLength={13}
                  pattern='[0-9]{10,13}'
                  title='Masukkan 10–13 digit angka'
                  value={form.mobileNumber}
                  onKeyDown={(e) => {
                    if (
                      e.key.length === 1 &&
                      !/[0-9]/.test(e.key) &&
                      !e.ctrlKey &&
                      !e.metaKey
                    )
                      e.preventDefault();
                  }}
                  onChange={(e) =>
                    setField('mobileNumber', e.target.value.replace(/\D/g, ''))
                  }
                  placeholder='Contoh: 08xxxxxxxxxx'
                  className={fieldInputClass}
                />
              </div>

              <div>
                <FieldLabel htmlFor='email' required>
                  Email
                </FieldLabel>
                <input
                  id='email'
                  name='email'
                  type='email'
                  autoComplete='email'
                  required
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  placeholder='nama@email.com'
                  className={fieldInputClass}
                />
              </div>

              <div>
                <FieldLabel htmlFor='dateOfBirth' required>
                  Tanggal lahir
                </FieldLabel>
                <input
                  id='dateOfBirth'
                  name='dateOfBirth'
                  type='date'
                  required
                  value={form.dateOfBirth}
                  onChange={(e) => setField('dateOfBirth', e.target.value)}
                  className={fieldInputClass}
                />
              </div>

              <div>
                <FieldLabel htmlFor='gender' required>
                  Jenis kelamin
                </FieldLabel>
                <RegistrationStyledSelect
                  id='gender'
                  name='gender'
                  value={form.gender}
                  onValueChange={(v) =>
                    setField('gender', v as GenderOption)
                  }
                  options={GENDER_OPTIONS}
                  placeholder='Pilih jenis kelamin'
                />
              </div>

              <div>
                <FieldLabel htmlFor='address' required>
                  Alamat
                </FieldLabel>
                <textarea
                  id='address'
                  name='address'
                  required
                  rows={3}
                  value={form.address}
                  onChange={(e) => setField('address', e.target.value)}
                  placeholder='Alamat lengkap'
                  className={`${fieldInputClass} resize-y min-h-20`}
                />
              </div>

              <div>
                <FieldLabel htmlFor='province' required>
                  Provinsi
                </FieldLabel>
                <RegistrationStyledSelect
                  id='province'
                  name='province'
                  value={form.province}
                  onValueChange={(v) => {
                    setField('province', v);
                    setField('city', '');
                  }}
                  options={INDONESIA_PROVINCE_OPTIONS}
                  placeholder='Pilih provinsi'
                />
              </div>

              <div>
                <FieldLabel htmlFor='city' required>
                  Kota / kabupaten
                </FieldLabel>
                <RegistrationStyledSelect
                  id='city'
                  name='city'
                  value={form.city}
                  onValueChange={(v) => setField('city', v)}
                  options={cityOptions}
                  disabled={!form.province || cityOptions.length === 0}
                  placeholder={
                    form.province
                      ? 'Pilih kota atau kabupaten'
                      : 'Pilih provinsi terlebih dahulu'
                  }
                />
              </div>

              <div
                role='group'
                aria-labelledby='social-used-heading'
                className='min-w-0'>
                <p
                  id='social-used-heading'
                  className='mb-1.5 block text-sm font-bold text-neutral-900'>
                  Media sosial yang digunakan
                </p>
                <p className='mb-2 text-xs text-neutral-600'>
                  Boleh pilih lebih dari satu.
                </p>
                <div className='flex flex-col gap-2'>
                  {SOCIAL_MEDIA_CHOICES.map((opt) => {
                    const checked = form.socialMediaUsed.includes(opt.value);
                    return (
                      <label
                        key={opt.value}
                        htmlFor={`social-${opt.value}`}
                        className={`flex cursor-pointer items-center gap-3 rounded-sm border px-3 py-2.5 text-sm font-medium transition ${
                          checked
                            ? 'border-rc-red bg-red-50/60 text-neutral-900'
                            : 'border-neutral-300 bg-white text-neutral-900 hover:border-neutral-400'
                        }`}>
                        <input
                          id={`social-${opt.value}`}
                          name='socialMediaUsed'
                          type='checkbox'
                          checked={checked}
                          onChange={(e) =>
                            setField(
                              'socialMediaUsed',
                              toggleSocialPlatform(
                                form.socialMediaUsed,
                                opt.value,
                                e.target.checked
                              )
                            )
                          }
                          className='rc-checkbox'
                        />
                        {opt.label}
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <FieldLabel htmlFor='socialMediaUsername'>
                  Username media sosial
                </FieldLabel>
                <input
                  id='socialMediaUsername'
                  name='socialMediaUsername'
                  type='text'
                  value={form.socialMediaUsername}
                  onChange={(e) =>
                    setField('socialMediaUsername', e.target.value)
                  }
                  placeholder='Contoh: @nama_akun'
                  className={fieldInputClass}
                />
              </div>

              <div>
                <FieldLabel htmlFor='shopeeUsername'>
                  Username Shopee
                </FieldLabel>
                <input
                  id='shopeeUsername'
                  name='shopeeUsername'
                  type='text'
                  value={form.shopeeUsername}
                  onChange={(e) => setField('shopeeUsername', e.target.value)}
                  placeholder='Username toko / akun Shopee'
                  className={fieldInputClass}
                />
              </div>

              <div>
                <FieldLabel htmlFor='petSpecies' required>
                  Jenis hewan peliharaan
                </FieldLabel>
                <RegistrationStyledSelect
                  id='petSpecies'
                  name='petSpecies'
                  value={form.petSpecies}
                  onValueChange={(v) =>
                    setField('petSpecies', v as PetSpeciesOption)
                  }
                  options={PET_SPECIES_OPTIONS}
                  placeholder='Pilih jenis'
                />
              </div>

              <div>
                <FieldLabel htmlFor='petGender' required>
                  Gender hewan peliharaan
                </FieldLabel>
                <RegistrationStyledSelect
                  id='petGender'
                  name='petGender'
                  value={form.petGender}
                  onValueChange={(v) =>
                    setField('petGender', v as PetGenderOption)
                  }
                  options={PET_GENDER_OPTIONS}
                  placeholder='Pilih gender'
                />
              </div>

              <div>
                <FieldLabel htmlFor='petName' required>
                  Nama hewan peliharaan
                </FieldLabel>
                <input
                  id='petName'
                  name='petName'
                  type='text'
                  required
                  value={form.petName}
                  onChange={(e) => setField('petName', e.target.value)}
                  placeholder='Nama panggilan hewan'
                  className={fieldInputClass}
                />
              </div>

              <div>
                <FieldLabel htmlFor='petAge' required>
                  Usia hewan peliharaan (tahun)
                </FieldLabel>
                <input
                  id='petAge'
                  name='petAge'
                  type='number'
                  inputMode='numeric'
                  min={1}
                  step={1}
                  required
                  value={form.petAge > 0 ? form.petAge : ''}
                  onChange={(e) => {
                    const raw = e.target.value;
                    if (raw === '') {
                      setField('petAge', 0);
                      return;
                    }
                    const n = parseInt(raw, 10);
                    setField(
                      'petAge',
                      Number.isFinite(n) && n > 0 ? n : 0
                    );
                  }}
                  placeholder='Contoh: 2'
                  className={fieldInputClass}
                />
              </div>
            </div>
          </div>

          <PrivacySection />

          {submitError ? (
            <p
              className='rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-700'
              role='alert'>
              {submitError}
            </p>
          ) : null}

          <div className='flex flex-col items-center gap-3 pt-4'>
            <button
              type='submit'
              disabled={submitting}
              className='flex w-full cursor-pointer max-w-xs items-center justify-center gap-2 rounded-full bg-rc-red px-8 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-[#c40016] disabled:opacity-60'>
              {submitting ? (
                <>
                  <Icon icon='svg-spinners:ring-resize' className='h-5 w-5' />
                  Mengirim…
                </>
              ) : (
                'Kirim'
              )}
            </button>
            <button
              type='button'
              onClick={() => router.push('/')}
              className='w-full max-w-xs cursor-pointer rounded-full border-2 border-rc-red bg-white px-8 py-3.5 text-base font-semibold text-rc-red transition hover:bg-red-50'>
              Kembali
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
