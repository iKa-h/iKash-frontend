"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";
import { isKycGateEnabled } from "@/features/user/kyc-gate";
import { fetchFeatureFlags, type PublicFeatureFlags } from "../api/feature-flags.api";

const FEATURE_FLAGS_STALE_TIME_MS = 30 * 1000;

export function useFeatureFlags() {
    return useQuery<PublicFeatureFlags>({
        queryKey: queryKeys.featureFlags.all,
        queryFn: fetchFeatureFlags,
        staleTime: FEATURE_FLAGS_STALE_TIME_MS,
        gcTime: 5 * 60 * 1000,
        retry: 1,
    });
}

export function useKycEnforcement(): {
    isKycEnabled: boolean;
    isLoading: boolean;
} {
    const { data, isLoading } = useFeatureFlags();
    const isKycEnabled =
        data?.kycEnforcement ??
        data?.flags?.kyc_enforcement ??
        isKycGateEnabled();

    return { isKycEnabled, isLoading };
}
