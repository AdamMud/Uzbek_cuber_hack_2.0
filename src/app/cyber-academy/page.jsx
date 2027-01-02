
'use client';

import { useMemo, useState } from 'react';
import PlatformShell from '@/components/layout/PlatformShell';
import {
  GraduationCap,
  BookOpen,
  Clock3,
  Award,
  Search,
  Shield,
  Lock,
  Bug,
  Network,
  ChevronRight,
  PlayCircle,
  CheckCircle2,
  Bookmark,
} from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'Cybersecurity Fundamentals',
    description: 'Learn core cybersecurity concepts, digital threats and essential protection principles.',
    category: 'FUNDAMENTALS',
    level: 'BEGINNER',
    duration: '4 hours',
    lessons: 12,
    icon: Shield,
    progress: 75,
    color: 'text-teal-400',
    background: 'bg-teal-400/10',
  },
  {
    id: 2,
    title: 'Network Security',
    description: 'Understand network architecture, traffic monitoring and network protection.',
    category: 'NETWORK',
    level: 'INTERMEDIATE',
    duration: '6 hours',
    lessons: 18,
    icon: Network,
    progress: 35,
    color: 'text-blue-400',
    background: 'bg-blue-400/10',
  },
  {
    id: 3,
    title: 'Threat Intelligence',
    description: 'Explore IOC analysis, threat classification and intelligence workflows.',
    category: 'INTELLIGENCE',
    level: 'INTERMEDIATE',
    duration: '5 hours',
    lessons: 15,
    icon: Bug,
    progress: 0,
    color: 'text-orange-400',
    background: 'bg-orange-400/10',
  },
  {
    id: 4,
    title: 'Cryptography & Data Protection',
    description: 'Study encryption, hashing, authentication and secure data handling.',
    category: 'SECURITY',
    level: 'ADVANCED',
    duration: '7 hours',
    lessons: 20,
    icon: Lock,
    progress: 0,
    color: 'text-purple-400',
    background: 'bg-purple-400/10',
  },
  {
    id: 5,
    title: 'Incident Response',
    description: 'Learn how security teams identify, investigate and respond to incidents.',
    category: 'OPERATIONS',
    level: 'ADVANCED',
    duration: '5 hours',
    lessons: 14,
    icon: Shield,
    progress: 0,
    color: 'text-red-400',
    background: 'bg-red-400/10',
  },
  {
    id: 6,
    title: 'Digital Forensics',
    description: 'Introduction to digital evidence, investigation methodology and reporting.',
    category: 'INVESTIGATION',
    level: 'INTERMEDIATE',
    duration: '8 hours',
    lessons: 22,
    icon: Search,
    progress: 0,
    color: 'text-yellow-400',
    background: 'bg-yellow-400/10',
  },
];

const categories = [
  'ALL',
  'FUNDAMENTALS',
  'NETWORK',
  'INTELLIGENCE',
  'SECURITY',
  'OPERATIONS',
  'INVESTIGATION',
];

const levelStyles = {
  BEGINNER: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  INTERMEDIATE: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  ADVANCED: 'text-red-400 bg-red-400/10 border-red-400/20',
};

export default function CyberAcademyPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');
  const [level, setLevel] = useState('ALL');
  const [saved, setSaved] = useState([]);
  const [enrolled, setEnrolled] = useState([1, 2]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        `${course.title} ${course.description}`.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'ALL' || course.category === category;
      const matchesLevel = level === 'ALL' || course.level === level;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [search, category, level]);

  const activeCourses = courses.filter((course) => enrolled.includes(course.id));
  const completedCourses = activeCourses.filter((course) => course.progress === 100).length;

  const toggleSaved = (id) => {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const toggleEnrollment = (id) => {
    setEnrolled((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <PlatformShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
              <GraduationCap size={14} />
              EDUCATION / CYBERSECURITY TRAINING
            </div>
            <h1 className="text-2xl font-semibold text-white md:text-3xl">
              Cyber Academy
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Develop cybersecurity knowledge through structured learning programs.
            </p>
          </div>

          <span className="w-fit rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-300">
            DEMO LEARNING ENVIRONMENT
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Available Courses', value: String(courses.length).padStart(2, '0'), icon: BookOpen },
            { label: 'Enrolled Courses', value: String(enrolled.length).padStart(2, '0'), icon: GraduationCap },
            { label: 'Saved Courses', value: String(saved.length).padStart(2, '0'), icon: Bookmark },
            { label: 'Completed Courses', value: String(completedCourses).padStart(2, '0'), icon: Award },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-xl border border-white/10 bg-[#101b29] p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <Icon size={18} className="text-teal-400" />
                </div>
                <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
              </div>
            );
          })}
        </div>

        <section className="rounded-xl border border-teal-400/15 bg-gradient-to-r from-teal-400/10 via-[#101b29] to-[#101b29] p-5 sm:p-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <span className="text-[10px] font-semibold tracking-widest text-teal-400">
                LEARNING & DEVELOPMENT
              </span>
              <h2 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                Build your cybersecurity expertise
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Explore structured learning paths covering cybersecurity fundamentals,
                network defense, threat intelligence and incident response.
              </p>
            </div>
            <div className="flex h-24 w-24 shrink-0 items-center justify-center self-start rounded-2xl border border-teal-400/20 bg-teal-400/10 md:self-center">
              <GraduationCap size={48} className="text-teal-400" strokeWidth={1.2} />
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-white/10 bg-[#101b29] p-5">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">My Learning Progress</h2>
              <p className="mt-1 text-xs text-slate-500">
                Your currently enrolled learning programs
              </p>
            </div>
            <Award size={20} className="text-teal-400" />
          </div>

          {activeCourses.length === 0 ? (
            <p className="rounded-lg bg-[#0b1420] p-5 text-center text-sm text-slate-500">
              You have not enrolled in any courses yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {activeCourses.map((course) => (
                <div key={course.id} className="rounded-lg border border-white/5 bg-[#0b1420] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-medium text-white">{course.title}</h3>
                      <p className="mt-1 text-xs text-slate-500">{course.lessons} lessons · {course.duration}</p>
                    </div>
                    <span className="text-sm font-semibold text-teal-400">{course.progress}%</span>
                  </div>
                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-teal-400" style={{ width: `${course.progress}%` }} />
                  </div>
                  <button
                    onClick={() => alert('Course lessons will be connected in the learning backend.')}
                    className="mt-4 flex items-center gap-2 text-xs text-teal-400 hover:text-teal-300"
                  >
                    Continue learning <ChevronRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-semibold text-white">Explore Courses</h2>
              <p className="mt-1 text-xs text-slate-500">
                Choose a program to develop your skills
              </p>
            </div>
            <span className="text-xs text-slate-500">
              {filteredCourses.length} courses available
            </span>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101b29] p-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search courses..."
                  className="w-full rounded-lg border border-white/10 bg-[#0b1420] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-teal-400/40"
                />
              </div>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="rounded-lg border border-white/10 bg-[#0b1420] px-4 py-3 text-sm text-slate-300 outline-none"
              >
                <option value="ALL">All difficulty levels</option>
                <option value="BEGINNER">Beginner</option>
                <option value="INTERMEDIATE">Intermediate</option>
                <option value="ADVANCED">Advanced</option>
              </select>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`shrink-0 rounded-lg border px-3 py-2 text-[10px] ${
                    category === item
                      ? 'border-teal-400/30 bg-teal-400/10 text-teal-300'
                      : 'border-white/10 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => {
              const Icon = course.icon;
              const isEnrolled = enrolled.includes(course.id);
              const isSaved = saved.includes(course.id);

              return (
                <article key={course.id} className="flex flex-col rounded-xl border border-white/10 bg-[#101b29] p-5 transition hover:border-teal-400/20">
                  <div className="flex items-start justify-between">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${course.background}`}>
                      <Icon size={22} className={course.color} />
                    </div>
                    <button
                      onClick={() => toggleSaved(course.id)}
                      aria-label={isSaved ? 'Remove saved course' : 'Save course'}
                      className={`rounded-lg border p-2 ${isSaved ? 'border-teal-400/30 text-teal-300' : 'border-white/10 text-slate-500 hover:text-white'}`}
                    >
                      <Bookmark size={15} />
                    </button>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-medium tracking-wider text-teal-400">{course.category}</span>
                    <span className={`rounded border px-2 py-1 text-[9px] ${levelStyles[course.level]}`}>
                      {course.level}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-white">{course.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-400">{course.description}</p>

                  <div className="mt-5 flex items-center gap-4 border-t border-white/5 pt-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <BookOpen size={13} /> {course.lessons} lessons
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock3 size={13} /> {course.duration}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleEnrollment(course.id)}
                    className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-medium transition ${
                      isEnrolled
                        ? 'border border-teal-400/20 bg-teal-400/10 text-teal-300'
                        : 'bg-teal-400 text-[#07121b] hover:bg-teal-300'
                    }`}
                  >
                    {isEnrolled ? (
                      <>
                        <CheckCircle2 size={15} />
                        Enrolled
                      </>
                    ) : (
                      <>
                        <PlayCircle size={15} />
                        Enroll in course
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>

          {filteredCourses.length === 0 && (
            <div className="rounded-xl border border-white/10 bg-[#101b29] p-10 text-center text-sm text-slate-500">
              No courses found. Try changing the filters.
            </div>
          )}
        </section>

        <p className="text-center text-[11px] text-slate-600">
          CYBER SHIELD CA · Education and training module · Demonstration environment
        </p>
      </div>
    </PlatformShell>
  );
}
