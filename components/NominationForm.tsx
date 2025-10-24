import React, { useState, useEffect } from 'react';
import { verticals } from '../data/verticals';

interface NominationFormProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedVertical?: string;
}

const NominationForm: React.FC<NominationFormProps> = ({ isOpen, onClose, preselectedVertical }) => {
  const [description, setDescription] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(preselectedVertical || "");

  useEffect(() => {
    setSelectedCategory(preselectedVertical || "");
  }, [preselectedVertical]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isChecked) {
      alert('Please agree to the terms before submitting.');
      return;
    }
    // Form submission logic would go here
    console.log('Nomination Submitted');
    alert('Thank you for your nomination!');
    onClose();
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" 
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white/80 backdrop-blur-sm p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Submit a <span className="gradient-text">Nomination</span></h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl leading-none">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          
          {/* Nominee Details */}
          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">1. Nominee Details</legend>
            <div>
              <label htmlFor="nomineeName" className="block text-sm font-medium text-gray-700">Name (Individual or Team Leader)</label>
              <input type="text" name="nomineeName" id="nomineeName" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500" />
            </div>
             <div className="grid sm:grid-cols-2 gap-4">
               <div>
                <label htmlFor="organization" className="block text-sm font-medium text-gray-700">Organization</label>
                <input type="text" name="organization" id="organization" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500" />
               </div>
               <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" name="email" id="email" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500" />
              </div>
            </div>
          </fieldset>

          {/* Award Category */}
           <fieldset className="space-y-4">
            <legend className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">2. Award Category</legend>
             <div>
              <label htmlFor="vertical" className="block text-sm font-medium text-gray-700">Select an Award Category</label>
              <select id="vertical" name="vertical" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                <option value="" disabled>Select a category</option>
                {verticals.map(v => <option key={v.slug} value={v.slug}>{v.title}</option>)}
              </select>
            </div>
          </fieldset>

          {/* Initiative Details */}
          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">3. Initiative Details</legend>
            <div>
              <label htmlFor="projectName" className="block text-sm font-medium text-gray-700">Project / Initiative Name</label>
              <input type="text" name="projectName" id="projectName" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500" />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Brief Description</label>
              <textarea 
                id="description" 
                name="description" 
                rows={4} 
                maxLength={250}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500" 
              />
              <p className="text-right text-sm text-gray-500 mt-1">{description.length}/250</p>
            </div>
          </fieldset>
          
          {/* Supporting Evidence */}
          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">4. Supporting Evidence (Optional)</legend>
            <div>
              <label htmlFor="fileUpload" className="block text-sm font-medium text-gray-700">Upload File (PDF, Deck, Screenshot)</label>
              <input type="file" name="fileUpload" id="fileUpload" accept=".pdf,.ppt,.pptx,.png,.jpg,.jpeg" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100" />
            </div>
             <div>
              <label htmlFor="projectLink" className="block text-sm font-medium text-gray-700">Link to Project / Demo</label>
              <input type="url" name="projectLink" id="projectLink" placeholder="https://..." className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500" />
            </div>
          </fieldset>
          
          {/* Declaration */}
           <fieldset className="pt-4">
             <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input id="declaration" name="declaration" type="checkbox" checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)} className="focus:ring-red-500 h-4 w-4 text-red-600 border-gray-300 rounded" />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="declaration" className="font-medium text-gray-700">I confirm all information is accurate and agree to the terms.</label>
                </div>
              </div>
          </fieldset>


          {/* Submission */}
          <div className="pt-4 flex justify-end gap-4 border-t border-gray-200">
            <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-full hover:bg-gray-200 transition-colors">Cancel</button>
            <button type="submit" className="px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-red-600 rounded-full hover:from-red-600 hover:to-red-700 shadow-md transition-all">Submit Nomination</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NominationForm;