import React, { useState } from 'react';
import { BookOpen, UserCheck, Shield, PlusCircle, CheckCircle, Lock } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  instructor: string;
  enrolled: number;
  isEnrolled: boolean;
  category: string;
  jwtTokenRequired: boolean;
}

export const LmsDemo: React.FC = () => {
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [courses, setCourses] = useState<Course[]>([
    { id: 'c1', title: 'Next.js 15 Deep Dive & Server Actions', instructor: 'Arjun P. Chaudhary', enrolled: 142, isEnrolled: true, category: 'Web Dev', jwtTokenRequired: true },
    { id: 'c2', title: 'Graph Database Modeling with Neo4j', instructor: 'Dr. Siddharth', enrolled: 89, isEnrolled: false, category: 'Database', jwtTokenRequired: true },
    { id: 'c3', title: 'Secure APIs with PASETO & JWT Tokens', instructor: 'Arjun P. Chaudhary', enrolled: 210, isEnrolled: false, category: 'Security', jwtTokenRequired: true },
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState('Full Stack');
  const [tokenStatus, setTokenStatus] = useState<string | null>('Valid JWT Token (Bearer eyJhbGciOi...)');

  const handleEnroll = (id: string) => {
    setCourses(courses.map(c => c.id === id ? { ...c, isEnrolled: true, enrolled: c.enrolled + 1 } : c));
    setTokenStatus(`Enrolled successfully! Secured via JWT Bearer token [expires: 24h]`);
    setTimeout(() => setTokenStatus('Valid JWT Token (Bearer eyJhbGciOi...)'), 3500);
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    const newCourse: Course = {
      id: `c-${Date.now()}`,
      title: newTitle,
      instructor: 'Arjun P. Chaudhary',
      enrolled: 0,
      isEnrolled: false,
      category: newCat,
      jwtTokenRequired: true
    };
    setCourses([newCourse, ...courses]);
    setNewTitle('');
    setTokenStatus('Course published to MongoDB successfully with RBAC verification.');
    setTimeout(() => setTokenStatus('Valid JWT Token (Bearer eyJhbGciOi...)'), 3500);
  };

  return (
    <div className="bg-[#f7f6f2] rounded-xl border border-[#d9dee5] p-4 text-[#4d5968]">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-[#d9dee5]">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-[#52765d]/10 border border-[#52765d]/25 rounded-lg text-[#52765d]">
            <BookOpen size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-[#202a38] flex items-center gap-2">
              EduSphere RBAC Simulator
              <span className="text-[10px] uppercase px-2 py-0.5 bg-[#52765d]/10 text-[#52765d] font-mono rounded">JWT Secure Auth</span>
            </h4>
            <p className="text-xs text-[#657184]">Role-based portal with Next.js & MongoDB simulation</p>
          </div>
        </div>

        {/* Role Switcher */}
        <div className="flex items-center gap-1 bg-[#eeedf0] p-1 rounded-xl border border-[#d9dee5]">
          <button
            onClick={() => setRole('student')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              role === 'student' ? 'bg-[#294d73] text-white shadow' : 'text-[#657184] hover:text-[#202a38]'
            }`}
          >
            <UserCheck size={14} /> Student View
          </button>
          <button
            onClick={() => setRole('teacher')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              role === 'teacher' ? 'bg-[#294d73] text-white shadow' : 'text-[#657184] hover:text-[#202a38]'
            }`}
          >
            <Shield size={14} /> Teacher View
          </button>
        </div>
      </div>

      {/* Simulated Auth Banner */}
      {tokenStatus && (
        <div className="mb-4 bg-[#eeedf0] border border-[#52765d]/25 rounded-lg p-2.5 px-4 flex items-center justify-between text-xs text-[#52765d] font-mono">
          <span className="flex items-center gap-2">
            <Lock size={14} className="text-[#52765d]" />
            {tokenStatus}
          </span>
          <span className="bg-[#edf1eb] px-2 py-0.5 rounded text-[10px] border border-[#d0dbcc] text-[#52765d]">RBAC Active: {role.toUpperCase()}</span>
        </div>
      )}

      {/* Teacher View: Create Course Form */}
      {role === 'teacher' ? (
        <div className="mb-6 bg-[#e8edf3] border border-[#315d86]/25 rounded-xl p-4">
          <h5 className="text-sm font-semibold text-[#315d86] mb-3 flex items-center gap-2">
            <PlusCircle size={16} /> Teacher Control Panel: Publish New Course
          </h5>
          <form onSubmit={handleCreateCourse} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="e.g. Master Microservices with Java & Spring Boot"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="flex-1 bg-[#eeedf0] border border-[#cbd3dd] rounded-lg px-3 py-2 text-sm text-[#202a38] focus:outline-none focus:border-[#315d86]"
              required
            />
            <select
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
              className="bg-[#eeedf0] border border-[#cbd3dd] rounded-lg px-3 py-2 text-sm text-[#202a38] focus:outline-none focus:border-[#315d86]"
            >
              <option value="Web Dev">Web Dev</option>
              <option value="Database">Database</option>
              <option value="Security">Security</option>
              <option value="Full Stack">Full Stack</option>
            </select>
            <button
              type="submit"
              className="bg-[#294d73] hover:bg-[#42698f] text-white font-medium text-sm px-5 py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow"
            >
              Publish to DB
            </button>
          </form>
        </div>
      ) : null}

      {/* Course List */}
      <div className="space-y-3">
        <h5 className="text-xs uppercase font-mono text-[#657184] font-semibold tracking-wider px-1">
          {role === 'teacher' ? 'Your Managed Courses' : 'Available Course Catalog'}
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {courses.map(course => (
            <div key={course.id} className="bg-[#eeedf0] rounded-xl border border-[#d9dee5] p-4 flex flex-col justify-between hover:border-[#cbd3dd] transition-all">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#e7e9ed] text-[#4d5968] border border-[#d9dee5]">
                    {course.category}
                  </span>
                  <span className="text-xs text-[#657184] font-mono">{course.enrolled} Enrolled</span>
                </div>
                <h6 className="font-semibold text-[#202a38] text-sm line-clamp-2 mb-1">{course.title}</h6>
                <p className="text-[11px] text-[#657184]">Instructor: <span className="text-[#4d5968]">{course.instructor}</span></p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#d9dee5] flex items-center justify-between">
                {role === 'student' ? (
                  course.isEnrolled ? (
                    <span className="flex items-center gap-1.5 text-xs text-[#52765d] font-medium py-1">
                      <CheckCircle size={14} /> Enrolled
                    </span>
                  ) : (
                    <button
                      onClick={() => handleEnroll(course.id)}
                      className="w-full text-center bg-[#294d73] hover:bg-[#42698f] text-white text-xs font-semibold py-1.5 px-3 rounded-lg transition-colors shadow"
                    >
                      Enroll with JWT Token
                    </button>
                  )
                ) : (
                  <span className="text-[11px] text-[#315d86] font-mono bg-[#e8edf3] px-2 py-1 rounded border border-[#315d86]/25 w-full text-center">
                    Manage Curriculum
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
