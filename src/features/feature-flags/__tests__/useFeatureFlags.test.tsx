import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useKycEnforcement } from "../hooks/useFeatureFlags";
import * as api from "../api/feature-flags.api";

function Probe() {
    const { isKycEnabled } = useKycEnforcement();
    return <div data-testid="kyc-state">{String(isKycEnabled)}</div>;
}

function renderWithQueryClient(ui: React.ReactElement) {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
        },
    });
    return render(
        <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
    );
}

describe("useKycEnforcement", () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        process.env.NEXT_PUBLIC_KYC_ENABLED = "false";
    });

    it("uses backend feature flag value when available (true overrides env false)", async () => {
        vi.spyOn(api, "fetchFeatureFlags").mockResolvedValue({
            kycEnforcement: true,
            flags: { kyc_enforcement: true },
        });

        renderWithQueryClient(<Probe />);

        await waitFor(() => {
            expect(screen.getByTestId("kyc-state").textContent).toBe("true");
        });
    });

    it("falls back to env default when backend request fails", async () => {
        process.env.NEXT_PUBLIC_KYC_ENABLED = "true";
        vi.spyOn(api, "fetchFeatureFlags").mockRejectedValue(new Error("network"));

        renderWithQueryClient(<Probe />);

        await waitFor(() => {
            expect(screen.getByTestId("kyc-state").textContent).toBe("true");
        });
    });
});
