import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'phone' | 'dropdown' | 'file';
  label: string;
  required: boolean;
  options?: string[];
}

export interface FormSubmission {
  id: string;
  userId?: string;
  data: Record<string, any>;
  status: 'pending' | 'success' | 'rejected';
  paymentStatus: 'pending' | 'paid';
  utrNumber?: string;
  rejectionReason?: string;
  attachedFile?: string;
  attachedFileName?: string;
  submittedAt: string;
}

export interface UpiSettings {
  upiId: string;
  name: string;
  amount: number;
  qrCode?: string;
}

export interface AppSettings {
  primaryColor: string;
  secondaryColor: string;
  fontSize: string;
  fontFamily: string;
}

interface FormContextType {
  formFields: FormField[];
  submissions: FormSubmission[];
  upiSettings: UpiSettings;
  appSettings: AppSettings;
  addFormField: (field: Omit<FormField, 'id'>) => void;
  removeFormField: (id: string) => void;
  updateFormField: (id: string, field: Partial<FormField>) => void;
  addSubmission: (submission: Omit<FormSubmission, 'id' | 'submittedAt'>) => void;
  updateSubmission: (id: string, updates: Partial<FormSubmission>) => void;
  deleteSubmission: (id: string) => void;
  updateUpiSettings: (settings: UpiSettings) => void;
  updateAppSettings: (settings: AppSettings) => void;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export const useForm = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within a FormProvider');
  }
  return context;
};

export const FormProvider = ({ children }: { children: ReactNode }) => {
  const [formFields, setFormFields] = useState<FormField[]>([
    {
      id: '1',
      type: 'text',
      label: 'নাম',
      required: true
    },
    {
      id: '2',
      type: 'email',
      label: 'ইমেইল',
      required: true
    },
    {
      id: '3',
      type: 'phone',
      label: 'মোবাইল নম্বর',
      required: true
    }
  ]);

  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  
  const [upiSettings, setUpiSettings] = useState<UpiSettings>({
    upiId: 'example@paytm',
    name: 'Form Builder',
    amount: 100
  });

  const [appSettings, setAppSettings] = useState<AppSettings>({
    primaryColor: '#3b82f6',
    secondaryColor: '#10b981',
    fontSize: '16',
    fontFamily: 'Inter'
  });

  useEffect(() => {
    const savedFields = localStorage.getItem('formFields');
    const savedSubmissions = localStorage.getItem('submissions');
    const savedUpiSettings = localStorage.getItem('upiSettings');
    const savedAppSettings = localStorage.getItem('appSettings');

    if (savedFields) setFormFields(JSON.parse(savedFields));
    if (savedSubmissions) setSubmissions(JSON.parse(savedSubmissions));
    if (savedUpiSettings) setUpiSettings(JSON.parse(savedUpiSettings));
    if (savedAppSettings) setAppSettings(JSON.parse(savedAppSettings));
  }, []);

  const saveToStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const addFormField = (field: Omit<FormField, 'id'>) => {
    const newField = { ...field, id: Date.now().toString() };
    const updatedFields = [...formFields, newField];
    setFormFields(updatedFields);
    saveToStorage('formFields', updatedFields);
  };

  const removeFormField = (id: string) => {
    const updatedFields = formFields.filter(f => f.id !== id);
    setFormFields(updatedFields);
    saveToStorage('formFields', updatedFields);
  };

  const updateFormField = (id: string, field: Partial<FormField>) => {
    const updatedFields = formFields.map(f => 
      f.id === id ? { ...f, ...field } : f
    );
    setFormFields(updatedFields);
    saveToStorage('formFields', updatedFields);
  };

  const addSubmission = (submission: Omit<FormSubmission, 'id' | 'submittedAt'>) => {
    const newSubmission = {
      ...submission,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString()
    };
    const updatedSubmissions = [...submissions, newSubmission];
    setSubmissions(updatedSubmissions);
    saveToStorage('submissions', updatedSubmissions);
  };

  const updateSubmission = (id: string, updates: Partial<FormSubmission>) => {
    const updatedSubmissions = submissions.map(s =>
      s.id === id ? { ...s, ...updates } : s
    );
    setSubmissions(updatedSubmissions);
    saveToStorage('submissions', updatedSubmissions);
  };

  const deleteSubmission = (id: string) => {
    const updatedSubmissions = submissions.filter(s => s.id !== id);
    setSubmissions(updatedSubmissions);
    saveToStorage('submissions', updatedSubmissions);
  };

  const updateUpiSettings = (settings: UpiSettings) => {
    setUpiSettings(settings);
    saveToStorage('upiSettings', settings);
  };

  const updateAppSettings = (settings: AppSettings) => {
    setAppSettings(settings);
    saveToStorage('appSettings', settings);
  };

  return (
    <FormContext.Provider value={{
      formFields,
      submissions,
      upiSettings,
      appSettings,
      addFormField,
      removeFormField,
      updateFormField,
      addSubmission,
      updateSubmission,
      deleteSubmission,
      updateUpiSettings,
      updateAppSettings
    }}>
      {children}
    </FormContext.Provider>
  );
};