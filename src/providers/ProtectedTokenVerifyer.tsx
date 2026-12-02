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
            if(accessToken === null ) router.replace('login')
            const response = await verifyTokenMutation.mutateAsync(accessToken);
            if(! response) {
                router.replace('login')
            }
        } catch (error) {
            router.replace('login')
        }
    }
    
    useEffect(() => {
        if(accessToken) {
            isVerified()
        }
    }, [accessToken]);


    if(verifyTokenMutation.isError) return null;
    if(accessToken === undefined) return null;
    return children;
}