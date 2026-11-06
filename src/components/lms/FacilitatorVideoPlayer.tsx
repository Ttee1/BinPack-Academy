import React, { useState, useRef } from 'react';
import { Lesson, Course } from '../../types';
import { downloadLessonSlidesPdf } from '../../lib/downloadHelpers';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  CheckCircle2,
  BookOpen,
  Download,
  Video,
  FileText,
  HelpCircle,
  Clock,
  Sparkles,
  ArrowRight,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface FacilitatorVideoPlayerProps {
  lesson: Lesson;
  course: Course;
  onCompleteAndNext?: () => void;
  isCompleted?: boolean;
}

export const FacilitatorVideoPlayer: React.FC<FacilitatorVideoPlayerProps> = ({
  lesson,
  course,
  onCompleteAndNext,
  isCompleted = false
}) => {
  const { showToast } = useApp();
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'transcript' | 'takeaways' | 'evidence' | 'discussion'>('transcript');
  const [videoError, setVideoError] = useState<boolean>(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {
          // Playback error catch
        });
      }
      setIsPlaying(!isPlaying);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleSpeedChange = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const handleDownloadSlides = () => {
    downloadLessonSlidesPdf(lesson.title, course.title);
    showToast('Lesson Deck Downloaded', `Facilitator slides for "${lesson.title}" saved to downloads as PDF.`, 'success');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Facilitator Video Stage */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-md">
        
        {/* Top Video Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 px-4 sm:px-6 py-3 border-b border-slate-800 text-xs">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold">
              <Video className="h-3.5 w-3.5" />
            </div>
            <div>
              <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
                FACILITATOR TALK-THROUGH MASTERCLASS
              </span>
              <span className="font-bold text-white text-xs sm:text-sm truncate max-w-[280px] sm:max-w-md block">
                {lesson.title}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded bg-emerald-950 border border-emerald-700/50 text-emerald-300 font-mono text-[10px] font-bold px-2 py-0.5">
              Duduzile Ntuli (Lead Facilitator)
            </span>
            <span className="text-slate-400 font-mono text-[11px]">
              {lesson.durationMinutes} mins
            </span>
          </div>
        </div>

        {/* Video Canvas Container */}
        <div className="relative aspect-video w-full bg-slate-900 flex items-center justify-center group">
          {!videoError && lesson.videoUrl ? (
            <video
              ref={videoRef}
              src={lesson.videoUrl}
              poster={course.coverImage}
              playsInline
              className="h-full w-full object-contain"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoError(true)}
            />
          ) : (
            <div className="relative h-full w-full">
              <img
                src={course.coverImage}
                alt="Lesson Thumbnail"
                className="h-full w-full object-cover opacity-40"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center space-y-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700/90 shadow-lg border border-emerald-400/40 cursor-pointer hover:scale-105 transition" onClick={togglePlay}>
                  <Play className="h-8 w-8 ml-1 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{lesson.title}</h3>
                  <p className="text-xs text-slate-300 max-w-md mt-1">
                    Facilitator talk-through audio & slide synchronisation active.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Floating Facilitator Watermark / Live Badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2 rounded-xl bg-slate-900/80 px-3 py-1.5 backdrop-blur-md border border-slate-700/50 text-white text-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-[11px]">Facilitator Audio/Video Stream</span>
          </div>

          {/* Center Play Button Overlay on Hover/Paused */}
          {!isPlaying && (
            <div
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-slate-950/30 cursor-pointer transition"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600/90 text-white shadow-xl hover:scale-110 hover:bg-emerald-600 transition border border-emerald-400/40">
                <Play className="h-8 w-8 ml-1" />
              </div>
            </div>
          )}

          {/* Video Control Bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent p-3 sm:p-4 flex items-center justify-between text-white text-xs opacity-90 group-hover:opacity-100 transition">
            
            {/* Play/Pause and Mute */}
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 hover:bg-white/30 text-white transition"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
              </button>

              <button
                onClick={toggleMute}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
              >
                {isMuted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4" />}
              </button>

              <span className="font-mono text-[11px] text-slate-300 hidden sm:inline">
                00:00 / {lesson.durationMinutes}:00
              </span>
            </div>

            {/* Playback Rate & Fullscreen */}
            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-lg bg-slate-800/80 p-0.5 border border-slate-700">
                {[0.75, 1, 1.25, 1.5].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => handleSpeedChange(rate)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition ${
                      playbackRate === rate
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>

              <button
                onClick={handleFullscreen}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
                title="Fullscreen"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Facilitator Attribution Bar */}
        <div className="bg-slate-900 px-4 sm:px-6 py-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <img
              src={course.instructor.avatar}
              alt={course.instructor.name}
              className="h-8 w-8 rounded-full object-cover border border-emerald-500"
            />
            <div>
              <span className="font-bold text-white block">{course.instructor.name}</span>
              <span className="text-[10px] text-emerald-400">
                Lead Facilitator, ZWL Practitioner Pathway • Binpack
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadSlides}
              className="flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 font-semibold text-xs border border-slate-700 transition"
            >
              <Download className="h-3.5 w-3.5 text-emerald-400" />
              <span>Download Lesson Slides</span>
            </button>

            {onCompleteAndNext && (
              <button
                onClick={onCompleteAndNext}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-1.5 font-bold text-xs shadow-xs transition"
              >
                <span>{isCompleted ? 'Next Lesson' : 'Mark Complete & Next'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabs Below Video: Spoken Walkthrough, Takeaways, Evidence Base, Discussion */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
        
        {/* Tab Headers */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-4">
          <button
            onClick={() => setActiveTab('transcript')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'transcript'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Facilitator Talk-Through & Spoken Walkthrough</span>
          </button>

          <button
            onClick={() => setActiveTab('takeaways')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'takeaways'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Core Takeaways ({lesson.keyTakeaways?.length || 4})</span>
          </button>

          <button
            onClick={() => setActiveTab('evidence')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'evidence'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>South Africa's Evidence Base</span>
          </button>

          <button
            onClick={() => setActiveTab('discussion')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'discussion'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Practitioner Discussion Prompt</span>
          </button>
        </div>

        {/* Tab 1: Facilitator Spoken Walk-Through & Transcript */}
        {activeTab === 'transcript' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
              <span className="font-mono text-[10px] font-bold text-emerald-900 uppercase tracking-wider block">
                FACILITATOR COMMENTARY SUMMARY
              </span>
              <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed font-medium">
                {lesson.summaryText}
              </p>
            </div>

            {/* Editorial Body Content from Facilitator */}
            <div className="space-y-5 text-slate-700 text-xs sm:text-sm leading-relaxed">
              {lesson.readingContent?.coreSections ? (
                lesson.readingContent.coreSections.map((sec, idx) => (
                  <div key={idx} className="space-y-2">
                    <h4 className="text-sm sm:text-base font-bold text-slate-900">
                      {sec.heading}
                    </h4>
                    <p className="whitespace-pre-line text-slate-700 leading-relaxed">
                      {sec.body}
                    </p>
                  </div>
                ))
              ) : (
                <div className="space-y-3">
                  <p>
                    In this session, Duduzile Ntuli emphasizes that the common trap across emerging market waste programs 
                    is deploying technology first. Technology is visible and tangible, so it is easiest to show to sponsors. 
                    However, without explicit accountability protocols and genuine stakeholder empathy, the system rapidly degrades.
                  </p>
                </div>
              )}

              <blockquote className="border-l-4 border-emerald-600 bg-slate-50 rounded-r-2xl p-4 italic text-slate-800 font-medium my-4">
                "Technology is visible, fundable, and easy to point to as progress — a new bin, a new app, a new sorting line. 
                People and process work is slower and less visible, so it gets compressed or skipped under time and budget pressure. 
                When technology lands on unprepared ground, it stalls."
                <span className="block not-italic text-xs font-bold text-emerald-800 mt-2">
                  — Duduzile Ntuli, The Guide: Why Transformation Efforts Fail
                </span>
              </blockquote>
            </div>
          </div>
        )}

        {/* Tab 2: Core Key Takeaways */}
        {activeTab === 'takeaways' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Essential Practitioner Takeaways from this Lesson
            </h4>

            <div className="space-y-3">
              {(lesson.keyTakeaways || [
                'The ZWL Equation: People + Process + Technology = Zero Waste To Landfill.',
                'The Sequencing Rule: Interventions succeed only when people and process are addressed before technology.',
                'Why the equation gets skipped: Technology is visible and fundable; people and process work is slower and less visible.',
                'The Recognisable Failure Pattern: Unclear accountability, missing buy-in, tech-led planning, no monitoring.'
              ]).map((point, pIdx) => (
                <div
                  key={pIdx}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                >
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs mt-0.5">
                    ✓
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: South Africa's Evidence Base */}
        {activeTab === 'evidence' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Official South African National Benchmarks & Evidence Sources
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                <span className="font-mono text-2xl font-black text-rose-700">90%</span>
                <h5 className="text-xs font-bold text-slate-900">Goes to Landfill</h5>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  90% of South Africa's waste still goes directly to landfill, destroying valuable circular resources.
                </p>
                <span className="inline-block text-[10px] font-mono font-semibold text-slate-500">
                  Source: DSI/CSIR Waste RDI Roadmap
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                <span className="font-mono text-2xl font-black text-rose-700">97%</span>
                <h5 className="text-xs font-bold text-slate-900">Non-Compliant Sites</h5>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  97% of inspected municipal landfill sites fail environmental compliance audits.
                </p>
                <span className="inline-block text-[10px] font-mono font-semibold text-slate-500">
                  Source: AGSA 2024-25 MFMA Audit
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                <span className="font-mono text-2xl font-black text-emerald-800">NWMS</span>
                <h5 className="text-xs font-bold text-slate-900">2026 National Strategy</h5>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Statutory deadlines mandating waste diversion and extended producer responsibility targets.
                </p>
                <span className="inline-block text-[10px] font-mono font-semibold text-slate-500">
                  Source: DFFE National Policy Pillar
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950 space-y-1">
              <strong>Principle 2 Application:</strong> Decision-makers approve project budgets when change management is framed 
              as capital risk mitigation anchored in these three verifiable national sources.
            </div>
          </div>
        )}

        {/* Tab 4: Discussion Prompt */}
        {activeTab === 'discussion' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Facilitator Discussion & Cohort Self-Check
            </h4>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
              <p className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed">
                "Look at your current project, client brief, or municipal department. 
                Is your timeline starting with procurement or equipment orders before frontline workers have had their workflow mapped? 
                Who is the person that loses out or is inconvenienced if your project goes ahead?"
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Reflect on this question before proceeding to the Interactive Activity in this module. 
                Write down your initial thoughts in your practitioner notes.
              </p>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
