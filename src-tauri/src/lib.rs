use serde::Serialize;
use std::sync::Mutex;
use tauri::State;

pub struct CounterState(pub Mutex<i32>);

#[derive(Serialize)]
pub struct SystemInfo {
    os: String,
    arch: String,
    family: String,
    hostname: String,
}

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Ahoj, {}! Toto je zpráva z Rust backendu.", name)
}

#[tauri::command]
fn get_system_info() -> SystemInfo {
    let hostname = std::env::var("COMPUTERNAME")
        .or_else(|_| std::env::var("HOSTNAME"))
        .unwrap_or_else(|_| "neznámý".to_string());

    SystemInfo {
        os: std::env::consts::OS.to_string(),
        arch: std::env::consts::ARCH.to_string(),
        family: std::env::consts::FAMILY.to_string(),
        hostname,
    }
}

#[tauri::command]
fn increment(state: State<CounterState>) -> i32 {
    let mut n = state.0.lock().unwrap();
    *n += 1;
    *n
}

#[tauri::command]
fn decrement(state: State<CounterState>) -> i32 {
    let mut n = state.0.lock().unwrap();
    *n -= 1;
    *n
}

#[tauri::command]
fn reset(state: State<CounterState>) -> i32 {
    let mut n = state.0.lock().unwrap();
    *n = 0;
    *n
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage(CounterState(Mutex::new(0)))
        .invoke_handler(tauri::generate_handler![
            greet,
            get_system_info,
            increment,
            decrement,
            reset
        ])
        .run(tauri::generate_context!())
        .expect("chyba při spouštění tauri aplikace");
}
