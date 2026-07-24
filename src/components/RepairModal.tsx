import React, { useState } from 'react';
import { X, Calendar, Clock, Phone, Mail, User, ShieldCheck, ChevronRight, ChevronLeft, CheckCircle, MessageSquare } from 'lucide-react';

interface RepairModalProps {
  onClose: () => void;
  initialServiceId?: string;
}

export default function RepairModal({ onClose, initialServiceId }: RepairModalProps) {
  const [step, setStep] = useState(1);
  const [deviceType, setDeviceType] = useState<'phone' | 'laptop' | 'other'>(
    initialServiceId === 'rep-laptop' || initialServiceId === 'rep-hinge' ? 'laptop' : 'phone'
  );
  
  const [issueType, setIssueType] = useState(
    initialServiceId === 'rep-screen' ? 'Screen Replacement' :
    initialServiceId === 'rep-hinge' ? 'Laptop Hinge Repair' :
    initialServiceId === 'rep-data' ? 'Data Recovery' :
    initialServiceId === 'rep-mobo' ? 'Motherboard Troubleshooting' : 'General Troubleshooting'
  );

  const [description, setDescription] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('10:00 AM');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Estimates based on device and issue
  const getEstimationRange = () => {
    if (deviceType === 'phone') {
      if (issueType === 'Screen Replacement') return 'GH₵450 - GH₵1,800';
      if (issueType === 'Motherboard Troubleshooting') return 'GH₵600 - GH₵1,500';
      return 'GH₵150 - GH₵500';
    } else if (deviceType === 'laptop') {
      if (issueType === 'Screen Replacement') return 'GH₵800 - GH₵2,500';
      if (issueType === 'Laptop Hinge Repair') return 'GH₵400 - GH₵900';
      if (issueType === 'Motherboard Troubleshooting') return 'GH₵800 - GH₵2,200';
      if (issueType === 'Data Recovery') return 'GH₵500 - GH₵2,000';
      return 'GH₵250 - GH₵700';
    }
    return 'GH₵200 - GH₵1,000';
  };

  const nextStep = () => setStep(s => Math.min(4, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleBook = () => {
    setIsSubmitting(true);
    // Simulate API booking submit
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const getWhatsAppURL = () => {
    const formattedDate = preferredDate ? new Date(preferredDate).toLocaleDateString() : 'As soon as possible';
    const text = `Hello Immortal Electronics, I would like to book a repair service:
*Device Type*: ${deviceType.toUpperCase()}
*Service Requested*: ${issueType}
*Description*: ${description || 'N/A'}
*Client Name*: ${customerName}
*WhatsApp/Phone*: ${customerPhone}
*Preferred Booking*: ${formattedDate} at ${preferredTime}
*Estimated Price*: ${getEstimationRange()}`;
    return `https://wa.me/233547956875?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div 
        id="repair-booking-container"
        className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 bg-charcoal text-white flex items-center justify-between border-b border-gray-800">
          <div>
            <h3 className="text-xl font-display font-bold tracking-tight">Book Professional Repair</h3>
            <p className="text-xs text-gray-400 mt-0.5">Accra’s most trusted diagnostic & fix center</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        {!isSuccess && (
          <div className="w-full bg-gray-100 h-1 flex">
            <div 
              className="bg-blue-600 h-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 md:p-8 flex-1 overflow-y-auto">
          {isSuccess ? (
            <div className="text-center py-6 space-y-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full text-emerald-600 mb-2">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-display font-bold text-gray-900">Repair Request Registered!</h4>
              <p className="text-sm text-gray-600 max-w-sm mx-auto">
                Thank you, <strong className="text-gray-800">{customerName}</strong>. Your appointment has been drafted. To confirm immediately and secure same-day repair, please tap the WhatsApp button below to sync with our technicians.
              </p>

              {/* Booking Voucher Receipt */}
              <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-4 text-left space-y-2 max-w-md mx-auto text-xs text-gray-700">
                <div className="flex justify-between border-b border-gray-100 pb-2 font-bold text-gray-900">
                  <span>Booking Reference</span>
                  <span className="text-blue-600">IE-{Math.floor(1000 + Math.random() * 9000)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Device Category:</span>
                  <span className="font-semibold text-gray-900 capitalize">{deviceType}</span>
                </div>
                <div className="flex justify-between">
                  <span>Specific Issue:</span>
                  <span className="font-semibold text-gray-900">{issueType}</span>
                </div>
                <div className="flex justify-between">
                  <span>Scheduled Date:</span>
                  <span className="font-semibold text-gray-900">{preferredDate || 'To be scheduled'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Cost:</span>
                  <span className="font-semibold text-emerald-600 font-display">{getEstimationRange()}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 max-w-sm mx-auto pt-4">
                <a 
                  id="repair-whatsapp-submit-btn"
                  href={getWhatsAppURL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-100 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  Confirm on WhatsApp Now
                </a>
                <button
                  onClick={onClose}
                  className="w-full text-xs font-bold text-gray-500 hover:text-black transition-colors"
                >
                  Return to Homepage
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* STEP 1: DEVICE TYPE & ISSUE TYPE */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest block mb-1">Step 1 of 3</span>
                    <h4 className="text-lg font-display font-bold text-gray-900">What device needs professional attention?</h4>
                  </div>

                  {/* Device selectors */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { type: 'phone', label: 'Smartphone', icon: '📱' },
                      { type: 'laptop', label: 'Laptop / PC', icon: '💻' },
                      { type: 'other', label: 'Other Tech', icon: '🔌' },
                    ].map((item) => (
                      <button
                        key={item.type}
                        type="button"
                        onClick={() => setDeviceType(item.type as any)}
                        className={`p-4 rounded-2xl border text-center transition-all ${
                          deviceType === item.type
                            ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold shadow-sm'
                            : 'border-gray-100 hover:border-gray-200 text-gray-600'
                        }`}
                      >
                        <span className="text-2xl block mb-1">{item.icon}</span>
                        <span className="text-xs tracking-tight">{item.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Issue List */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Select the Issue / Service</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        'Screen Replacement',
                        'Motherboard Troubleshooting',
                        'Laptop Hinge Repair',
                        'Battery replacement / power issues',
                        'Data Recovery Services',
                        'OS Installation & Formatting',
                        'Other Mechanical/Software issue'
                      ].map((issue) => (
                        <button
                          key={issue}
                          type="button"
                          onClick={() => setIssueType(issue)}
                          className={`p-3 text-left rounded-xl border text-xs transition-all flex items-center justify-between ${
                            issueType === issue
                              ? 'border-blue-600 bg-blue-50 text-blue-700 font-bold'
                              : 'border-gray-100 hover:border-gray-200 text-gray-600'
                          }`}
                        >
                          <span>{issue}</span>
                          <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                            issueType === issue ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-300'
                          }`}>
                            {issueType === issue && <span className="w-1.5 h-1.5 bg-white rounded-full" />}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400">
                      Estimated Cost: <strong className="text-emerald-600 font-display">{getEstimationRange()}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3 px-5 rounded-xl transition-all shadow-md shadow-blue-100"
                    >
                      Continue <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: DETAILS & SCHEDULING */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest block mb-1">Step 2 of 3</span>
                    <h4 className="text-lg font-display font-bold text-gray-900">Explain the issue & set preferred time</h4>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Description of the fault (Optional)</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="e.g., My phone screen got cracked after a drop, touch is partly unresponsive, or my HP Omen hinge is broken but screen is intact..."
                      className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 h-28 resize-none bg-gray-50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Preferred Appointment Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                        <input
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 text-xs bg-gray-50"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Preferred Time Slot</label>
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                        <select
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 text-xs bg-gray-50 appearance-none"
                        >
                          <option>09:00 AM - 11:00 AM</option>
                          <option>11:00 AM - 01:00 PM</option>
                          <option>01:00 PM - 03:00 PM</option>
                          <option>03:00 PM - 05:00 PM</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-black py-3 px-2"
                    >
                      <ChevronLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3 px-5 rounded-xl transition-all shadow-md shadow-blue-100"
                    >
                      Continue <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: CUSTOMER CONTACT DETAILS */}
              {step === 3 && (
                <form onSubmit={(e) => { e.preventDefault(); handleBook(); }} className="space-y-6">
                  <div>
                    <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest block mb-1">Step 3 of 3</span>
                    <h4 className="text-lg font-display font-bold text-gray-900">We need your contact information</h4>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Michael Ampadu"
                          className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 text-xs bg-gray-50"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">WhatsApp / Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                        <input
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+233 54 795 6875"
                          className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 text-xs bg-gray-50"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Email Address (Optional)</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="michael@gmail.com"
                          className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-600 text-xs bg-gray-50"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-xs text-emerald-800">
                      <strong className="block mb-0.5">Immortal Diagnostic Guarantee</strong>
                      All diagnostics are completely free with any authorized fix. We only use certified genuine replacement parts.
                    </div>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-black py-3 px-2"
                    >
                      <ChevronLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3 px-6 rounded-xl transition-all shadow-md shadow-blue-100 min-w-[140px]"
                    >
                      {isSubmitting ? (
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        'Register Booking'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
