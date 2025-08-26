import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAdmin } from "@/contexts/AdminContext";
import { useForm } from "@/contexts/FormContext";
import { useToast } from "@/hooks/use-toast";
import { Settings, CreditCard, Palette } from "lucide-react";

export const AdminSettings = () => {
  const { t } = useLanguage();
  const { adminUser, updateCredentials } = useAdmin();
  const { upiSettings, updateUpiSettings } = useForm();
  const { toast } = useToast();
  
  const [newUserId, setNewUserId] = useState(adminUser.userId);
  const [newPassword, setNewPassword] = useState(adminUser.password);
  const [upiId, setUpiId] = useState(upiSettings.upiId);
  const [upiName, setUpiName] = useState(upiSettings.name);
  const [amount, setAmount] = useState(upiSettings.amount.toString());

  const handleUpdateCredentials = () => {
    updateCredentials(newUserId, newPassword);
    toast({
      title: t('msg.settingsSaved'),
      description: 'Admin credentials updated'
    });
  };

  const handleUpdateUpiSettings = () => {
    updateUpiSettings({
      upiId,
      name: upiName,
      amount: parseInt(amount) || 100
    });
    toast({
      title: t('msg.settingsSaved'),
      description: 'UPI settings updated'
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="shadow-custom-lg bg-gradient-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-6 w-6 text-primary" />
            Admin Credentials
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="userId">{t('admin.userId')}</Label>
            <Input
              id="userId"
              value={newUserId}
              onChange={(e) => setNewUserId(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{t('admin.password')}</Label>
            <Input
              id="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <Button onClick={handleUpdateCredentials} className="bg-gradient-primary">
            {t('save')}
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-custom-lg bg-gradient-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-accent" />
            {t('admin.upiSettings')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="upiId">{t('payment.upiId')}</Label>
            <Input
              id="upiId"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="upiName">Name</Label>
            <Input
              id="upiName"
              value={upiName}
              onChange={(e) => setUpiName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="amount">{t('payment.amount')} (₹)</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <Button onClick={handleUpdateUpiSettings} className="bg-gradient-primary">
            {t('save')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};