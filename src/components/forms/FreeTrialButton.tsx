"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

// The form pulls in react-hook-form and DOMPurify, so it loads only when the modal opens.
const FreeTrialForm = dynamic(() => import("./FreeTrialForm"), {
  ssr: false,
  loading: () => <p className="text-neutral-mediumGray">Loading form...</p>,
});

type FreeTrialButtonProps = {
  className?: string;
  variant?: "primary" | "secondary";
  label?: string;
};

export default function FreeTrialButton({ className, variant = "primary", label = "Book Your Free Trial" }: FreeTrialButtonProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <Button variant={variant} className={className} onClick={() => setOpen(true)}>
        {label}
      </Button>
      <Modal open={open} onClose={close} title="Book Your Free Trial">
        <FreeTrialForm />
      </Modal>
    </>
  );
}
