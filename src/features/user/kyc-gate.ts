export function isKycGateEnabled(): boolean {
  const explicit = process.env.NEXT_PUBLIC_KYC_ENABLED;
  if (explicit !== undefined && explicit !== "") {
    const normalized = explicit.trim().toLowerCase();
    if (["true", "1", "yes", "on"].includes(normalized)) return true;
    if (["false", "0", "no", "off"].includes(normalized)) return false;
  }

  const network = (process.env.NEXT_PUBLIC_STELLAR_NETWORK ?? "testnet").toLowerCase();
  // Safe default: enforce outside testnet, do not enforce on testnet unless explicitly enabled.
  return network !== "testnet";
}
