import React, { useState, useRef } from 'react';
import { Upload, CheckCircle, AlertCircle, X, Loader2, Info } from 'lucide-react';
import { uploadImage, isSupabaseConfigured, getSupabaseConfigStatus } from '../../lib/supabase';

interface SupabaseImageUploaderProps {
  bucket?: string;
  folder?: string;
  label?: string;
  description?: string;
  onImageUploaded?: (url: string, path: string) => void;
  currentImageUrl?: string;
  className?: string;
}

export const SupabaseImageUploader: React.FC<SupabaseImageUploaderProps> = ({
  bucket = 'images',
  folder = 'uploads',
  label = 'Upload Image',
  description = 'PNG, JPG, WEBP up to 5MB',
  onImageUploaded,
  currentImageUrl,
  className = ''
}) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentImageUrl || null);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const configStatus = getSupabaseConfigStatus();
  const configured = configStatus.isConfigured;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('File size exceeds 5MB limit.');
      return;
    }

    // Local preview
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    setErrorMsg(null);

    if (!configured) {
      setErrorMsg(
        configStatus.errorMessage ||
        'Supabase is not configured yet. Add your Project URL (https://[project-ref].supabase.co) and API key.'
      );
      return;
    }

    setUploading(true);
    const result = await uploadImage(bucket, file, folder);
    setUploading(false);

    if (result.error) {
      setErrorMsg(`Upload failed: ${result.error.message}`);
    } else if (result.publicUrl) {
      setUploadedUrl(result.publicUrl);
      if (onImageUploaded) {
        onImageUploaded(result.publicUrl, result.path || '');
      }
    }
  };

  const handleClear = () => {
    setPreviewUrl(null);
    setUploadedUrl(null);
    setErrorMsg(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
          {label}
        </label>
      )}

      {/* Upload Zone */}
      <div className="relative border-2 border-dashed border-slate-300 hover:border-[#006735] transition-colors p-4 bg-slate-50 text-center cursor-pointer rounded-none">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/jpg"
          onChange={handleFileChange}
          disabled={uploading}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          title="Choose image"
        />

        {previewUrl ? (
          <div className="relative flex flex-col items-center">
            <img
              src={previewUrl}
              alt="Preview"
              className="max-h-48 w-auto object-cover border border-slate-200 shadow-xs mb-2 rounded-none"
            />
            <div className="flex items-center gap-2 mt-1">
              {uploading ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Uploading to Supabase...
                </span>
              ) : uploadedUrl ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#006735]">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Uploaded to Supabase
                </span>
              ) : null}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleClear();
                }}
                className="text-xs text-rose-600 hover:underline inline-flex items-center gap-0.5 ml-2 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" /> Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-4 space-y-2">
            <div className="size-10 flex items-center justify-center bg-emerald-50 text-[#006735] border border-emerald-200">
              <Upload className="h-5 w-5" />
            </div>
            <p className="text-xs font-bold text-slate-700">
              Click or drag image here to upload
            </p>
            <p className="text-[11px] text-slate-500">
              {description} &bull; Stored on Supabase
            </p>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="mt-2 flex items-start gap-1.5 text-xs text-rose-600 bg-rose-50 p-2 border border-rose-200">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {!configured && (
        <div className="mt-2 flex items-start gap-1.5 text-[11px] text-amber-800 bg-amber-50 p-2 border border-amber-200">
          <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600" />
          <span>
            {configStatus.errorMessage || (
              <>
                Add <code className="bg-amber-100 px-1 py-0.5 font-mono">VITE_SUPABASE_URL</code> (e.g. <code className="bg-amber-100 px-1 py-0.5 font-mono">https://[project-ref].supabase.co</code>) and <code className="bg-amber-100 px-1 py-0.5 font-mono">VITE_SUPABASE_ANON_KEY</code> to enable live uploads.
              </>
            )}
          </span>
        </div>
      )}
    </div>
  );
};
