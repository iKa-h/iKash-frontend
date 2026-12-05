import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { KycBanner } from "../KycBanner";

const mockUseUser = vi.fn();
const mockUseKycEnforcement = vi.fn();

vi.mock("@/features/user/presentation/context/UserContext", () => ({
    useUser: () => mockUseUser(),
}));

vi.mock("@/features/feature-flags", () => ({
    useKycEnforcement: () => mockUseKycEnforcement(),
}));

describe("KycBanner", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders nothing when KYC enforcement flag is disabled", () => {
        mockUseUser.mockReturnValue({
            currentUser: { userId: "u-1", kycStatus: "pending" },
        });
        mockUseKycEnforcement.mockReturnValue({ isKycEnabled: false, isLoading: false });

        const { container } = render(<KycBanner />);
        expect(container.firstChild).toBeNull();
    });

    it("renders banner when KYC enforcement is enabled and user is pending", () => {
        mockUseUser.mockReturnValue({
            currentUser: { userId: "u-1", kycStatus: "pending" },
        });
        mockUseKycEnforcement.mockReturnValue({ isKycEnabled: true, isLoading: false });

        render(<KycBanner />);
        expect(screen.getByText(/Verification Required/i)).toBeTruthy();
    });

    it("renders nothing when KYC enforcement is enabled and user is approved", () => {
        mockUseUser.mockReturnValue({
            currentUser: { userId: "u-1", kycStatus: "approved" },
        });
        mockUseKycEnforcement.mockReturnValue({ isKycEnabled: true, isLoading: false });

        const { container } = render(<KycBanner />);
        expect(container.firstChild).toBeNull();
    });
});
