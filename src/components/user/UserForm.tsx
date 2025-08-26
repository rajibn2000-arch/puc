import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useForm } from "@/contexts/FormContext";
import { useToast } from "@/hooks/use-toast";
import { PaymentDialog } from './PaymentDialog';
import { FileText, Upload, CreditCard } from "lucide-react";

export const UserForm = () => {
  const { t } = useLanguage();
  const { formFields, addSubmission } = useForm();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const [utrNumber, setUtrNumber] = useState('');

  const handleInputChange = (fieldId: string, value: any) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
  };

  const handleFileUpload = (fieldId: string, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData(prev => ({ 
        ...prev, 
        [fieldId]: {
          name: file.name,
          type: file.type,
          size: file.size,
          data: e.target?.result
        }
      }));
    };
    reader.readAsDataURL(file);
  };

  const validateForm = (): boolean => {
    for (const field of formFields) {
      if (field.required && !formData[field.id]) {
        toast({
          title: 'Validation Error',
          description: `${field.label} is required`,
          variant: 'destructive'
        });
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    if (!paymentCompleted) {
      setPaymentDialogOpen(true);
      return;
    }

    if (!utrNumber.trim()) {
      toast({
        title: 'UTR Required',
        description: t('user.enterUtr'),
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    addSubmission({
      data: formData,
      status: 'pending',
      paymentStatus: 'paid',
      utrNumber: utrNumber.trim()
    });

    toast({
      title: t('msg.formSubmitted'),
      description: 'Your submission is being processed'
    });

    // Reset form
    setFormData({});
    setPaymentCompleted(false);
    setUtrNumber('');
    setIsSubmitting(false);
  };

  const handlePaymentComplete = () => {
    setPaymentCompleted(true);
    setPaymentDialogOpen(false);
  };

  return (
    <Card className="shadow-custom-lg bg-gradient-card border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <FileText className="h-6 w-6 text-primary" />
          {t('user.form')}
        </CardTitle>
        <CardDescription>
          Fill out the form below and make payment to submit
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {formFields.map((field) => (
            <div key={field.id} className="space-y-2">
              <Label htmlFor={field.id} className="text-sm font-medium">
                {field.label}
                {field.required && <span className="text-destructive ml-1">*</span>}
              </Label>
              
              {field.type === 'text' && (
                <Input
                  id={field.id}
                  type="text"
                  value={formData[field.id] || ''}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={field.required}
                  className="transition-all duration-200 focus:shadow-custom-md"
                />
              )}
              
              {field.type === 'email' && (
                <Input
                  id={field.id}
                  type="email"
                  value={formData[field.id] || ''}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={field.required}
                  className="transition-all duration-200 focus:shadow-custom-md"
                />
              )}
              
              {field.type === 'phone' && (
                <Input
                  id={field.id}
                  type="tel"
                  value={formData[field.id] || ''}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={field.required}
                  className="transition-all duration-200 focus:shadow-custom-md"
                />
              )}
              
              {field.type === 'dropdown' && field.options && (
                <Select
                  value={formData[field.id] || ''}
                  onValueChange={(value) => handleInputChange(field.id, value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={`Select ${field.label}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options.map((option, index) => (
                      <SelectItem key={index} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              
              {field.type === 'file' && (
                <div>
                  <Input
                    id={field.id}
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUpload(field.id, file);
                    }}
                    required={field.required}
                    className="transition-all duration-200 focus:shadow-custom-md"
                  />
                  {formData[field.id] && (
                    <p className="text-sm text-success mt-1">
                      <Upload className="h-4 w-4 inline mr-1" />
                      File uploaded: {formData[field.id].name}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}

          {paymentCompleted && (
            <div className="space-y-2 p-4 bg-success/10 rounded-lg border border-success/20">
              <Label htmlFor="utr" className="text-sm font-medium text-success">
                {t('user.utrNumber')} *
              </Label>
              <Input
                id="utr"
                type="text"
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                placeholder={t('user.enterUtr')}
                required
                className="transition-all duration-200 focus:shadow-custom-md border-success/50"
              />
            </div>
          )}

          <div className="flex gap-4">
            {!paymentCompleted ? (
              <Button
                type="submit"
                className="bg-gradient-primary hover:shadow-glow transition-all duration-200"
              >
                <CreditCard className="mr-2 h-4 w-4" />
                {t('user.payment')}
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-primary hover:shadow-glow transition-all duration-200"
              >
                {isSubmitting ? (
                  <>
                    <Upload className="mr-2 h-4 w-4 animate-spin" />
                    {t('loading')}
                  </>
                ) : (
                  <>
                    <Upload className="mr-2 h-4 w-4" />
                    {t('submit')}
                  </>
                )}
              </Button>
            )}
          </div>
        </form>
      </CardContent>

      <PaymentDialog
        open={paymentDialogOpen}
        onOpenChange={setPaymentDialogOpen}
        onPaymentComplete={handlePaymentComplete}
      />
    </Card>
  );
};