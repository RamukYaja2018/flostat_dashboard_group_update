export const AWS_REGION = "ap-south-1";
export const IDENTITY_POOL = "ap-south-1:fb6c198c-5717-40fa-a52a-4de3759a9038";
// accept either REACT_APP_IOT_ENDPOINT or older REACT_APP_MQTT_ENDPOINT (fallback)
export const IOT_ENDPOINT = "a3a6bcyydw1uzn-ats.iot.ap-south-1.amazonaws.com";


// Topics you want to auto-(re)subscribe
export const DEFAULT_TOPICS = ["pump/status"];

// Reconnect/backoff
export const BASE_RECONNECT_MS = 1000;   // min backoff
export const MAX_RECONNECT_MS  = 30000;  // max backoff
export const KEEPALIVE_SEC     = 60;

// Credential refresh cooldown to avoid thrash
export const REFRESH_COOLDOWN_MS = 60_000;