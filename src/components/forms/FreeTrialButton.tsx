"use client";

import { useCallback, useState } from "react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import FreeTrialForm from "./FreeTrialForm";

type FreeTrialButtonProps = {
  className?: string;
  variant?: "primary" | "secondary";
};

export default function FreeTrialButton({ className, variant = "primary" }: FreeTrialButtonProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <Button variant={variant} className={className} onClick={() => setOpen(true)}>
        Book Your Free Trial
      </Button>
      <Modal open={open} onClose={close} title="Book Your Free Trial">
        <FreeTrialForm />
      </Modal>
    </>
  );
}
