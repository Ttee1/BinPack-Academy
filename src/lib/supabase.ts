import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Safe URL validation
function isValidHttpUrl(candidate: string): boolean {
  if (!candidate || typeof candidate !== 'string') return false;
  const trimmed = candidate.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

// Normalize Supabase URL if user supplied domain without scheme
function normalizeSupabaseUrl(rawUrl: string): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed.replace(/\/+$/, '');
  }
  // If user passed a domain ending in .supabase.co or containing a dot
  if (trimmed.includes('.') && !trimmed.includes(' ') && !trimmed.startsWith('sb_')) {
    return `https://${trimmed}`.replace(/\/+$/, '');
  }
  return trimmed;
}

export interface SupabaseConfigStatus {
  isConfigured: boolean;
  hasValidUrl: boolean;
  hasKey: boolean;
  normalizedUrl: string;
  errorMessage?: string;
}

export function getSupabaseConfigStatus(): SupabaseConfigStatus {
  const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
  const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

  if (!rawUrl && !rawKey) {
    return {
      isConfigured: false,
      hasValidUrl: false,
      hasKey: false,
      normalizedUrl: '',
      errorMessage: 'Supabase credentials not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.'
    };
  }

  // Detect if user inadvertently pasted an API key into VITE_SUPABASE_URL
  if (rawUrl.startsWith('sb_publishable_') || rawUrl.startsWith('sb_secret_') || rawUrl.startsWith('eyJ')) {
    return {
      isConfigured: false,
      hasValidUrl: false,
      hasKey: Boolean(rawKey),
      normalizedUrl: '',
      errorMessage: 'VITE_SUPABASE_URL is currently set to an API key or token instead of your Project URL (e.g., https://[project-ref].supabase.co). Please update VITE_SUPABASE_URL with the Project URL from Supabase Project Settings -> API.'
    };
  }

  const normalized = normalizeSupabaseUrl(rawUrl);
  const validUrl = isValidHttpUrl(normalized) &&
    !normalized.includes('placeholder') &&
    !normalized.includes('your-project');

  const validKey = Boolean(
    rawKey &&
    rawKey !== 'your-anon-key' &&
    rawKey !== 'placeholder-key' &&
    !rawKey.includes('your-anon')
  );

  if (!validUrl) {
    return {
      isConfigured: false,
      hasValidUrl: false,
      hasKey: validKey,
      normalizedUrl: '',
      errorMessage: 'VITE_SUPABASE_URL must be a valid HTTP or HTTPS URL (e.g., https://[project-ref].supabase.co).'
    };
  }

  if (!validKey) {
    return {
      isConfigured: false,
      hasValidUrl: true,
      hasKey: false,
      normalizedUrl: normalized,
      errorMessage: 'VITE_SUPABASE_ANON_KEY is missing or invalid.'
    };
  }

  return {
    isConfigured: true,
    hasValidUrl: true,
    hasKey: true,
    normalizedUrl: normalized
  };
}

export const isSupabaseConfigured = (): boolean => {
  return getSupabaseConfigStatus().isConfigured;
};

// Safe fallback client that never throws on module evaluation
const SAFE_PLACEHOLDER_URL = 'https://placeholder-project.supabase.co';
const SAFE_PLACEHOLDER_KEY = 'placeholder-anon-key';

function initSupabaseClient(): SupabaseClient {
  const status = getSupabaseConfigStatus();
  if (status.isConfigured && status.normalizedUrl) {
    const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
    try {
      return createClient(status.normalizedUrl, rawKey);
    } catch (err) {
      console.warn('Failed to initialize live Supabase client, falling back to safe placeholder:', err);
    }
  }

  // Always initialize with a valid URL so createClient does not throw synchronously
  return createClient(SAFE_PLACEHOLDER_URL, SAFE_PLACEHOLDER_KEY);
}

export const supabase = initSupabaseClient();

export interface UploadImageResult {
  publicUrl: string | null;
  path: string | null;
  error: Error | null;
}

/**
 * Upload an image file to a Supabase Storage bucket.
 * @param bucket - Name of the Supabase storage bucket (e.g., 'images', 'driver-documents', 'waste-proofs')
 * @param file - Browser File object
 * @param folder - Optional subfolder prefix (e.g., 'avatars', 'drivers', 'receipts')
 */
export async function uploadImage(
  bucket: string,
  file: File,
  folder: string = 'uploads'
): Promise<UploadImageResult> {
  const status = getSupabaseConfigStatus();
  if (!status.isConfigured || !supabase) {
    return {
      publicUrl: null,
      path: null,
      error: new Error(status.errorMessage || 'Supabase is not configured. Please verify your Supabase settings.')
    };
  }

  try {
    const fileExt = file.name.split('.').pop() || 'jpg';
    const cleanFileName = `${Date.now()}_${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
    const filePath = folder ? `${folder}/${cleanFileName}` : cleanFileName;

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      return { publicUrl: null, path: null, error: uploadError };
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

    return {
      publicUrl: data.publicUrl,
      path: filePath,
      error: null,
    };
  } catch (err: any) {
    return {
      publicUrl: null,
      path: null,
      error: err instanceof Error ? err : new Error(err.message || 'Unknown upload error'),
    };
  }
}

/**
 * Get public URL for a stored file
 */
export function getPublicImageUrl(bucket: string, filePath: string): string | null {
  if (!isSupabaseConfigured() || !filePath || !supabase) return null;
  try {
    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return data?.publicUrl || null;
  } catch {
    return null;
  }
}

/**
 * Delete an image file from a Supabase Storage bucket
 */
export async function deleteImage(
  bucket: string,
  filePath: string
): Promise<{ success: boolean; error: Error | null }> {
  const status = getSupabaseConfigStatus();
  if (!status.isConfigured || !supabase) {
    return {
      success: false,
      error: new Error(status.errorMessage || 'Supabase is not configured.'),
    };
  }

  try {
    const { error } = await supabase.storage.from(bucket).remove([filePath]);
    if (error) {
      return { success: false, error };
    }
    return { success: true, error: null };
  } catch (err: any) {
    return {
      success: false,
      error: err instanceof Error ? err : new Error(err.message || 'Unknown deletion error'),
    };
  }
}

/**
 * List files inside a bucket folder
 */
export async function listBucketImages(
  bucket: string,
  folder: string = ''
): Promise<{ files: any[] | null; error: Error | null }> {
  const status = getSupabaseConfigStatus();
  if (!status.isConfigured || !supabase) {
    return { files: null, error: new Error(status.errorMessage || 'Supabase is not configured.') };
  }

  try {
    const { data, error } = await supabase.storage.from(bucket).list(folder, {
      limit: 100,
      offset: 0,
      sortBy: { column: 'created_at', order: 'desc' },
    });

    if (error) {
      return { files: null, error };
    }

    return { files: data, error: null };
  } catch (err: any) {
    return {
      files: null,
      error: err instanceof Error ? err : new Error(err.message || 'Unknown listing error'),
    };
  }
}
