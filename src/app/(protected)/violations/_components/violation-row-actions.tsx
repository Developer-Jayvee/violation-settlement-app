"use client";

import { CreditCard, EllipsisVertical, Eye } from "lucide-react";
import type { ViolationModelData } from "@/src/types/models/violation-model.type";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/src/components/ui/popover";

interface ViolationRowActionsProps {
  violation: ViolationModelData;
  onPay: (violation: ViolationModelData) => void;
  onViewDetails: (violation: ViolationModelData) => void;
}

export default function ViolationRowActions({
  violation,
  onPay,
  onViewDetails,
}: ViolationRowActionsProps) {
    
  return (
    <Popover>
      <PopoverTrigger
        aria-label={`Actions for ${violation.type} violation`}
        className="inline-flex size-8 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <EllipsisVertical aria-hidden="true" size={18} />
      </PopoverTrigger>
      <PopoverContent>
        {!violation.is_paid && (
          <PopoverClose
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-700"
            onClick={() => onPay(violation)}
          >
            <CreditCard aria-hidden="true" size={16} />
            Pay
          </PopoverClose>
        )}

        <PopoverClose
          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-700"
          onClick={() => onViewDetails(violation)}
        >
          <Eye aria-hidden="true" size={16} />
          View Details
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
