import React, { useState, useEffect, useCallback } from 'react';
import { Formik, Form, useFormikContext } from 'formik';
import { motion, AnimatePresence } from 'framer-motion';
import { SECTIONS, initialValues, validationSchema } from '../utils/formHelpers';
import { useScrollSpy } from '../hooks/useScrollSpy';
import Sidebar from '../components/Sidebar';
import Section from '../components/Section';
import Loader from '../components/Loader';

// This component watches the form state and triggers the "complete" action 
// as soon as every single field is valid.
const AutoTrigger = ({ onComplete }) => {
  const { values, isValid, dirty } = useFormikContext();

  useEffect(() => {
    // We only trigger if the form is valid AND has been interacted with
    if (isValid && dirty) {
      onComplete();
    }
  }, [values, isValid, dirty, onComplete]);

  return null;
};

// This helper scrolls the user to the first mistake if they try to submit manually.
const ScrollToError = () => {
  const { errors, submitCount, isValidating } = useFormikContext();

  useEffect(() => {
    if (submitCount > 0 && Object.keys(errors).length > 0 && !isValidating) {
      const firstErrorKey = Object.keys(errors)[0];
      const el = document.getElementById(firstErrorKey);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => el.focus(), 500); 
      }
    }
  }, [submitCount, isValidating]);

  return null;
};

const FormPage = () => {
  const [loading, setLoading] = useState(false);
  
  // Highlighting the sidebar sections as the user scrolls
  const activeIds = useScrollSpy(SECTIONS.map(s => s.id));

  // This is the function that simulates our API call
  const onFormComplete = useCallback(() => {
    if (loading) return;
    setLoading(true);
    // Showing the skeleton loader for 3 seconds as requested
    setTimeout(() => setLoading(false), 3000);
  }, [loading]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="flex min-h-screen bg-[#fcfcfc] text-slate-900 font-sans">
      <Sidebar sections={SECTIONS} activeIds={activeIds} onSectionClick={scrollTo} />
      
      <main className="flex-1 md:ml-[300px] p-8 md:p-16 max-w-[1100px]">
        {/* Intro Section - Making the page feel more complete and professional */}
        <section className="mb-24 mt-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-black text-slate-900 tracking-tighter leading-none mb-6"
          >
            PROJECT<br />
            <span className="text-violet-600">VIMA3YAK</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col gap-4 text-slate-500 max-w-[650px] leading-relaxed"
          >
          
          </motion.div>
        </section>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          validateOnChange={true} 
          validateOnBlur={true}
          onSubmit={() => {
            onFormComplete();
          }}
        >
          {() => (
            <Form className="flex flex-col gap-12">
              <AutoTrigger onComplete={onFormComplete} />

              {SECTIONS.map(s => (
                <Section 
                  key={s.id} 
                  section={s} 
                />
              ))}
              
              <button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 text-white py-6 rounded-2xl font-bold text-lg transition-all hover:-translate-y-1 shadow-xl shadow-violet-200">
                Submit and Finalize
              </button>

              <ScrollToError />
            </Form>
          )}
        </Formik>

        <footer className="mt-32 pb-16 text-[10px] font-bold text-slate-300 uppercase tracking-[0.4em] text-center border-t border-slate-100 pt-12">
          Geometric Voyager v1.0 • Built with precision
        </footer>
      </main>

      <AnimatePresence>
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Loader />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FormPage;
