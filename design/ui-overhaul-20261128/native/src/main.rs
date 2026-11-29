#![cfg_attr(target_os = "windows", windows_subsystem = "windows")]

mod data;
mod map;
mod waves;

use eframe::egui::{
    self, Align2, Color32, FontData, FontDefinitions, FontFamily, FontId, Frame, Key, Margin, Pos2,
    Rect, Sense, Stroke, StrokeKind, TextureHandle, TextureOptions, ViewportBuilder, WidgetInfo,
    WidgetType, pos2, vec2,
};
use std::sync::Arc;

const TITLE: &str = "ShakeMon — South Bay";

struct Sketch {
    scene: data::Scene,
    terrain: [TextureHandle; 4],
    center: Pos2,
    zoom: f32,
    details: bool,
    catalog: bool,
    recording: usize,
    axis: usize,
    selected: Option<usize>,
    cursor: f32,
}
impl Sketch {
    fn new(cc: &eframe::CreationContext<'_>) -> Self {
        let mut fonts = FontDefinitions::empty();
        for (family, name, bytes) in [
            (
                FontFamily::Proportional,
                "Inter",
                include_bytes!("../../../../../apps/eew-console/assets/fonts/Inter-Regular.ttf")
                    .as_slice(),
            ),
            (
                FontFamily::Monospace,
                "JetBrains Mono",
                include_bytes!(
                    "../../../../../apps/eew-console/assets/fonts/JetBrainsMono-Regular.ttf"
                )
                .as_slice(),
            ),
        ] {
            fonts
                .font_data
                .insert(name.to_owned(), Arc::new(FontData::from_static(bytes)));
            fonts.families.insert(family, vec![name.to_owned()]);
        }
        cc.egui_ctx.set_fonts(fonts);
        let mut style = (*cc.egui_ctx.style()).clone();
        style.visuals = egui::Visuals::light();
        style.visuals.selection.bg_fill = Color32::from_rgb(195, 218, 202);
        style.visuals.selection.stroke = Stroke::new(1.0_f32, Color32::from_rgb(29, 69, 63));
        style.spacing.item_spacing = vec2(7., 3.);
        cc.egui_ctx.set_style(style);
        let image = data::terrain();
        // Each quadrant fits egui's initial 2048-pixel texture allowance.
        let [tile_w, tile_h] = image.size.map(|n| n / 2);
        let terrain = std::array::from_fn(|index| {
            let tile = image.region_by_pixels(
                [(index % 2) * tile_w, (index / 2) * tile_h],
                [tile_w, tile_h],
            );
            cc.egui_ctx.load_texture(
                format!("South Bay terrain {index}"),
                tile,
                TextureOptions::LINEAR,
            )
        });
        Self {
            scene: data::Scene::load(),
            terrain,
            center: map::HOME,
            zoom: 1.,
            details: false,
            catalog: true,
            recording: 0,
            axis: 0,
            selected: None,
            cursor: 126.25 / 240.,
        }
    }
    fn reset_map(&mut self) {
        self.center = map::HOME;
        if self.recording == 1 {
            let sites = &self.scene.recordings[self.recording].stations;
            let south = sites.iter().map(|s| s.at.y).fold(f32::INFINITY, f32::min);
            let north = sites
                .iter()
                .map(|s| s.at.y)
                .fold(f32::NEG_INFINITY, f32::max);
            self.center.y = (south + north) * 0.5;
        }
        self.zoom = 1.;
    }
    fn switch_recording(&mut self, recording: usize) {
        if self.recording == recording {
            return;
        }
        self.recording = recording;
        self.cursor = if recording == 0 { 126.25 / 240. } else { 0.5 };
        self.selected = None;
        self.reset_map();
    }
    fn shortcuts(&mut self, ctx: &egui::Context) {
        ctx.input(|i| {
            if i.key_pressed(Key::D) {
                self.details = !self.details;
            }
            if i.key_pressed(Key::Escape) {
                self.details = false;
            }
            if i.key_pressed(Key::R) {
                self.reset_map();
            }
            if i.key_pressed(Key::Plus) || i.key_pressed(Key::Equals) {
                self.zoom = (self.zoom * 1.2).min(5.);
            }
            if i.key_pressed(Key::Minus) {
                self.zoom = (self.zoom / 1.2).max(0.82);
            }
            if self.details {
                if i.key_pressed(Key::Num1) {
                    self.switch_recording(0);
                }
                if i.key_pressed(Key::Num2) {
                    self.switch_recording(1);
                }
                for (ix, key) in [Key::Z, Key::N, Key::E].iter().enumerate() {
                    if i.key_pressed(*key) {
                        self.axis = ix;
                    }
                }
                let step = 1. / self.scene.recordings[self.recording].span;
                if i.key_pressed(Key::ArrowLeft) {
                    self.cursor = (self.cursor - step).max(0.);
                }
                if i.key_pressed(Key::ArrowRight) {
                    self.cursor = (self.cursor + step).min(1.);
                }
            }
        });
    }
    fn alert_card(&mut self, ctx: &egui::Context, map: Rect) {
        egui::Area::new("local alert status".into())
            .order(egui::Order::Foreground)
            .fixed_pos(pos2(map.left() + 16., map.bottom() - 101.))
            .movable(false)
            .show(ctx, |ui| {
                let (r, response) = ui.allocate_exact_size(vec2(322., 85.), Sense::click());
                response.widget_info(|| {
                    WidgetInfo::labeled(
                        WidgetType::Button,
                        true,
                        "No active alert. Historical replay. Toggle details.",
                    )
                });
                let p = ui.painter();
                let white = Color32::from_rgb(248, 246, 232);
                p.rect_filled(
                    r.translate(vec2(0., 2.)),
                    4.,
                    Color32::from_rgba_unmultiplied(21, 45, 50, 43),
                );
                p.rect(
                    r,
                    4.,
                    Color32::from_rgb(24, 54, 56),
                    Stroke::new(1.0_f32, Color32::from_rgb(36, 60, 60)),
                    StrokeKind::Inside,
                );
                let subtle = Color32::from_rgb(208, 226, 213);
                let status = pos2(r.left() + 20., r.top() + 16.);
                p.circle_stroke(status, 5., Stroke::new(1.4_f32, subtle));
                p.circle_filled(status, 1.6, subtle);
                p.text(
                    pos2(r.left() + 32., status.y),
                    Align2::LEFT_CENTER,
                    "SHAKEMON · HISTORICAL REPLAY",
                    FontId::monospace(10.),
                    subtle,
                );
                p.text(
                    pos2(r.left() + 14., r.top() + 42.),
                    Align2::LEFT_CENTER,
                    "No active alert",
                    FontId::proportional(23.),
                    white,
                );
                p.text(
                    pos2(r.left() + 14., r.top() + 67.),
                    Align2::LEFT_CENTER,
                    "Manhattan Beach · 28 November 2026",
                    FontId::proportional(11.),
                    Color32::from_rgb(208, 219, 209),
                );
                let button =
                    Rect::from_center_size(pos2(r.right() - 41., r.center().y), vec2(56., 27.));
                p.rect_stroke(
                    button,
                    3.,
                    Stroke::new(1.0_f32, Color32::from_rgb(129, 158, 152)),
                    StrokeKind::Inside,
                );
                p.text(
                    button.center(),
                    Align2::CENTER_CENTER,
                    if self.details { "Hide" } else { "Details" },
                    FontId::proportional(12.),
                    white,
                );
                if response.has_focus() {
                    p.rect_stroke(
                        r.shrink(2.),
                        3.,
                        Stroke::new(1.5_f32, subtle),
                        StrokeKind::Inside,
                    );
                }
                if response.clicked() {
                    self.details = !self.details;
                }
                response
                    .on_hover_cursor(egui::CursorIcon::PointingHand)
                    .on_hover_text("Toggle station waveforms (D)");
            });
    }
}
impl eframe::App for Sketch {
    fn update(&mut self, ctx: &egui::Context, _frame: &mut eframe::Frame) {
        self.shortcuts(ctx);
        if self.details {
            let available = ctx.content_rect().height();
            egui::TopBottomPanel::bottom("waveform dock")
                .resizable(true)
                .default_height(280.)
                .height_range(205.0..=(available * 0.65).max(205.))
                .frame(
                    Frame::NONE
                        .fill(Color32::from_rgb(245, 245, 234))
                        .inner_margin(Margin::symmetric(14, 7)),
                )
                .show(ctx, |ui| waves::dock(self, ui));
        }
        let result = egui::CentralPanel::default()
            .frame(Frame::NONE)
            .show(ctx, |ui| map::draw(self, ui));
        self.alert_card(ctx, result.inner);
    }
}

fn sketch_icon() -> egui::IconData {
    let pulse = [
        "                ",
        "                ",
        "    X           ",
        "    X           ",
        "    X           ",
        "   X X    X     ",
        "   X X    X     ",
        "XXXX X   X X    ",
        "     X   X XXXX ",
        "      X  X      ",
        "      X X       ",
        "      X X       ",
        "       X        ",
        "       X        ",
        "                ",
        "                ",
    ];
    let mut rgba = Vec::with_capacity(16 * 16 * 4);
    for row in pulse {
        for byte in row.bytes() {
            rgba.extend_from_slice(if byte == b'X' {
                &[223, 239, 222, 255]
            } else {
                &[41, 78, 72, 255]
            });
        }
    }
    egui::IconData {
        rgba,
        width: 16,
        height: 16,
    }
}

fn main() -> eframe::Result {
    let options = eframe::NativeOptions {
        viewport: ViewportBuilder::default()
            .with_title(TITLE)
            .with_icon(sketch_icon())
            .with_inner_size([1160., 740.])
            .with_min_inner_size([740., 500.])
            .with_app_id("org.shakemon.design.southbay"),
        renderer: eframe::Renderer::Wgpu,
        centered: true,
        ..Default::default()
    };
    eframe::run_native(TITLE, options, Box::new(|cc| Ok(Box::new(Sketch::new(cc)))))
}
