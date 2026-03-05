'use client';

import { useState, FormEvent, useRef } from "react";
import Image from "next/image";

// Define Types
interface FormState {
  name: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  last_exam_appeared: string;
  cgpa: string;
  domain: string;
  duration: string;
  duration_unit: string;
  skills: string;
  source: string;
}

export default function RegisterPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Form State
  const [form, setForm] = useState<FormState>({
    name: "", email: "", phone: "", college: "", degree: "",  last_exam_appeared: "",   cgpa: "",    domain: "",    duration: "",    duration_unit: "months",    source: "website",  skills: "",
  });

  const [resume_path, setResume] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  // Form submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setFeedback("");

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      
      if (resume_path) {
        formData.append("resume_path", resume_path);
      }

      const res = await fetch("http://127.0.0.1:8000/api/applicant/submit", { // Backednd api
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!res.ok) {
        throw new Error("Submission failed");
      }

      setFeedback("Application submitted successfully!");

      // Reset Form
      setForm({
        name: "", email: "", phone: "", college: "", degree: "",
        last_exam_appeared: "", cgpa: "", domain: "", duration: "",
        duration_unit: "months", source: "website", skills: "",
      });
      setResume(null);
      
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

    } catch (err: any) {
      setFeedback(err.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-900 py-10 px-4 relative">
      
      {/* Simple Feedback Message */}
      {feedback && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center p-4 mb-4 w-full max-w-xs rounded-lg shadow-2xl bg-white border border-slate-300 text-slate-800 transition-all">
          <div className="ml-3 text-sm font-bold">{feedback}</div>
          <button onClick={() => setFeedback("")} className="ml-auto bg-slate-100 hover:bg-slate-200 rounded-lg p-1 px-2">✕</button>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl border border-slate-200 mt-8">
        
        {/* HEADER */}
        <div className="text-center -mt-12 mb-8">
          <div className="flex justify-center mb-0 -mt-10"> 
            <div className="relative w-48 md:w-64 transition-transform duration-300 hover:scale-105">
              <Image 
                src="/TsLogo.png"  alt="TechStrota Logo"  width={600}   height={175} style={{ width: '100%', height: 'auto' }} priority 
              />
            </div>
          </div>
          <p className="font-bold -mt-12 underline decoration-blue-200 text-3xl" style={{ color: '#2379C0' }}>
            Internship Registration Form
          </p>
        </div>

        {/* INPUT FIELDS */}
        <div className="grid md:grid-cols-2 gap-6">
          <Input label="Full Name" placeholder="Enter full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <Input label="Email Address" type="email" placeholder="Enter your email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          <Input label="Phone Number" type="tel" placeholder="Enter Phone Number" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
          <Input label="College Name" placeholder="Enter college name" value={form.college} onChange={(v) => setForm({ ...form, college: v })} />
          <Input label="Degree" placeholder="Enter Degree e.g B.Tech, BCA" value={form.degree} onChange={(v) => setForm({ ...form, degree: v })} />
          <Input label="Last Exam Appeared" placeholder="e.g. Sem 3, Sem 6, Final Year" value={form.last_exam_appeared} onChange={(v) => setForm({ ...form, last_exam_appeared: v })} />
          <Input label="CGPA / Percentage" type="number" placeholder="e.g. 8.5, 85.5" value={form.cgpa} onChange={(v) => setForm({ ...form, cgpa: v })} />
          <Input label="Preferred Domain" placeholder="Enter Your Domain" value={form.domain} onChange={(v) => setForm({ ...form, domain: v })} />
          
          {/* DURATION FIELD */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-slate-700">Duration</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Duration"
                value={form.duration}
                className="w-1/2 border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-slate-900"
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
              />
              <select
                value={form.duration_unit}
                className="w-1/2 border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-slate-900"
                onChange={(e) => setForm({ ...form, duration_unit: e.target.value })}
              >
                <option value="months">Months</option>
                <option value="days">Days</option>
                <option value="hours">Hours</option>
              </select>
            </div>
          </div>

          {/* REFERENCE FIELD */}
          <div>
            <label className="block text-sm font-semibold mb-1 text-slate-700">How did you hear about us?</label>
            <select
              value={form.source}
              className="w-full border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-slate-900"
              onChange={(e) => setForm({ ...form, source: e.target.value })}
            >
              <option value="website">Website</option>
              <option value="search">Search</option>
              <option value="social">Social Media</option>
              <option value="linkedin">LinkedIn</option>
              <option value="friend">Friend</option>
              <option value="college">College/Institute</option>
            </select>
          </div>
        </div>

        {/* SKILLS FIELD */}
        <div className="mt-6">
          <label className="block text-sm font-semibold mb-1 text-slate-700">Skills (comma separated)</label>
          <textarea 
            value={form.skills} 
            placeholder="e.g. React, Node.js, PHP, Tailwind" 
            className="w-full border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24 bg-white text-slate-900" 
            onChange={(e) => setForm({ ...form, skills: e.target.value })} 
          />
        </div>

        {/* RESUME UPLOAD */}
        <div className="mt-6">
          <label className="block text-sm font-semibold mb-1 text-slate-700">Upload Resume</label>
          <input 
            ref={fileInputRef}
            type="file" 
            className="w-full border border-slate-300 p-2 rounded-lg bg-white text-slate-900 cursor-pointer" 
            onChange={(e) => setResume(e.target.files?.[0] || null)} 
          />
        </div>

        <button 
          disabled={loading} 
          type="submit" 
          className={`mt-8 w-full py-4 rounded-lg font-bold text-white transition-all ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg'}`}
        >
          {loading ? "Submitting Application..." : "Apply Now"}
        </button>

      </form>
    </div>
  );
}

// Simplified Input Component
interface InputProps {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}

function Input({ label, type = "text", placeholder, value, onChange }: InputProps) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-1 text-slate-700">
        {label}
      </label>
      <input
        type={type}  value={value}  placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
        className="w-full border border-slate-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-slate-900"
        
      />
    </div>
  );
}