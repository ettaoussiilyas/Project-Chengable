"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CVData } from "@/types/cv";

interface CVUploadProps {
  onParsed: (data: CVData) => void;
  onSkip: () => void;
}

export default function CVUpload({ onParsed, onSkip }: CVUploadProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      setFileName(file.name);
      setIsLoading(true);
      setError(null);

      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/parse", {
          method: "POST",
          body: formData,
        });

        const result = await response.json();

        if (result.success && result.data) {
          onParsed(result.data);
        } else {
          setError(result.error || "Failed to parse CV. Please try again or fill in manually.");
        }
      } catch {
        setError("Failed to parse CV. Please try again or fill in manually.");
      } finally {
        setIsLoading(false);
      }
    },
    [onParsed]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "text/plain": [".txt"],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold md:text-3xl">Upload Your CV</h2>
        <p className="mt-2 text-muted-foreground">
          Upload an existing CV and our AI will extract your information automatically.
        </p>
      </div>

      <Card className="mx-auto max-w-xl">
        <CardContent className="p-6">
          <div
            {...getRootProps()}
            className={`cursor-pointer rounded-lg border-2 border-dashed p-12 text-center transition-colors ${
              isDragActive
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/20 hover:border-primary/50"
            }`}
          >
            <input {...getInputProps()} />

            {isLoading ? (
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <div>
                  <p className="font-medium">Parsing {fileName}...</p>
                  <p className="text-sm text-muted-foreground">
                    Our AI is extracting your information
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                {fileName ? (
                  <FileText className="h-12 w-12 text-primary" />
                ) : (
                  <Upload className="h-12 w-12 text-muted-foreground" />
                )}
                <div>
                  <p className="font-medium">
                    {isDragActive
                      ? "Drop your CV here"
                      : fileName
                      ? fileName
                      : "Drag & drop your CV here"}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    PDF, DOCX, or TXT (max 10MB)
                  </p>
                </div>
                {!fileName && (
                  <Button variant="outline" size="sm">
                    Browse Files
                  </Button>
                )}
              </div>
            )}
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="text-center">
        <p className="mb-3 text-sm text-muted-foreground">
          Don&apos;t have a CV to upload?
        </p>
        <Button variant="ghost" onClick={onSkip}>
          Fill in manually instead
        </Button>
      </div>
    </div>
  );
}
