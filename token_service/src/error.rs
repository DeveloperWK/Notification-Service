use actix_web::http::StatusCode;
use actix_web::{HttpResponse, ResponseError};
use jsonwebtoken::errors::Error as JwtError;
use serde::Serialize;
use thiserror::Error;

#[derive(Debug, Error)]
pub enum AppError {
    #[error("Invalid input: {0}")]
    InvalidInput(String),
    #[error("System time error: {0}")]
    TimeError(String),
    #[error("JWT encoding error: {0}")]
    TokenEncode(#[from] JwtError),
    #[error("JWT decoding error: {0}")]
    TokenDecode(jsonwebtoken::errors::Error),
    #[error("Token expired")]
    TokenExpired,
    #[error("Token invalid")]
    TokenInvalid,
}
#[derive(Debug, Serialize)]
struct ErrorResponse {
    error: String,
    message: String,
}
impl ResponseError for AppError {
    fn status_code(&self) -> StatusCode {
        match self {
            AppError::InvalidInput(_) => StatusCode::BAD_REQUEST,
            AppError::TokenExpired => StatusCode::UNAUTHORIZED,
            AppError::TokenInvalid => StatusCode::UNAUTHORIZED,
            AppError::TimeError(_) => StatusCode::INTERNAL_SERVER_ERROR,
            AppError::TokenEncode(_) => StatusCode::INTERNAL_SERVER_ERROR,
            AppError::TokenDecode(_) => StatusCode::BAD_REQUEST,
        }
    }
    fn error_response(&self) -> HttpResponse {
        let body = ErrorResponse {
            error: self.to_string(),
            message: format!("{}", self),
        };
        HttpResponse::build(self.status_code()).json(body)
    }
}
