import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useForm } from "@/contexts/FormContext";
import { Download, Clock, CheckCircle, XCircle, FileText } from "lucide-react";

export const UserSubmissions = () => {
  const { t } = useLanguage();
  const { submissions } = useForm();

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

  const handleDownload = (submission: any) => {
    if (submission.attachedFile) {
      const link = document.createElement('a');
      link.href = submission.attachedFile;
      link.download = submission.attachedFileName || 'document';
      link.click();
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          {t('user.mySubmissions')}
        </h2>
        <p className="text-muted-foreground">
          Track the status of your form submissions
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
              Submit your first form to see it here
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
                  <Badge variant={getStatusVariant(submission.status)}>
                    {t(submission.status)}
                  </Badge>
                </div>
                <CardDescription>
                  Submitted: {new Date(submission.submittedAt).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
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
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => handleDownload(submission)}
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-2"
                      >
                        <Download className="h-4 w-4" />
                        {t('download')} {submission.attachedFileName}
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};