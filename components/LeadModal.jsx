"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { leadFields } from "@/lib/site-data";

const initialState = {
  name: "",
  email: "",
  company: "",
  phone: "",
};

export default function LeadModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#contact") {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    
    // Check hash on mount
    handleHashChange();
    
    window.addEventListener("hashchange", handleHashChange);
    
    // Add robust custom event listener
    const handleCustomOpen = () => setIsOpen(true);
    window.addEventListener("open-contact-modal", handleCustomOpen);
    
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("open-contact-modal", handleCustomOpen);
    };
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    // Remove the hash without triggering a scroll jump
    window.history.pushState({}, document.title, window.location.pathname + window.location.search);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setStatus({
        type: "success",
        message: "Thanks. Our enterprise team will reach out to you shortly.",
      });
      setFormData(initialState);
      
      // Auto-close after success
      setTimeout(closeModal, 3000);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Unable to submit your details right now.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Remove early return to allow CSS transitions to work
  // if (!isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${
        isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
      }`}
    >
      {/* Blurred background backdrop */}
      <div 
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`} 
        onClick={closeModal}
      />
      
      {/* Modal content */}
      <div 
        className={`relative z-10 flex w-full max-w-4xl overflow-hidden rounded-[32px] bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        }`}
      >
        <button
          onClick={closeModal}
          className="absolute right-6 top-6 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-surface-alt text-muted transition hover:bg-primary/10 hover:text-primary"
        >
          ✕
        </button>

        <div className="relative hidden w-1/2 bg-surface-alt sm:block">
          <Image
            src="/avatar.png"
            alt="Enterprise Learning"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="w-full p-8 sm:w-1/2 sm:p-10 max-h-[90vh] overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-semibold text-foreground">Enquire Now</h3>
              <p className="text-sm leading-6 text-muted">
                Share your details and we will help design a learning roadmap for your teams.
              </p>
            </div>

            <div className="grid gap-4">
              {leadFields.map((field) => (
                <label key={field.name} className="space-y-2 text-sm font-medium text-foreground">
                  <input
                    required
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    placeholder={field.placeholder}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                </label>
              ))}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Submitting..." : "Submit Enquiry"}
            </button>

            {status.message && (
              <p
                className={`rounded-2xl px-4 py-3 text-sm ${
                  status.type === "success"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
