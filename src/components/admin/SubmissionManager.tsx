import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { useForm, FormSubmission } from "@/contexts/FormContext";
import { useToast } from "@/hooks/use-toast";
import { Clock, CheckCircle, XCircle, FileText, Upload, Trash2, Edit3 } from "lucide-react";

export const SubmissionManager = () => {
  const { t } = useLanguage();
  const { submissions, updateSubmission, deleteSubmission } = useForm();
  const { toast } = useToast();
  
  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmission | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Clock className="h-4 w-4 text-warning" />;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'success':
        return 'default';
      case 'rejected':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const handleEditSubmission = (submission: FormSubmission) => {
    setSelectedSubmission(submission);
    setNewStatus(submission.status);
    setRejectionReason(submission.rejectionReason || '');
    setDialogOpen(true);
  };

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
  };

  const handleUpdateSubmission = async () => {
    if (!selectedSubmission) return;

    const updates: Partial<FormSubmission> = {
      status: newStatus as FormSubmission['status']
    };

    if (newStatus === 'rejected' && rejectionReason.trim()) {
      updates.rejectionReason = rejectionReason.trim();
    }

    if (newStatus === 'success' && uploadedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        updates.attachedFile = e.target?.result as string;
        updates.attachedFileName = uploadedFile.name;
        
        updateSubmission(selectedSubmission.id, updates);
        
        toast({
          title: 'Success',
          description: 'Submission updated successfully'
        });
        
        handleCloseDialog();
      };
      reader.readAsDataURL(uploadedFile);
    } else {
      updateSubmission(selectedSubmission.id, updates);
      
      toast({
        title: 'Success',
        description: 'Submission updated successfully'
      });
      
      handleCloseDialog();
    }
  };

  const handleDeleteSubmission = (submissionId: string) => {
    deleteSubmission(submissionId);
    toast({
      title: 'Success',
      description: 'Submission deleted successfully'
    });
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedSubmission(null);
    setNewStatus('');
    setRejectionReason('');
    setUploadedFile(null);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
          {t('admin.submissions')}
        </h2>
        <p className="text-muted-foreground">
          Manage and update form submissions
        </p>
      </div>

      {submissions.length === 0 ? (
        <Card className="shadow-custom-lg bg-gradient-card border-0">
          <CardContent className="p-8 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-muted-foreground mb-2">
              No submissions yet
            </h3>
            <p className="text-sm text-muted-foreground">
              Submissions will appear here once users submit forms
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {submissions.map((submission) => (
            <Card key={submission.id} className="shadow-custom-md bg-gradient-card border-0">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    {getStatusIcon(submission.status)}
                    Submission #{submission.id}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant={getStatusVariant(submission.status)}>
                      {submission.status.toUpperCase()}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditSubmission(submission)}
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteSubmission(submission.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardDescription>
                  Submitted: {new Date(submission.submittedAt).toLocaleString()}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {Object.entries(submission.data).map(([key, value]) => (
                      <div key={key}>
                        <span className="font-medium text-muted-foreground">
                          Field {key}:
                        </span>
                        <span className="ml-2">
                          {typeof value === 'object' && value?.name 
                            ? value.name 
                            : String(value)
                          }
                        </span>
                      </div>
                    ))}
                  </div>

                  {submission.utrNumber && (
                    <div className="p-3 bg-success/10 rounded-lg border border-success/20">
                      <span className="text-sm font-medium text-success">
                        UTR Number: {submission.utrNumber}
                      </span>
                    </div>
                  )}

                  {submission.status === 'rejected' && submission.rejectionReason && (
                    <div className="p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                      <span className="text-sm font-medium text-destructive block mb-1">
                        Rejection Reason:
                      </span>
                      <span className="text-sm text-destructive">
                        {submission.rejectionReason}
                      </span>
                    </div>
                  )}

                  {submission.status === 'success' && submission.attachedFile && (
                    <div className="p-3 bg-success/10 rounded-lg border border-success/20">
                      <span className="text-sm font-medium text-success">
                        Attached File: {submission.attachedFileName}
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Submission Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Update Submission</DialogTitle>
            <DialogDescription>
              Update the status and details of this submission
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {newStatus === 'rejected' && (
              <div className="space-y-2">
                <Label htmlFor="reason">Rejection Reason</Label>
                <Textarea
                  id="reason"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Enter reason for rejection"
                  rows={3}
                />
              </div>
            )}

            {newStatus === 'success' && (
              <div className="space-y-2">
                <Label htmlFor="file">Attach File (Optional)</Label>
                <Input
                  id="file"
                  type="file"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />
                {uploadedFile && (
                  <p className="text-sm text-success">
                    <Upload className="h-4 w-4 inline mr-1" />
                    File selected: {uploadedFile.name}
                  </p>
                )}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={handleCloseDialog}>
              Cancel
            </Button>
            <Button
              onClick={handleUpdateSubmission}
              className="bg-gradient-primary hover:shadow-glow transition-all duration-200"
            >
              Update Submission
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};