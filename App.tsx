
import React, { useState, useEffect, useCallback } from 'react';
import { Course } from './types';
import { GRADE_POINTS } from './constants';
import CourseRow from './components/CourseRow';
import { PlusIcon, CalculatorIcon } from './components/Icons';

const App: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([
    { id: `course-${Date.now()}`, name: '', grade: 'A', credits: '' },
  ]);
  const [gpa, setGpa] = useState<number | null>(null);

  const handleCourseChange = useCallback((id: string, field: keyof Omit<Course, 'id'>, value: string) => {
    setCourses(prevCourses =>
      prevCourses.map(course =>
        course.id === id ? { ...course, [field]: value } : course
      )
    );
  }, []);

  const addCourse = useCallback(() => {
    setCourses(prevCourses => [
      ...prevCourses,
      { id: `course-${Date.now()}`, name: '', grade: 'A', credits: '' },
    ]);
  }, []);

  const removeCourse = useCallback((id: string) => {
    setCourses(prevCourses => prevCourses.filter(course => course.id !== id));
  }, []);
  
  useEffect(() => {
    const calculateGpa = () => {
      let totalPoints = 0;
      let totalCredits = 0;

      courses.forEach(course => {
        const credits = parseFloat(course.credits);
        if (!isNaN(credits) && credits > 0 && GRADE_POINTS[course.grade] !== undefined) {
          totalPoints += GRADE_POINTS[course.grade] * credits;
          totalCredits += credits;
        }
      });

      if (totalCredits === 0) {
        setGpa(null);
      } else {
        const calculatedGpa = totalPoints / totalCredits;
        setGpa(Number(calculatedGpa.toFixed(2)));
      }
    };
    calculateGpa();
  }, [courses]);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-8 font-sans flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-500">
                    GPA Calculator
                </span>
            </h1>
            <p className="mt-2 text-lg text-slate-400">A sleek and modern way to calculate your GPA.</p>
        </header>

        <main className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-cyan-500/10 p-6 sm:p-8">
            <div className="bg-slate-900 p-6 rounded-xl text-center mb-8 ring-1 ring-slate-700">
                <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Your Calculated GPA</h2>
                <div className="text-6xl sm:text-7xl font-extrabold text-cyan-400 tracking-tight mt-2">
                    {gpa !== null ? gpa.toFixed(2) : '0.00'}
                </div>
            </div>

            <div className="space-y-4">
              <div className="hidden sm:grid grid-cols-12 gap-4 px-4 py-2 text-sm font-semibold text-slate-400">
                <div className="col-span-6">Course Name</div>
                <div className="col-span-2">Grade</div>
                <div className="col-span-2">Credits</div>
                <div className="col-span-2 text-right">Action</div>
              </div>
              {courses.map(course => (
                  <CourseRow
                      key={course.id}
                      course={course}
                      onChange={handleCourseChange}
                      onRemove={removeCourse}
                  />
              ))}
            </div>

            <div className="mt-6 border-t border-slate-700 pt-6">
                <button
                    onClick={addCourse}
                    className="w-full flex items-center justify-center gap-2 bg-cyan-500 text-slate-900 font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out hover:bg-cyan-400 focus:outline-none focus:ring-4 focus:ring-cyan-500/50 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/20"
                >
                    <PlusIcon />
                    Add Another Course
                </button>
            </div>
        </main>
        <footer className="text-center mt-8 text-slate-500 text-sm">
            <p>Designed for a modern workflow.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
