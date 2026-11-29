use std::{env, fs, path::PathBuf};

fn main() {
    let source = "../assets/data.js";
    println!("cargo:rerun-if-changed={source}");
    let javascript = fs::read_to_string(source).expect("read the shared review asset");
    let (_, object) = javascript
        .split_once("window.SM_DATA = ")
        .expect("the review asset contains the data assignment");
    let input = object.trim().trim_end_matches(';').as_bytes();
    let mut json = Vec::with_capacity(input.len());
    let (mut quoted, mut escaped) = (false, false);
    for (i, &byte) in input.iter().enumerate() {
        if quoted {
            if escaped {
                escaped = false
            } else if byte == b'\\' {
                escaped = true
            } else if byte == b'"' {
                quoted = false
            }
        } else if byte == b'"' {
            quoted = true;
        } else if byte == b',' {
            let next = input[i + 1..].iter().find(|b| !b.is_ascii_whitespace());
            if matches!(next, Some(b']' | b'}')) {
                continue;
            }
        }
        json.push(byte);
    }
    let output = PathBuf::from(env::var_os("OUT_DIR").expect("Cargo output directory"));
    fs::write(output.join("review-data.json"), json).expect("write normalized static data");
}
