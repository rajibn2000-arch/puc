import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useForm } from "@/contexts/FormContext";
import { QrCode, CreditCard, CheckCircle } from "lucide-react";

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPaymentComplete: () => void;
}

export const PaymentDialog = ({ open, onOpenChange, onPaymentComplete }: PaymentDialogProps) => {
  const { t } = useLanguage();
  const { upiSettings } = useForm();
  const [utrNumber, setUtrNumber] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const generateQRCode = () => {
    // Simple UPI URL format
    const upiUrl = `upi://pay?pa=${upiSettings.upiId}&pn=${upiSettings.name}&am=${upiSettings.amount}&cu=INR`;
    
    // Generate QR code URL using a free service
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUrl)}`;
    
    return qrUrl;
  };

  const handlePaymentConfirm = async () => {
    if (!utrNumber.trim()) return;
    
    setIsVerifying(true);
    
    // Simulate payment verification
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onPaymentComplete();
    setUtrNumber('');
    setIsVerifying(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            {t('user.payment')}
          </DialogTitle>
          <DialogDescription>
            {t('payment.instruction')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Card className="bg-gradient-card border border-primary/20">
            <CardContent className="p-4 text-center">
              <div className="mb-4">
                <img
                  src={generateQRCode()}
                  alt="UPI QR Code"
                  className="mx-auto w-48 h-48 border-2 border-primary/20 rounded-lg"
                />
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">{t('payment.upiId')}:</span>
                  <span className="text-primary">{upiSettings.upiId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">{t('payment.amount')}:</span>
                  <span className="text-success">₹{upiSettings.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Name:</span>
                  <span>{upiSettings.name}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <Label htmlFor="utr" className="text-sm font-medium">
              {t('user.utrNumber')} *
            </Label>
            <Input
              id="utr"
              type="text"
              value={utrNumber}
              onChange={(e) => setUtrNumber(e.target.value)}
              placeholder={t('user.enterUtr')}
              className="transition-all duration-200 focus:shadow-custom-md"
            />
            <p className="text-xs text-muted-foreground">
              Enter the 12-digit UTR number from your payment confirmation
            </p>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            {t('cancel')}
          </Button>
          <Button
            onClick={handlePaymentConfirm}
            disabled={!utrNumber.trim() || isVerifying}
            className="bg-gradient-primary hover:shadow-glow transition-all duration-200"
          >
            {isVerifying ? (
              <>
                <QrCode className="mr-2 h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <CheckCircle className="mr-2 h-4 w-4" />
                {t('user.paymentComplete')}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};