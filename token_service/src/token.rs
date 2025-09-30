use crate::error::AppError;
use crate::models::{Claims, TokenResponse};
use jsonwebtoken::errors::ErrorKind;
use jsonwebtoken::{Algorithm, DecodingKey, EncodingKey, Header, Validation, decode, encode};
use std::time::{SystemTime, UNIX_EPOCH};

pub fn create_token(service: &str, ttl_secs: u64, secret: &str) -> Result<TokenResponse, AppError> {
    if service.trim().is_empty() {
        return Err(AppError::InvalidInput(
            "Service name cannot be empty".into(),
        ));
    }
    if ttl_secs == 0 || ttl_secs > 86_400 {
        return Err(AppError::InvalidInput(
            "TTL must be between 1 and 86,400 seconds".into(),
        ));
    }
    log::info!("Creating token for service: {}", service);
    let now = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_err(|e| AppError::TimeError(e.to_string()))?
        .as_secs();
    let exp = now + ttl_secs;
    let claims = Claims {
        sub: service.to_string(),
        exp: exp as usize,
        status: ("Created").to_string(),
    };
    let token = encode(
        &Header::default(),
        &claims,
        &EncodingKey::from_secret(secret.as_bytes()),
    )
    .map_err(AppError::TokenEncode)?;
    Ok(TokenResponse::TokenCreated {
        token,
        expires_at: exp,
    })
}
pub fn validate_token(token: &str, secret: &str) -> Result<TokenResponse, AppError> {
    let validation = Validation::new(Algorithm::HS256);
    match decode::<Claims>(
        token,
        &DecodingKey::from_secret(secret.as_bytes()),
        &validation,
    ) {
        Ok(data) => Ok(TokenResponse::TokenValid {
            status: ("Valid").to_string(),
            service_name: data.claims.sub,
        }),
        Err(err) => {
            log::warn!("Failed token validation attempt: {:?}", err);
            match err.kind() {
                ErrorKind::ExpiredSignature => Err(AppError::TokenExpired),
                ErrorKind::InvalidToken | ErrorKind::InvalidSignature => {
                    Err(AppError::TokenInvalid)
                }
                _ => Err(AppError::TokenDecode(err)),
            }
        }
    }
}
