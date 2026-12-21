use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn videos_json(category: &str, query: &str) -> String {
    savoolii_core::videos_json(category, query)
}

#[wasm_bindgen]
pub fn watchlist_summary_json(ids_csv: &str) -> String {
    savoolii_core::watchlist_summary_json(ids_csv)
}

#[wasm_bindgen]
pub fn daily_quest(seed: u32) -> String {
    savoolii_core::daily_quest(seed).to_string()
}

#[wasm_bindgen]
pub fn channel_meta_json() -> String {
    savoolii_core::channel_meta_json()
}

#[wasm_bindgen]
pub fn channel_url() -> String {
    savoolii_core::CHANNEL_URL.to_string()
}

#[wasm_bindgen]
pub fn categories_json() -> String {
    savoolii_core::categories_json()
}

#[wasm_bindgen]
pub fn viewport_tier(width: u32) -> String {
    savoolii_core::viewport_tier(width).to_string()
}
