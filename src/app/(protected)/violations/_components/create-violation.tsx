"use client";

import { Button } from "@/src/components/ui/button";
import { useGlobalDialog } from "@/src/providers/GlobalDialogProvider";
import { Plus } from "lucide-react";
import ViolationCreationForm from "./violation-creation-form";

export default function CreateViolation() {
    const { openDialog } = useGlobalDialog()
  return (
    <Button
        onClick={() => 
            openDialog({
                title:' Create Violation',
                description: "Enter the violation details",
                content: <ViolationCreationForm onSubmit={() => {}}/>
            })
        }
      className="h-10 gap-2 bg-blue-700 px-4 text-white hover:bg-blue-800"
      type="button"
    >
      <Plus aria-hidden="true" size={16} />
      Create violation
    </Button>
  );
}
