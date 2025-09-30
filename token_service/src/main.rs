mod error;
mod handlers;
mod models;
mod token;
use actix_web::{App, HttpServer};
use dotenv;
use handlers::{create_token_endpoint, validate_token_endpoint};

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    dotenv::dotenv().ok();
    env_logger::init();
    println!("🚀 Starting server at http://127.0.0.1:5000");
    HttpServer::new(|| {
        App::new()
            .service(create_token_endpoint)
            .service(validate_token_endpoint)
    })
    .bind(("127.0.0.1", 5000))?
    .run()
    .await
}
