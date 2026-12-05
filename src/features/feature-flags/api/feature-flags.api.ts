import { apiFetch } from "@/lib/api/client";

export interface PublicFeatureFlags {
    kycEnforcement: boolean;
    flags: {
        kyc_enforcement: boolean;
    };
}

export async function fetchFeatureFlags(): Promise<PublicFeatureFlags> {
    return apiFetch<PublicFeatureFlags>("/feature-flags", {
        authenticated: false,
        defaultError: "Failed to load feature flags",
    });
}
