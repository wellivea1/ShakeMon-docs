use crate::{
    Sketch,
    data::{self, COMPONENTS, Trace},
};
use eframe::egui::{
    self, Align, Align2, Button, Color32, FontId, Layout, Painter, Rect, RichText, Sense, Stroke,
    Ui, pos2, vec2,
};

const INK: Color32 = Color32::from_rgb(44, 65, 60);
const MUTED: Color32 = Color32::from_rgb(91, 105, 99);
const TEAL: Color32 = Color32::from_rgb(35, 101, 91);

fn counts(value: i32) -> String {
    let magnitude = value.unsigned_abs();
    let number = if magnitude >= 1_000_000 {
        format!(
            "{},{:03},{:03}",
            magnitude / 1_000_000,
            magnitude / 1_000 % 1_000,
            magnitude % 1_000
        )
    } else if magnitude >= 1_000 {
        format!("{},{:03}", magnitude / 1_000, magnitude % 1_000)
    } else {
        magnitude.to_string()
    };
    if value < 0 {
        format!("−{number}")
    } else {
        number
    }
}
fn bold(t: &str, p: f32) -> RichText {
    RichText::new(t).size(p).strong().color(INK)
}

fn paint_trace(p: &Painter, r: Rect, t: &Trace, span: f32) {
    let paint = p.with_clip_rect(r);
    let grid = Stroke::new(0.6_f32, Color32::from_rgb(207, 213, 203));
    let x = |f: f32| r.left() + f * r.width();
    let mid = t.median;
    let a = ((t.max as f32 - mid).abs().max((t.min as f32 - mid).abs())).max(1.) * 1.08;
    let y = |v: f32| r.center().y - (v - mid) / a * (r.height() - 6.) * 0.5;
    for n in 0..=((span / 30.) as u32) {
        let xx = x(n as f32 * 30. / span);
        paint.line_segment([pos2(xx, r.top()), pos2(xx, r.bottom())], grid);
    }
    paint.line_segment(
        [pos2(r.left(), r.center().y), pos2(r.right(), r.center().y)],
        grid,
    );
    let mut last = None;
    let mut i = 0;
    let len = t.bins.len();
    while i < len {
        let Some([vmin, vmax]) = t.bins[i] else {
            let first = i;
            while i < len && t.bins[i].is_none() {
                i += 1;
            }
            let area = Rect::from_min_max(
                pos2(x(first as f32 / len as f32), r.top()),
                pos2(x(i as f32 / len as f32), r.bottom()),
            );
            let gap = paint.with_clip_rect(area);
            gap.rect_filled(area, 0., Color32::from_rgb(226, 226, 212));
            let mut q = area.left() - area.height();
            while q < area.right() {
                gap.line_segment(
                    [pos2(q, area.bottom()), pos2(q + area.height(), area.top())],
                    Stroke::new(0.6_f32, Color32::from_rgb(192, 192, 176)),
                );
                q += 7.;
            }
            last = None;
            continue;
        };
        let xx = x((i as f32 + 0.5) / len as f32);
        paint.line_segment(
            [pos2(xx, y(vmin as f32)), pos2(xx, y(vmax as f32))],
            Stroke::new(1.0_f32, TEAL),
        );
        let current = pos2(xx, y((vmin as f32 + vmax as f32) * 0.5));
        if let Some(prev) = last {
            paint.line_segment([prev, current], Stroke::new(0.75_f32, TEAL));
        }
        last = Some(current);
        i += 1;
    }
}

pub fn dock(app: &mut Sketch, ui: &mut Ui) {
    ui.set_min_height(ui.available_height());
    ui.horizontal(|ui| {
        ui.label(bold("Station waveforms", 19.));
        ui.add_space(11.);
        for (i, label) in ["Earthquake archive", "Afternoon capture"]
            .iter()
            .enumerate()
        {
            if ui
                .add(Button::selectable(app.recording == i, *label))
                .clicked()
            {
                app.switch_recording(i);
            }
        }
        ui.separator();
        for (i, axis) in COMPONENTS.iter().enumerate() {
            if ui
                .add(Button::selectable(app.axis == i, *axis).min_size(vec2(27., 22.)))
                .on_hover_text(format!("{axis} component"))
                .clicked()
            {
                app.axis = i;
            }
        }
        ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
            if ui
                .button("Hide")
                .on_hover_text("Close the waveform dock (Esc)")
                .clicked()
            {
                app.details = false;
            }
            if app.recording == 0 {
                ui.checkbox(&mut app.catalog, "CI/USGS origin")
                    .on_hover_text("External reviewed catalog origin");
            }
        });
    });
    let rec = &app.scene.recordings[app.recording];
    ui.horizontal(|ui| {
        ui.label(
            RichText::new(format!(
                "Nov 28, 2026   ·   {}–{} PST   ·   100 Hz   ·   Raw ADC counts",
                rec.start, rec.end
            ))
            .size(12.)
            .color(MUTED),
        );
        ui.with_layout(Layout::right_to_left(Align::Center), |ui| {
            ui.label(
                RichText::new(format!("{} PST", data::clock(rec, app.cursor)))
                    .size(13.)
                    .monospace()
                    .color(INK),
            );
        });
    });
    ui.add_space(3.);
    let w = ui.available_width();
    // Leave space for the axis, caption and inter-row spacing so the
    // resizable dock does not grow when its content is measured again.
    let footer_height = if w < 900. { 68. } else { 55. };
    let h = ((ui.available_height() - footer_height) / 3.).max(27.);
    let label_w = if w < 820. { 112. } else { 160. };
    let counts_w = if w < 820. { 84. } else { 102. };
    for (index, s) in rec.stations.iter().enumerate() {
        let t = &s.traces[app.axis];
        let (row, response) = ui.allocate_exact_size(vec2(w, h), Sense::click_and_drag());
        response.widget_info(|| {
            egui::WidgetInfo::labeled(
                egui::WidgetType::Button,
                true,
                format!(
                    "CI.{} {}. {}. Minimum {}, maximum {} ADC counts.",
                    s.code, t.channel, s.name, t.min, t.max
                ),
            )
        });
        if response.clicked() {
            app.selected = Some(index);
        }
        let p = ui.painter_at(row);
        let sel = app.selected == Some(index);
        let plot = Rect::from_min_max(
            pos2(row.left() + label_w, row.top() + 2.),
            pos2(row.right() - counts_w, row.bottom() - 2.),
        );
        p.line_segment(
            [row.left_top(), row.right_top()],
            Stroke::new(1.0_f32, Color32::from_rgb(210, 214, 202)),
        );
        if sel {
            p.rect_filled(
                Rect::from_min_size(row.min, vec2(3., row.height())),
                0.,
                TEAL,
            );
        }
        let xx = row.left() + 9.;
        p.text(
            pos2(xx, row.center().y - 7.),
            Align2::LEFT_CENTER,
            format!("CI.{}  {}", s.code, t.channel),
            FontId::monospace(13.),
            INK,
        );
        p.text(
            pos2(xx, row.center().y + 9.),
            Align2::LEFT_CENTER,
            &s.name,
            FontId::proportional(if w < 820. { 10. } else { 12. }),
            MUTED,
        );
        paint_trace(&p, plot, t, rec.span);
        let cursor_x = plot.left() + app.cursor * plot.width();
        p.line_segment(
            [pos2(cursor_x, plot.top()), pos2(cursor_x, plot.bottom())],
            Stroke::new(1.15_f32, Color32::from_rgb(160, 90, 54)),
        );
        p.text(
            pos2(row.right() - 4., row.center().y - 8.),
            Align2::RIGHT_CENTER,
            counts(t.max),
            FontId::monospace(11.),
            MUTED,
        );
        p.text(
            pos2(row.right() - 4., row.center().y + 8.),
            Align2::RIGHT_CENTER,
            counts(t.min),
            FontId::monospace(11.),
            MUTED,
        );
        if let Some(pt) = response.interact_pointer_pos()
            && (response.clicked() || response.dragged())
        {
            if plot.contains(pt) {
                app.cursor = ((pt.x - plot.left()) / plot.width()).clamp(0., 1.);
            }
            app.selected = Some(index);
            ui.ctx().request_repaint();
        }
        if response.hover_pos().is_some_and(|pt| plot.contains(pt)) {
            ui.ctx().set_cursor_icon(egui::CursorIcon::Crosshair);
        }
    }
    let (axis, _) = ui.allocate_exact_size(vec2(w, 15.), Sense::hover());
    let left = axis.left() + label_w;
    let right = axis.right() - counts_w;
    for fraction in [0., 0.25, 0.5, 0.75, 1.] {
        let a = if fraction == 0. {
            Align2::LEFT_CENTER
        } else if fraction == 1. {
            Align2::RIGHT_CENTER
        } else {
            Align2::CENTER_CENTER
        };
        ui.painter().text(
            pos2(left + (right - left) * fraction, axis.center().y),
            a,
            data::clock(rec, fraction),
            FontId::monospace(10.),
            MUTED,
        );
    }
    let caption = if app.recording == 0 {
        "External CI/USGS catalog · M5.0 at 09:30:29.730 PST     |     Waveforms: SCSN / SCEDC"
    } else {
        "Hatching marks missing samples. Host receipts were 93.07 s apart across the interruption (clock unqualified).     |     SCSN / EarthScope"
    };
    ui.label(RichText::new(caption).size(11.).color(MUTED));
}
