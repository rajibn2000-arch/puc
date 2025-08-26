import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'bn' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  bn: {
    // Common
    'app.title': 'ডিজিটাল ফর্ম বিল্ডার',
    'language': 'ভাষা',
    'bengali': 'বাংলা',
    'english': 'English',
    'submit': 'জমা দিন',
    'cancel': 'বাতিল',
    'save': 'সেভ করুন',
    'delete': 'মুছে ফেলুন',
    'edit': 'সম্পাদনা',
    'back': 'ফিরে যান',
    'next': 'পরবর্তী',
    'loading': 'লোড হচ্ছে...',
    'success': 'সফল',
    'pending': 'অপেক্ষমাণ',
    'rejected': 'প্রত্যাখ্যাত',
    'download': 'ডাউনলোড',
    'upload': 'আপলোড',
    
    // Admin Panel
    'admin.login': 'অ্যাডমিন লগইন',
    'admin.panel': 'অ্যাডমিন প্যানেল',
    'admin.dashboard': 'ড্যাশবোর্ড',
    'admin.userId': 'ইউজার আইডি',
    'admin.password': 'পাসওয়ার্ড',
    'admin.showPassword': 'পাসওয়ার্ড দেখান',
    'admin.login.button': 'লগইন করুন',
    'admin.logout': 'লগ আউট',
    'admin.formBuilder': 'ফর্ম বিল্ডার',
    'admin.submissions': 'সাবমিশন সমূহ',
    'admin.settings': 'সেটিংস',
    'admin.upiSettings': 'ইউপিআই সেটিংস',
    'admin.designSettings': 'ডিজাইন সেটিংস',
    
    // User Panel
    'user.panel': 'ইউজার প্যানেল',
    'user.form': 'ফর্ম পূরণ করুন',
    'user.mySubmissions': 'আমার সাবমিশন সমূহ',
    'user.payment': 'পেমেন্ট করুন',
    'user.paymentComplete': 'পেমেন্ট সম্পূর্ণ করুন',
    'user.utrNumber': 'UTR নম্বর',
    'user.enterUtr': 'UTR নম্বর লিখুন',
    
    // Form Builder
    'form.addField': 'নতুন ফিল্ড যোগ করুন',
    'form.fieldType': 'ফিল্ড টাইপ',
    'form.fieldLabel': 'ফিল্ড লেবেল',
    'form.fieldRequired': 'আবশ্যক',
    'form.fieldOptions': 'অপশন সমূহ',
    'form.text': 'টেক্সট',
    'form.email': 'ইমেইল',
    'form.phone': 'ফোন',
    'form.dropdown': 'ড্রপডাউন',
    'form.file': 'ফাইল',
    'form.preview': 'প্রিভিউ',
    
    // Payment
    'payment.scanQr': 'QR কোড স্ক্যান করুন',
    'payment.amount': 'পরিমাণ',
    'payment.upiId': 'UPI ID',
    'payment.instruction': 'উপরের QR কোড স্ক্যান করে পেমেন্ট করুন এবং UTR নম্বর লিখুন',
    
    // Messages
    'msg.loginSuccess': 'সফলভাবে লগইন হয়েছে',
    'msg.loginFailed': 'লগইন ব্যর্থ হয়েছে',
    'msg.formSubmitted': 'ফর্ম সফলভাবে জমা দেওয়া হয়েছে',
    'msg.paymentRequired': 'প্রথমে পেমেন্ট সম্পূর্ণ করুন',
    'msg.settingsSaved': 'সেটিংস সফলভাবে সেভ হয়েছে',
  },
  en: {
    // Common
    'app.title': 'Digital Form Builder',
    'language': 'Language',
    'bengali': 'বাংলা',
    'english': 'English',
    'submit': 'Submit',
    'cancel': 'Cancel',
    'save': 'Save',
    'delete': 'Delete',
    'edit': 'Edit',
    'back': 'Back',
    'next': 'Next',
    'loading': 'Loading...',
    'success': 'Success',
    'pending': 'Pending',
    'rejected': 'Rejected',
    'download': 'Download',
    'upload': 'Upload',
    
    // Admin Panel
    'admin.login': 'Admin Login',
    'admin.panel': 'Admin Panel',
    'admin.dashboard': 'Dashboard',
    'admin.userId': 'User ID',
    'admin.password': 'Password',
    'admin.showPassword': 'Show Password',
    'admin.login.button': 'Login',
    'admin.logout': 'Logout',
    'admin.formBuilder': 'Form Builder',
    'admin.submissions': 'Submissions',
    'admin.settings': 'Settings',
    'admin.upiSettings': 'UPI Settings',
    'admin.designSettings': 'Design Settings',
    
    // User Panel
    'user.panel': 'User Panel',
    'user.form': 'Fill Form',
    'user.mySubmissions': 'My Submissions',
    'user.payment': 'Make Payment',
    'user.paymentComplete': 'Complete Payment',
    'user.utrNumber': 'UTR Number',
    'user.enterUtr': 'Enter UTR Number',
    
    // Form Builder
    'form.addField': 'Add New Field',
    'form.fieldType': 'Field Type',
    'form.fieldLabel': 'Field Label',
    'form.fieldRequired': 'Required',
    'form.fieldOptions': 'Options',
    'form.text': 'Text',
    'form.email': 'Email',
    'form.phone': 'Phone',
    'form.dropdown': 'Dropdown',
    'form.file': 'File',
    'form.preview': 'Preview',
    
    // Payment
    'payment.scanQr': 'Scan QR Code',
    'payment.amount': 'Amount',
    'payment.upiId': 'UPI ID',
    'payment.instruction': 'Scan the QR code above to make payment and enter UTR number',
    
    // Messages
    'msg.loginSuccess': 'Login successful',
    'msg.loginFailed': 'Login failed',
    'msg.formSubmitted': 'Form submitted successfully',
    'msg.paymentRequired': 'Please complete payment first',
    'msg.settingsSaved': 'Settings saved successfully',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('bn');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && ['bn', 'en'].includes(savedLanguage)) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};