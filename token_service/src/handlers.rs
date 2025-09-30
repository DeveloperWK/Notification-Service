use crate::error::AppError;
use crate::token::{create_token, validate_token};
use actix_web::{HttpResponse, Responder, post, web};
use serde::Deserialize;
use std::env;

#[derive(Debug, Deserialize)]
pub struct CreateTokenRequest {
    pub service: String,
    pub ttl_secs: u64,
}
#[post("/create_token")]
pub async fn create_token_endpoint(
    body: web::Json<CreateTokenRequest>,
) -> Result<impl Responder, AppError> {
    let secret = env::var("JWT_SECRET").expect("JWT_SECRET is required and must be set");
    let token_response = create_token(&body.service, body.ttl_secs, &secret)?;
    Ok(HttpResponse::Ok().json(token_response))
}
#[derive(Debug, Deserialize)]
pub struct CreateTokenValidateRequest {
    pub token: String,
}

#[post("/validate_token")]
pub async fn validate_token_endpoint(
    body: web::Json<CreateTokenValidateRequest>,
) -> Result<impl Responder, AppError> {
    let secret = env::var("JWT_SECRET").expect("JWT_SECRET is required and must be set");
    let token_response = validate_token(&body.token, &secret)?;
    Ok(HttpResponse::Ok().json(token_response))
}
