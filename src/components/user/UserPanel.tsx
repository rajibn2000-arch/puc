import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";
import { UserForm } from './UserForm';
import { UserSubmissions } from './UserSubmissions';
import { FileText, List, CreditCard, User } from "lucide-react";

export const UserPanel = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('form');

  return (
    <div className="min-h-screen bg-gradient-card p-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 w-20 h-20 bg-accent rounded-full flex items-center justify-center shadow-glow">
            <User className="h-10 w-10 text-accent-foreground" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            {t('user.panel')}
          </h1>
          <p className="text-muted-foreground">
            Fill out forms and track your submissions
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="form" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              {t('user.form')}
            </TabsTrigger>
            <TabsTrigger value="submissions" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              {t('user.mySubmissions')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="form">
            <UserForm />
          </TabsContent>

          <TabsContent value="submissions">
            <UserSubmissions />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};