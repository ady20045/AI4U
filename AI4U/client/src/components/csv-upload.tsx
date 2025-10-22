import { useState, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Upload, 
  FileUp, 
  X, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  Database
} from "lucide-react";
import Papa from "papaparse";

interface CSVUploadProps {
  sessionId: string;
  onClose: () => void;
  onUploadSuccess: () => void;
}

interface ParsedCSV {
  data: any[];
  headers: string[];
  rowCount: number;
  columnCount: number;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_ROWS = 100000;

export function CSVUpload({ sessionId, onClose, onUploadSuccess }: CSVUploadProps) {
  const { toast } = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<ParsedCSV | null>(null);
  const [error, setError] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      setUploadProgress(0);
      
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90));
      }, 200);

      try {
        const response = await fetch("/api/upload/csv", {
          method: "POST",
          body: formData,
        });

        clearInterval(progressInterval);
        setUploadProgress(100);

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Upload failed");
        }

        return await response.json();
      } catch (error) {
        clearInterval(progressInterval);
        setUploadProgress(0);
        throw error;
      }
    },
    onSuccess: () => {
      toast({
        title: "Upload successful",
        description: "Your CSV file has been processed and is ready for analysis",
      });
      onUploadSuccess();
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      setError(error.message);
      toast({
        title: "Upload failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const validateCSV = useCallback((csvData: any[], headers: string[]): string | null => {
    // Check row count
    if (csvData.length > MAX_ROWS) {
      return `File exceeds maximum row limit of ${MAX_ROWS.toLocaleString()} rows`;
    }

    // Validate headers - alphanumeric and underscores only
    const headerPattern = /^[a-zA-Z0-9_\s]+$/;
    for (const header of headers) {
      if (!headerPattern.test(header)) {
        return `Invalid column header "${header}". Only letters, numbers, spaces, and underscores are allowed.`;
      }
    }

    // For large files, rely on backend validation to avoid freezing UI
    // Only do basic client-side validation for quick feedback
    if (csvData.length > 1000) {
      return null; // Backend will handle comprehensive validation
    }

    // Check for SQL injection patterns in data
    const sqlPatterns = [
      /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION|TRUNCATE)\b)/gi,
      /(--|;|\/\*|\*\/|xp_|sp_)/gi,
    ];

    // Check for XSS patterns
    const xssPatterns = [
      /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
      /javascript:/gi,
      /on\w+\s*=/gi,
      /<iframe/gi,
      /<object/gi,
    ];

    // Command injection patterns
    const commandPatterns = [
      /(\||&|;|\$\(|\`)/g,
    ];

    // For smaller files, validate all rows client-side for instant feedback
    for (let i = 0; i < csvData.length; i++) {
      const row = csvData[i];
      for (const key in row) {
        const value = String(row[key] || "");
        
        // Check SQL patterns
        for (const pattern of sqlPatterns) {
          if (pattern.test(value)) {
            return `Potential SQL injection detected in row ${i + 1}. Please check your data.`;
          }
        }

        // Check XSS patterns
        for (const pattern of xssPatterns) {
          if (pattern.test(value)) {
            return `Potential script injection detected in row ${i + 1}. Please check your data.`;
          }
        }

        // Check command injection
        for (const pattern of commandPatterns) {
          if (pattern.test(value)) {
            return `Potential command injection detected in row ${i + 1}. Please check your data.`;
          }
        }
      }
    }

    return null;
  }, []);

  const handleFileSelect = useCallback((selectedFile: File) => {
    setError("");
    setParsedData(null);

    // Validate file type
    if (!selectedFile.name.endsWith('.csv')) {
      setError("Please upload a CSV file");
      return;
    }

    // Validate file size
    if (selectedFile.size > MAX_FILE_SIZE) {
      setError(`File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`);
      return;
    }

    setFile(selectedFile);

    // Parse CSV
    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          setError(`CSV parsing error: ${results.errors[0].message}`);
          return;
        }

        const headers = results.meta.fields || [];
        const data = results.data;

        // Validate CSV
        const validationError = validateCSV(data, headers);
        if (validationError) {
          setError(validationError);
          return;
        }

        setParsedData({
          data,
          headers,
          rowCount: data.length,
          columnCount: headers.length,
        });
      },
      error: (error) => {
        setError(`Failed to parse CSV: ${error.message}`);
      },
    });
  }, [validateCSV]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleUpload = () => {
    if (!file || !parsedData) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("sessionId", sessionId);
    formData.append("rowCount", parsedData.rowCount.toString());
    formData.append("columnCount", parsedData.columnCount.toString());

    uploadMutation.mutate(formData);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Upload CSV File</DialogTitle>
          <DialogDescription>
            Upload your data file for AI-powered analysis (Max 10MB, 100K rows)
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Drop Zone */}
          {!parsedData && (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`
                border-2 border-dashed rounded-xl p-12 text-center transition-colors cursor-pointer
                ${isDragging 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
                }
              `}
              onClick={() => document.getElementById('file-input')?.click()}
              data-testid="csv-drop-zone"
            >
              <FileUp className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg font-medium mb-2">
                Drop your CSV file here
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                or click to browse
              </p>
              <Button variant="outline" type="button" data-testid="button-browse-file">
                Browse Files
              </Button>
              <input
                id="file-input"
                type="file"
                accept=".csv"
                onChange={(e) => {
                  const selectedFile = e.target.files?.[0];
                  if (selectedFile) handleFileSelect(selectedFile);
                }}
                className="hidden"
              />
            </div>
          )}

          {/* Error Alert */}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* File Preview */}
          {parsedData && file && (
            <div className="space-y-4">
              <Alert>
                <CheckCircle2 className="h-4 w-4 text-chart-3" />
                <AlertDescription className="text-chart-3">
                  CSV file validated successfully!
                </AlertDescription>
              </Alert>

              <div className="bg-muted rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary" />
                  <div className="flex-1">
                    <p className="font-medium" data-testid="text-filename">
                      {file.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setFile(null);
                      setParsedData(null);
                      setError("");
                    }}
                    data-testid="button-remove-file"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Rows:</span>
                    <span className="font-medium" data-testid="text-row-count">
                      {parsedData.rowCount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Columns:</span>
                    <span className="font-medium" data-testid="text-column-count">
                      {parsedData.columnCount}
                    </span>
                  </div>
                </div>
              </div>

              {/* Preview Table */}
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-muted px-4 py-2 font-medium text-sm">
                  Preview (First 5 rows)
                </div>
                <div className="overflow-x-auto max-h-64">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50 sticky top-0">
                      <tr>
                        {parsedData.headers.map((header, i) => (
                          <th key={i} className="px-3 py-2 text-left font-medium">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="font-mono text-xs">
                      {parsedData.data.slice(0, 5).map((row, i) => (
                        <tr key={i} className="border-t">
                          {parsedData.headers.map((header, j) => (
                            <td key={j} className="px-3 py-2 max-w-xs truncate">
                              {row[header]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Upload Progress */}
          {uploadMutation.isPending && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={uploadMutation.isPending}
              data-testid="button-cancel-upload"
            >
              Cancel
            </Button>
            {parsedData && (
              <Button
                onClick={handleUpload}
                disabled={uploadMutation.isPending}
                data-testid="button-confirm-upload"
                className="gap-2"
              >
                <Upload className="w-4 h-4" />
                Upload & Analyze
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
