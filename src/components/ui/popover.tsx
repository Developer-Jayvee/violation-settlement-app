"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import type * as React from "react";
import { cn } from "@/src/lib/utils";

const Popover = PopoverPrimitive.Root;
const PopoverTrigger = PopoverPrimitive.Trigger;
const PopoverPortal = PopoverPrimitive.Portal;
const PopoverPositioner = PopoverPrimitive.Positioner;
const PopoverClose = PopoverPrimitive.Close;

function PopoverContent({
	className,
	align = "end",
	sideOffset = 6,
	...props
}: React.ComponentProps<typeof PopoverPrimitive.Popup> & {
	align?: "start" | "center" | "end";
	sideOffset?: number;
}) {
	return (
		<PopoverPrimitive.Portal>
			<PopoverPrimitive.Positioner align={align} sideOffset={sideOffset}>
				<PopoverPrimitive.Popup
					className={cn(
						"z-50 min-w-44 rounded-lg border border-slate-200 bg-white p-1.5 text-slate-900 shadow-lg outline-none",
						className,
					)}
					{...props}
				/>
			</PopoverPrimitive.Positioner>
		</PopoverPrimitive.Portal>
	);
}

export {
	Popover,
	PopoverClose,
	PopoverContent,
	PopoverPortal,
	PopoverPositioner,
	PopoverTrigger,
};
