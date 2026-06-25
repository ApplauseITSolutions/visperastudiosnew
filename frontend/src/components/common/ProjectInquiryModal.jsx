import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, CheckCircle } from 'lucide-react';

const ProjectInquiryModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    details: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }
    if (!formData.projectType) newErrors.projectType = 'Please select a project type';
    if (!formData.details.trim()) newErrors.details = 'Please provide some project details';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setTimeout(() => {
          onClose();
          setIsSuccess(false);
          setFormData({ name: '', email: '', phone: '', projectType: '', budget: '', details: '' });
        }, 2500);
      }, 1500);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-md"
          />
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
              className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-y-auto max-h-[95vh] scrollbar-hide pointer-events-auto"
            >
              <div className="relative p-5 sm:p-7">
                <button
                  onClick={onClose}
                  className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors p-1"
                >
                  <X size={24} />
                </button>

                <div className="mb-5">
                  <h2 className="text-2xl font-black text-[#431C53] font-heading mb-1">
                    Start Your Project
                  </h2>
                  <p className="text-slate-500 text-sm">
                    Tell us about your project and we'll get back to you within 24 hours.
                  </p>
                </div>

                {isSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">Inquiry Sent Successfully!</h3>
                    <p className="text-slate-500">We will reach out to you shortly to discuss your vision.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#431C53] uppercase tracking-wide">Your Name <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className={`w-full px-3 py-2 rounded-lg border ${errors.name ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[#fc8806]/50 focus:border-[#fc8806] transition-all text-slate-800 text-sm`}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#431C53] uppercase tracking-wide">Email Address <span className="text-red-500">*</span></label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className={`w-full px-3 py-2 rounded-lg border ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[#fc8806]/50 focus:border-[#fc8806] transition-all text-slate-800 text-sm`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#431C53] uppercase tracking-wide">Phone Number <span className="text-red-500">*</span></label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 9876543210"
                          className={`w-full px-3 py-2 rounded-lg border ${errors.phone ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[#fc8806]/50 focus:border-[#fc8806] transition-all text-slate-800 text-sm`}
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#431C53] uppercase tracking-wide">Project Type <span className="text-red-500">*</span></label>
                        <select
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className={`w-full px-3 py-2 rounded-lg border ${errors.projectType ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[#fc8806]/50 focus:border-[#fc8806] transition-all text-slate-800 appearance-none text-sm`}
                        >
                          <option value="" disabled>Select project type</option>
                          <option value="Visual Storytelling">Visual Storytelling</option>
                          <option value="Photography">Photography</option>
                          <option value="Brand Identity">Brand Identity</option>
                          <option value="Digital Marketing">Digital Marketing</option>
                          <option value="Web Development">Web Development</option>
                          <option value="Other">Other</option>
                        </select>
                        {errors.projectType && <p className="text-red-500 text-xs mt-1">{errors.projectType}</p>}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#431C53] uppercase tracking-wide">Budget Range (Optional)</label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#fc8806]/50 focus:border-[#fc8806] transition-all text-slate-800 appearance-none text-sm"
                      >
                        <option value="" disabled>Select budget range</option>
                        <option value="< ₹50,000">&lt; ₹50,000</option>
                        <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                        <option value="₹1,00,000 - ₹5,00,000">₹1,00,000 - ₹5,00,000</option>
                        <option value="₹5,00,000+">₹5,00,000+</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#431C53] uppercase tracking-wide">Project Details <span className="text-red-500">*</span></label>
                      <textarea
                        name="details"
                        value={formData.details}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                        className={`w-full px-3 py-2 rounded-lg border ${errors.details ? 'border-red-500 bg-red-50' : 'border-slate-200 bg-slate-50'} focus:outline-none focus:ring-2 focus:ring-[#fc8806]/50 focus:border-[#fc8806] transition-all text-slate-800 resize-none text-sm`}
                      />
                      {errors.details && <p className="text-red-500 text-xs mt-1">{errors.details}</p>}
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-gradient-to-r from-[#8E44AD] to-[#431C53] text-white text-[15px] font-bold px-8 py-2.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2 disabled:opacity-70 disabled:hover:scale-100"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            Sending...
                          </>
                        ) : (
                          'SUBMIT INQUIRY'
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ProjectInquiryModal;
