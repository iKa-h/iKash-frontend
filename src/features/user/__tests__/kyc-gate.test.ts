import { describe, it, expect, afterEach } from "vitest";
import { isKycGateEnabled } from "../kyc-gate";

describe("isKycGateEnabled", () => {
    const originalKyc = process.env.NEXT_PUBLIC_KYC_ENABLED;
    const originalNetwork = process.env.NEXT_PUBLIC_STELLAR_NETWORK;

    afterEach(() => {
        if (originalKyc === undefined) {
            delete process.env.NEXT_PUBLIC_KYC_ENABLED;
        } else {
            process.env.NEXT_PUBLIC_KYC_ENABLED = originalKyc;
        }
        if (originalNetwork === undefined) {
            delete process.env.NEXT_PUBLIC_STELLAR_NETWORK;
        } else {
            process.env.NEXT_PUBLIC_STELLAR_NETWORK = originalNetwork;
        }
    });

    it("returns false when NEXT_PUBLIC_KYC_ENABLED=false even on public network", () => {
        process.env.NEXT_PUBLIC_KYC_ENABLED = "false";
        process.env.NEXT_PUBLIC_STELLAR_NETWORK = "public";
        expect(isKycGateEnabled()).toBe(false);
    });

    it("returns true when NEXT_PUBLIC_KYC_ENABLED=true even on testnet", () => {
        process.env.NEXT_PUBLIC_KYC_ENABLED = "true";
        process.env.NEXT_PUBLIC_STELLAR_NETWORK = "testnet";
        expect(isKycGateEnabled()).toBe(true);
    });

    it("defaults to false on testnet when NEXT_PUBLIC_KYC_ENABLED is unset", () => {
        delete process.env.NEXT_PUBLIC_KYC_ENABLED;
        process.env.NEXT_PUBLIC_STELLAR_NETWORK = "TESTNET";
        expect(isKycGateEnabled()).toBe(false);
    });

    it("defaults to true outside testnet when NEXT_PUBLIC_KYC_ENABLED is unset", () => {
        delete process.env.NEXT_PUBLIC_KYC_ENABLED;
        process.env.NEXT_PUBLIC_STELLAR_NETWORK = "PUBLIC";
        expect(isKycGateEnabled()).toBe(true);
    });
});
