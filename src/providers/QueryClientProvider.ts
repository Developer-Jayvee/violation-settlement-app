"use client";

import { createElement, useState, type ReactNode } from "react";
import {
	QueryClient,
	QueryClientProvider as TanstackQueryClientProvider,
} from "@tanstack/react-query";

export function QueryClientProvider({ children }: { children: ReactNode }) {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						refetchOnWindowFocus: false,
						retry: 1,
						staleTime: 60_000,
					},
				},
			}),
	);

	return createElement(TanstackQueryClientProvider, { client: queryClient }, children);
}
