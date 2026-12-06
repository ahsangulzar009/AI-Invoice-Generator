"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { invoiceApi } from "@/lib/invoiceApiCall";

type Props = {
  ids: string[];
  label?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted?: () => void;
};

const DeleteInvoiceDialog = ({
  ids,
  label,
  open,
  onOpenChange,
  onDeleted,
}: Props) => {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (ids.length === 0) return;

    setDeleting(true);
    const { data } = await invoiceApi.deleteInvoice({ ids });
    setDeleting(false);

    if (!data || !data.success) {
      toast.error(data?.message ?? "Failed to delete invoice");
      return;
    }

    toast.success(data.message);
    onDeleted?.();
    onOpenChange(false);
    router.refresh();
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive">
            <AlertTriangle />
          </AlertDialogMedia>

          <AlertDialogTitle>
            {ids.length > 1 ? `Delete ${ids.length} invoices?` : "Delete invoice?"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {label ? (
              <>
                <span className="font-bold text-foreground">
                  &quot;{label}&quot;
                </span>{" "}
                will be permanently deleted. This action cannot be undone.
              </>
            ) : (
              "The selected invoice will be permanently deleted. This action cannot be undone."
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel className="cursor-pointer" disabled={deleting}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            className="cursor-pointer"
            disabled={deleting}
            onClick={handleDelete}
          >
            {deleting ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteInvoiceDialog;
