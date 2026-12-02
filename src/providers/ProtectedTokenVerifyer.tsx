"use client"
import React, { useEffect } from "react";
import { useAuthStore } from "../stores/useAuthStore";
import { useVerifyToken } from "../hooks/mutations/auth.mutation";
import { useRouter } from "next/navigation";


export default function ProtectedTokenVerifyer({ children } : { children :  React.ReactNode }) {
    const accessToken = useAuthStore((state) => state.accessToken);
    const verifyTokenMutation = useVerifyToken();
    const router = useRouter()
    const isVerified = async () => {
        try {
            if(! accessToken) return null;
            const response = await verifyTokenMutation.mutateAsync(accessToken);
            if(! response) {
                router.replace('login')
            }
        } catch (error) {
            router.replace('login')
        }
    }
    
    useEffect(() => {
        isVerified()
    }, [accessToken]);

    if(verifyTokenMutation.isError) return null;
    
    return children;
}