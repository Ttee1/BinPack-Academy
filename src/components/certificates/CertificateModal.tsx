import React from 'react';
import { Certificate } from '../../types';
import { X, Download, Share2, Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { downloadCertificatePdf } from '../../lib/downloadHelpers';

interface CertificateModalProps {
  certificate: any;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const { showToast } = useApp();

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`https://binpack.co.za/verify/${certificate.certificateNumber || certificate.certificateId || certificate.id}`);
      showToast('Copied to Clipboard', 'Public circular credential link copied!', 'success');
    }
  };

  const handleDownloadPdf = () => {
    const studentName = certificate.recipientName || certificate.learnerName || 'Valued Practitioner';
    const courseTitle = certificate.courseTitle || 'Zero Waste Living: Complete Professional Accreditation';
    const issueDate = certificate.issueDate || certificate.completionDate || new Date().toLocaleDateString('en-ZA');
    const credentialId = certificate.certificateNumber || certificate.certificateId || certificate.id || 'BNP-CERT-9402';
    const score = Number(certificate.finalGrade || certificate.finalScore || 94);

    downloadCertificatePdf({
      id: certificate.id || credentialId,
      studentName,
      courseTitle,
      issueDate,
      credentialId,
      score,
      instructor: certificate.instructorName || 'Dr. Phumzile Sithole'
    });

    showToast('Certificate Downloaded', 'Official accredited Certificate PDF downloaded successfully.', 'success');
  };

  return (
    <div
      id="certificate-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl animate-in zoom-in-95 duration-150">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-white">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-emerald-700" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Verified Digital Credential
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Certificate Visual Canvas Frame */}
        <div className="p-6 sm:p-10 bg-slate-50">
          <div className="relative overflow-hidden rounded-2xl border-4 border-double border-emerald-700/30 bg-white p-8 sm:p-12 text-center shadow-md">
            
            {/* Watermark & Badges */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-5">
              <span className="text-9xl font-black text-slate-900">BINPACK</span>
            </div>

            {/* Header */}
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 text-emerald-800">
                <ShieldCheck className="h-6 w-6 text-emerald-700" />
                <span className="font-extrabold tracking-widest text-xs uppercase">
                  Binpack Academy Verified Circular Accreditation
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-wider text-slate-900 uppercase mt-2">
                CERTIFICATE OF COMPLETION
              </h2>
              <p className="text-xs text-slate-500 italic">This certifies that</p>
            </div>

            {/* Recipient Name */}
            <div className="my-6 border-b border-emerald-700/20 pb-4 inline-block px-8">
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-wide font-serif">
                {certificate.recipientName}
              </h3>
            </div>

            {/* Course & Completion Statement */}
            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              has successfully fulfilled all requirements, active scenario checkpoints, and practical examinations for the practitioner curriculum:
            </p>

            <h4 className="mt-3 text-base sm:text-lg font-extrabold text-emerald-800">
              {certificate.courseTitle}
            </h4>

            {/* Signature & Seal Row */}
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-slate-200 pt-6 text-xs text-slate-500">
              <div>
                <span className="font-serif italic text-sm text-slate-900 block font-semibold">
                  {certificate.instructorName}
                </span>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  Lead Course Instructor
                </span>
              </div>

              <div>
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 mb-1 font-bold">
                  ★
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  Accreditation Seal
                </span>
              </div>
            </div>

            {/* Verification Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-[10px] font-mono text-slate-500">
              <span>Serial: {certificate.certificateNumber}</span>
              <span>Issued: {certificate.issueDate}</span>
              <span>Final Grade: {certificate.finalGrade}%</span>
            </div>

          </div>
        </div>

        {/* Modal Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200 bg-white px-6 py-4">
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Copy Public Verification URL</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleDownloadPdf}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition shadow-sm"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
