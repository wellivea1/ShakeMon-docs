use eframe::egui::{ColorImage, Pos2, Rect, pos2};
use serde_json::Value;
use std::io::Cursor;

pub const COMPONENTS: [&str; 3] = ["Z", "N", "E"];

pub struct Road {
    pub grade: usize,
    pub line: Vec<Pos2>,
    pub bounds: Rect,
}
pub struct Label {
    pub name: String,
    pub at: Pos2,
    pub rank: u64,
    pub water: bool,
}
pub struct Trace {
    pub channel: String,
    pub bins: Vec<Option<[i32; 2]>>,
    pub min: i32,
    pub max: i32,
    pub median: f32,
}
pub struct Station {
    pub code: String,
    pub name: String,
    pub at: Pos2,
    pub traces: [Trace; 3],
}
impl Station {
    pub fn recorded_components(&self, fraction: f32) -> usize {
        self.traces
            .iter()
            .filter(|t| {
                let index =
                    ((fraction.clamp(0., 1.) * t.bins.len() as f32) as usize).min(t.bins.len() - 1);
                t.bins[index].is_some()
            })
            .count()
    }
}
pub struct Recording {
    pub stations: Vec<Station>,
    pub start_s: u32,
    pub span: f32,
    pub start: String,
    pub end: String,
}
pub struct Scene {
    pub bounds: Rect,
    pub roads: Vec<Road>,
    pub labels: Vec<Label>,
    pub recordings: [Recording; 2],
    pub origin: Pos2,
    pub magnitude: f32,
}

fn number(v: &Value) -> f32 {
    v.as_f64().expect("number in bundled data") as f32
}
fn word(v: &Value) -> String {
    v.as_str().expect("text in bundled data").to_owned()
}
fn entries(v: &Value) -> &[Value] {
    v.as_array().expect("array in bundled data")
}

impl Scene {
    pub fn load() -> Self {
        let v: Value = serde_json::from_slice(include_bytes!(concat!(
            env!("OUT_DIR"),
            "/review-data.json"
        )))
        .expect("valid bundled review dataset");
        let map = &v["map"];
        let b = &map["bounds"];
        let mut roads = Vec::new();
        for r in entries(&map["roads"]) {
            let line: Vec<_> = entries(&r["points"])
                .iter()
                .map(|p| pos2(number(&p[0]), number(&p[1])))
                .collect();
            let grade = match r["kind"].as_str() {
                Some("freeway") => 2,
                Some("arterial") => 1,
                _ => 0,
            };
            roads.push(Road {
                grade,
                bounds: Rect::from_points(&line),
                line,
            });
        }
        roads.sort_by_key(|r| r.grade);
        let labels = entries(&map["labels"])
            .iter()
            .map(|v| Label {
                name: word(&v["name"]),
                at: pos2(number(&v["lon"]), number(&v["lat"])),
                rank: v["rank"].as_u64().unwrap_or(2),
                water: v["type"] == "water",
            })
            .collect();
        let origin = &v["datasets"]["event"]["epicenter"];
        let recordings = ["event", "capture"].map(|key| {
            let set = &v["datasets"][key];
            let start = word(&set["start"]);
            let start_s = start.split(':').fold(0, |clock, field| {
                clock * 60 + field.parse::<u32>().expect("clock")
            });
            let stations = entries(&set["stations"])
                .iter()
                .map(|s| {
                    let code = word(&s["code"]);
                    let traces = COMPONENTS.map(|axis| {
                        let t = &set["traces"][format!("{code}.{axis}")];
                        let bins = entries(&t["bins"])
                            .iter()
                            .map(|p| {
                                p.as_array().map(|a| {
                                    [
                                        a[0].as_i64().expect("count") as i32,
                                        a[1].as_i64().expect("count") as i32,
                                    ]
                                })
                            })
                            .collect();
                        Trace {
                            channel: word(&t["channel"]),
                            bins,
                            min: t["min"].as_i64().expect("count") as i32,
                            max: t["max"].as_i64().expect("count") as i32,
                            median: number(&t["median"]),
                        }
                    });
                    Station {
                        code,
                        name: word(&s["name"]),
                        at: pos2(number(&s["lon"]), number(&s["lat"])),
                        traces,
                    }
                })
                .collect();
            Recording {
                stations,
                span: number(&set["span"]),
                start_s,
                start,
                end: word(&set["end"]),
            }
        });
        Self {
            roads,
            labels,
            recordings,
            origin: pos2(number(&origin["lon"]), number(&origin["lat"])),
            magnitude: number(&origin["magnitude"]),
            bounds: Rect::from_min_max(
                pos2(number(&b[0]), number(&b[1])),
                pos2(number(&b[2]), number(&b[3])),
            ),
        }
    }
}

pub fn terrain() -> ColorImage {
    let reader = png::Decoder::new(Cursor::new(include_bytes!("../terrain.png").as_slice()));
    let mut reader = reader.read_info().expect("valid embedded terrain PNG");
    let mut pixels = vec![0; reader.output_buffer_size().expect("terrain dimensions")];
    let info = reader.next_frame(&mut pixels).expect("decode terrain");
    assert_eq!(info.color_type, png::ColorType::Rgb);
    ColorImage::from_rgb(
        [info.width as usize, info.height as usize],
        &pixels[..info.buffer_size()],
    )
}

pub fn clock(recording: &Recording, fraction: f32) -> String {
    let s = recording.start_s + (fraction * recording.span).floor() as u32;
    format!("{:02}:{:02}:{:02}", (s / 3600) % 24, (s / 60) % 60, s % 60)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn captured_station_reports_the_three_component_coverage_at_the_cursor() {
        let scene = Scene::load();
        let rpv = scene.recordings[1]
            .stations
            .iter()
            .find(|s| s.code == "RPV")
            .unwrap();
        let bins = rpv.traces[0].bins.len() as f32;
        for (bin, observed) in [(12, 1), (20, 3), (480, 0), (682, 2)] {
            assert_eq!(rpv.recorded_components((bin as f32 + 0.5) / bins), observed);
        }
    }
}
