import type { ReactNode } from "react";
import { ProtectedAppShell } from "@/src/components/protected/protected-app-shell";
import { useAuthStore } from "@/src/stores/useAuthStore";
import ProtectedTokenVerifyer from "@/src/providers/ProtectedTokenVerifyer";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
	return <ProtectedAppShell>
		<ProtectedTokenVerifyer>
			{children}
		</ProtectedTokenVerifyer>
	</ProtectedAppShell>;
}
