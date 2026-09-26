// One source for text the wizard and the settings page both render, so the
// two views of a control can't drift apart.

// The region selects which iSolarCloud gateway host is used, and an account
// only exists on one of them. Every region is implemented server-side
// (SUNGROW_SERVERS in SungrowProtocol.ts) and carried through config, the
// router and the plugin — only the UI pins it, because the current user base
// is Australian.
//
// To make it configurable again: render a Select over SUNGROW_SERVERS' keys in
// SungrowForm/SungrowConfig and pass the chosen value instead of this constant.
// Nothing server-side needs to change.
export const DEFAULT_REGION = "australia";
