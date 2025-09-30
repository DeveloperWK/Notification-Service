use serde::{Deserialize, Serialize};
#[derive(Debug, Serialize, Deserialize)]
pub struct Claims {
    pub sub: String,
    pub exp: usize,
    pub status: String,
}

#[derive(Debug, Serialize, Deserialize)]
#[serde(tag = "status", content = "data")]
pub enum TokenResponse {
    TokenCreated {
        token: String,
        expires_at: u64,
    },
    TokenValid {
        status: String,
        service_name: String,
    },
    TokenInvalid,
}
