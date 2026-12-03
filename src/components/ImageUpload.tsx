"use client";

import { useEffect, useRef, useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import type { CreateBusinessProfileSchema } from "@/validators/businessProfile.validator";

type Props = {
  name: "logoUrl" | "stampUrl" | "signatureUrl";
  label: string;
  title?: string;
  hint: string;
  serverUrl: string | null;
};

const ImageUpload = ({ name, label, title, hint, serverUrl }: Props) => {
  const { setValue, watch, formState } =
    useFormContext<CreateBusinessProfileSchema>();
  const inputRef = useRef<HTMLInputElement>(null);

  const file = watch(name);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!(file instanceof File)) {
      setObjectUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setObjectUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const preview = objectUrl ?? serverUrl;

  const pick = (f: File | null) =>
    setValue(name, f, { shouldValidate: true, shouldDirty: true });

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">{label}</h3>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          pick(e.target.files?.[0] ?? null);
          e.target.value = ""; 
        }}
      />

      {preview ? (
        <div className="space-y-3 rounded-2xl border-2 border-dashed p-4">
          <img
            src={preview}
            alt={label}
            className="h-36 w-full object-contain"
          />
          <div className="flex justify-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => inputRef.current?.click()}
            >
              <Upload />
              Change
            </Button>
            {file instanceof File && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => pick(null)}
              >
                <Trash2 />
                Remove
              </Button>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-48 w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50/50 transition hover:bg-gray-50"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-500">
            <Upload className="h-6 w-6" />
          </span>
          <span className="text-sm font-medium">
            {title ?? `Upload ${label}`}
          </span>
          <span className="text-xs text-muted-foreground">{hint}</span>
        </button>
      )}

      <FieldError errors={[formState.errors[name]]} />
    </div>
  );
};

export default ImageUpload;