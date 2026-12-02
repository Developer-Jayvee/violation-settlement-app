"use client";

import {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useState,
	type ReactNode,
} from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/src/components/ui/dialog";

export interface GlobalDialogOptions {
	title: string;
	description?: string;
	content: ReactNode;
}

interface GlobalDialogContextValue {
	openDialog: (options: GlobalDialogOptions) => void;
	closeDialog: () => void;
}

const GlobalDialogContext = createContext<GlobalDialogContextValue | null>(null);

export function useGlobalDialog() {
	const context = useContext(GlobalDialogContext);
	if (context === null) {
		throw new Error("useGlobalDialog must be used within a GlobalDialogProvider.");
	}
	return context;
}

export function GlobalDialogProvider({ children }: { children: ReactNode }) {
	const [dialog, setDialog] = useState<GlobalDialogOptions | null>(null);

	const openDialog = useCallback((options: GlobalDialogOptions) => {
		setDialog(options);
	}, []);
	const closeDialog = useCallback(() => {
		setDialog(null);
	}, []);
	const handleOpenChange = useCallback((open: boolean) => {
		if (!open) closeDialog();
	}, [closeDialog]);
	const contextValue = useMemo(() => ({ openDialog, closeDialog }), [openDialog, closeDialog]);

	return (
		<GlobalDialogContext.Provider value={contextValue}>
			{children}
			<Dialog onOpenChange={handleOpenChange} open={dialog !== null}>
				<DialogContent>
					{dialog && (
						<>
							<DialogHeader>
								<DialogTitle>{dialog.title}</DialogTitle>
								{dialog.description && <DialogDescription>{dialog.description}</DialogDescription>}
							</DialogHeader>
							{dialog.content}
						</>
					)}
				</DialogContent>
			</Dialog>
		</GlobalDialogContext.Provider>
	);
}