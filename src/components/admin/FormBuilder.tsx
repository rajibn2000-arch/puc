import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
import { useForm, FormField } from "@/contexts/FormContext";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Edit3, Eye } from "lucide-react";

export const FormBuilder = () => {
  const { t } = useLanguage();
  const { formFields, addFormField, removeFormField, updateFormField } = useForm();
  const { toast } = useToast();
  
  const [newField, setNewField] = useState<Omit<FormField, 'id'>>({
    type: 'text',
    label: '',
    required: false,
    options: []
  });
  
  const [editingField, setEditingField] = useState<string | null>(null);
  const [optionsText, setOptionsText] = useState('');

  const handleAddField = () => {
    if (!newField.label.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Field label is required',
        variant: 'destructive'
      });
      return;
    }

    const fieldToAdd = { ...newField };
    if (fieldToAdd.type === 'dropdown') {
      fieldToAdd.options = optionsText.split('\n').filter(opt => opt.trim());
    }

    addFormField(fieldToAdd);
    
    // Reset form
    setNewField({
      type: 'text',
      label: '',
      required: false,
      options: []
    });
    setOptionsText('');

    toast({
      title: 'Success',
      description: 'Field added successfully'
    });
  };

  const handleEditField = (field: FormField) => {
    setEditingField(field.id);
    setNewField({
      type: field.type,
      label: field.label,
      required: field.required,
      options: field.options || []
    });
    setOptionsText((field.options || []).join('\n'));
  };

  const handleUpdateField = () => {
    if (!newField.label.trim() || !editingField) return;

    const fieldToUpdate = { ...newField };
    if (fieldToUpdate.type === 'dropdown') {
      fieldToUpdate.options = optionsText.split('\n').filter(opt => opt.trim());
    }

    updateFormField(editingField, fieldToUpdate);
    
    // Reset form
    setEditingField(null);
    setNewField({
      type: 'text',
      label: '',
      required: false,
      options: []
    });
    setOptionsText('');

    toast({
      title: 'Success',
      description: 'Field updated successfully'
    });
  };

  const handleCancelEdit = () => {
    setEditingField(null);
    setNewField({
      type: 'text',
      label: '',
      required: false,
      options: []
    });
    setOptionsText('');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Form Builder */}
      <Card className="shadow-custom-lg bg-gradient-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-6 w-6 text-primary" />
            {editingField ? 'Edit Field' : t('form.addField')}
          </CardTitle>
          <CardDescription>
            {editingField ? 'Update the form field' : 'Create new form fields for users to fill'}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fieldType">{t('form.fieldType')}</Label>
            <Select
              value={newField.type}
              onValueChange={(value: FormField['type']) => 
                setNewField(prev => ({ ...prev, type: value }))
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="text">{t('form.text')}</SelectItem>
                <SelectItem value="email">{t('form.email')}</SelectItem>
                <SelectItem value="phone">{t('form.phone')}</SelectItem>
                <SelectItem value="dropdown">{t('form.dropdown')}</SelectItem>
                <SelectItem value="file">{t('form.file')}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fieldLabel">{t('form.fieldLabel')}</Label>
            <Input
              id="fieldLabel"
              value={newField.label}
              onChange={(e) => setNewField(prev => ({ ...prev, label: e.target.value }))}
              placeholder="Enter field label"
              className="transition-all duration-200 focus:shadow-custom-md"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="fieldRequired"
              checked={newField.required}
              onCheckedChange={(checked) => 
                setNewField(prev => ({ ...prev, required: !!checked }))
              }
            />
            <Label htmlFor="fieldRequired">{t('form.fieldRequired')}</Label>
          </div>

          {newField.type === 'dropdown' && (
            <div className="space-y-2">
              <Label htmlFor="fieldOptions">{t('form.fieldOptions')}</Label>
              <Textarea
                id="fieldOptions"
                value={optionsText}
                onChange={(e) => setOptionsText(e.target.value)}
                placeholder="Enter each option on a new line"
                rows={4}
                className="transition-all duration-200 focus:shadow-custom-md"
              />
            </div>
          )}

          <div className="flex gap-2">
            {editingField ? (
              <>
                <Button
                  onClick={handleUpdateField}
                  className="bg-gradient-primary hover:shadow-glow transition-all duration-200"
                >
                  <Edit3 className="mr-2 h-4 w-4" />
                  Update Field
                </Button>
                <Button
                  variant="outline"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </Button>
              </>
            ) : (
              <Button
                onClick={handleAddField}
                className="bg-gradient-primary hover:shadow-glow transition-all duration-200"
              >
                <Plus className="mr-2 h-4 w-4" />
                {t('form.addField')}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Form Preview */}
      <Card className="shadow-custom-lg bg-gradient-card border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-6 w-6 text-accent" />
            {t('form.preview')}
          </CardTitle>
          <CardDescription>
            Current form fields that users will see
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          {formFields.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No form fields yet. Add some fields to see the preview.
            </div>
          ) : (
            <div className="space-y-4">
              {formFields.map((field, index) => (
                <div key={field.id} className="border rounded-lg p-4 bg-background/50">
                  <div className="flex items-center justify-between mb-2">
                    <Label className="text-sm font-medium">
                      {field.label}
                      {field.required && <span className="text-destructive ml-1">*</span>}
                    </Label>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditField(field)}
                        className="h-8 w-8 p-0"
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFormField(field.id)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  {field.type === 'dropdown' && field.options ? (
                    <Select disabled>
                      <SelectTrigger>
                        <SelectValue placeholder={`Select ${field.label}`} />
                      </SelectTrigger>
                    </Select>
                  ) : (
                    <Input
                      type={field.type === 'phone' ? 'tel' : field.type}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                      disabled
                    />
                  )}
                  
                  {field.options && field.options.length > 0 && (
                    <div className="mt-2 text-xs text-muted-foreground">
                      Options: {field.options.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};