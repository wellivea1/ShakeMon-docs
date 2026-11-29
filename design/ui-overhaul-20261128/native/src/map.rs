use crate::{Sketch, data::Scene};
use eframe::egui::{
    self, Align2, Color32, FontId, Painter, Pos2, Rect, Sense, Shape, Stroke, TextureId, Ui, pos2,
    vec2,
};

const EAST_KM: f32 = 92.32;
const NORTH_KM: f32 = 111.05;
pub const HOME: Pos2 = pos2(-118.378, 33.904);
const INK: Color32 = Color32::from_rgb(43, 62, 55);
const HALO: Color32 = Color32::from_rgb(234, 233, 221);
const STATION: Color32 = Color32::from_rgb(30, 82, 77);
const CATALOG: Color32 = Color32::from_rgb(130, 63, 43);

#[derive(Clone, Copy)]
struct Projection {
    mid: Pos2,
    center: Pos2,
    scale: f32,
}
impl Projection {
    fn screen(self, at: Pos2) -> Pos2 {
        self.mid
            + vec2(
                (at.x - self.center.x) * EAST_KM,
                (self.center.y - at.y) * NORTH_KM,
            ) * self.scale
    }
    fn location(self, pt: Pos2) -> Pos2 {
        self.center
            + vec2(
                (pt.x - self.mid.x) / EAST_KM,
                (self.mid.y - pt.y) / NORTH_KM,
            ) / self.scale
    }
}
fn halo_label(p: &Painter, at: Pos2, name: &str, size: f32, color: Color32, halo: Color32) -> Rect {
    let font = FontId::proportional(size);
    let galley = p.layout_no_wrap(name.to_owned(), font, color);
    let rect = Rect::from_center_size(at, galley.size());
    for delta in [vec2(-1., 0.), vec2(1., 0.), vec2(0., -1.), vec2(0., 1.)] {
        p.galley_with_override_text_color(rect.min + delta, galley.clone(), halo);
    }
    p.galley(rect.min, galley, color);
    rect
}
fn triangle(p: &Painter, at: Pos2, coverage: usize, selected: bool) {
    let outline = vec![at + vec2(0., -5.), at + vec2(5., 4.5), at + vec2(-5., 4.5)];
    p.add(Shape::closed_line(
        outline.clone(),
        Stroke::new(5.4_f32, Color32::from_rgb(245, 246, 232)),
    ));
    let fill = if coverage == 3 {
        STATION
    } else {
        Color32::TRANSPARENT
    };
    if matches!(coverage, 1 | 2) {
        p.add(Shape::convex_polygon(
            vec![outline[0], at + vec2(0., 4.5), outline[2]],
            STATION,
            Stroke::NONE,
        ));
    }
    p.add(Shape::convex_polygon(
        outline,
        fill,
        Stroke::new(1.4_f32, STATION),
    ));
    if coverage == 0 {
        p.line_segment(
            [at + vec2(-2., 1.5), at + vec2(2., 1.5)],
            Stroke::new(1.3_f32, STATION),
        );
    }
    if selected {
        for x in [-1., 1.] {
            for y in [-1., 1.] {
                let corner = at + vec2(10. * x, 10. * y);
                p.add(Shape::line(
                    vec![corner - vec2(4. * x, 0.), corner, corner - vec2(0., 4. * y)],
                    Stroke::new(1.4_f32, STATION),
                ));
            }
        }
    }
}
fn reserve(rect: Rect, occupied: &[Rect], frame: Rect) -> bool {
    frame.contains_rect(rect) && !occupied.iter().any(|other| rect.intersects(*other))
}
fn geography(p: &Painter, rect: Rect, pr: Projection, scene: &Scene, textures: [TextureId; 4]) {
    let bounds = scene.bounds;
    let geo_view = Rect::from_two_pos(
        pr.location(rect.left_top()),
        pr.location(rect.right_bottom()),
    );
    let upper_left = pr.screen(bounds.left_bottom());
    let lower_right = pr.screen(bounds.right_top());
    let step = (lower_right - upper_left) * 0.5;
    for (i, texture) in textures.into_iter().enumerate() {
        let offset = vec2((i % 2) as f32 * step.x, (i / 2) as f32 * step.y);
        p.image(
            texture,
            Rect::from_min_size(upper_left + offset, step),
            Rect::from_min_max(Pos2::ZERO, pos2(1., 1.)),
            Color32::WHITE,
        );
    }
    let ink = [
        Color32::from_rgb(207, 207, 191),
        Color32::from_rgb(178, 180, 162),
        Color32::from_rgb(171, 153, 118),
    ];
    for road in &scene.roads {
        if !road.bounds.intersects(geo_view) {
            continue;
        }
        let line: Vec<_> = road.line.iter().map(|&at| pr.screen(at)).collect();
        let grade = road.grade;
        if grade == 2 {
            p.add(Shape::line(line.clone(), Stroke::new(1.85_f32, ink[2])));
            p.add(Shape::line(
                line,
                Stroke::new(0.68_f32, Color32::from_rgb(238, 220, 173)),
            ));
        } else {
            p.add(Shape::line(
                line,
                Stroke::new(if grade == 0 { 0.68_f32 } else { 1.05 }, ink[grade]),
            ));
        }
    }
}

pub fn draw(app: &mut Sketch, ui: &mut Ui) -> Rect {
    let (rect, response) = ui.allocate_exact_size(ui.available_size(), Sense::click_and_drag());
    let p = ui.painter_at(rect);
    p.rect_filled(rect, 0., Color32::from_rgb(177, 203, 210));
    let base = (rect.width() / 82.).min(rect.height() / 38.).max(0.1);
    let mut projection = Projection {
        mid: rect.center(),
        center: app.center,
        scale: base * app.zoom,
    };
    if response.dragged() {
        let delta = response.drag_delta();
        app.center -= vec2(delta.x / EAST_KM, -delta.y / NORTH_KM) / projection.scale;
    }
    if response.double_clicked() {
        app.reset_map();
    }
    if response.hovered() {
        let scroll = ui.input(|i| i.smooth_scroll_delta.y);
        if scroll.abs() > 0.01 {
            let pointer = response.hover_pos().unwrap_or(rect.center());
            let old = projection.location(pointer);
            app.zoom = (app.zoom * (scroll * 0.008).exp()).clamp(0.82, 5.);
            projection.scale = base * app.zoom;
            let new = projection.location(pointer);
            app.center += old - new;
        }
        ui.ctx().set_cursor_icon(if response.dragged() {
            egui::CursorIcon::Grabbing
        } else {
            egui::CursorIcon::Grab
        });
    }
    let bounds = app.scene.bounds;
    projection.scale = base * app.zoom;
    let hx = (rect.width() / (2. * EAST_KM * projection.scale)).min(bounds.width() * 0.499);
    let hy = (rect.height() / (2. * NORTH_KM * projection.scale)).min(bounds.height() * 0.499);
    app.center.x = app.center.x.clamp(bounds.min.x + hx, bounds.max.x - hx);
    app.center.y = app.center.y.clamp(bounds.min.y + hy, bounds.max.y - hy);
    projection.center = app.center;
    geography(
        &p,
        rect,
        projection,
        &app.scene,
        app.terrain.each_ref().map(|tile| tile.id()),
    );

    let mut occupied = vec![Rect::from_min_size(
        pos2(rect.left() + 12., rect.bottom() - 105.),
        vec2(330., 93.),
    )];
    let inset = rect.shrink(7.);
    let recording = &app.scene.recordings[app.recording];
    let click = if response.clicked() {
        response.interact_pointer_pos()
    } else {
        None
    };
    if app.details {
        for (i, s) in recording.stations.iter().enumerate() {
            let at = projection.screen(s.at);
            if !rect.contains(at) {
                continue;
            }
            let selected = app.selected == Some(i);
            triangle(&p, at, s.recorded_components(app.cursor), selected);
            occupied.push(Rect::from_center_size(at, vec2(25., 24.)));
            let anchor = at + vec2(15., -1.);
            let text = s.code.as_str();
            let galley = p.layout_no_wrap(text.into(), FontId::monospace(12.), STATION);
            let box_rect = Rect::from_min_size(
                pos2(anchor.x, anchor.y - galley.size().y * 0.5),
                galley.size(),
            );
            p.rect_filled(
                box_rect.expand2(vec2(3., 1.)),
                1.,
                Color32::from_rgba_unmultiplied(243, 242, 227, 235),
            );
            p.galley(box_rect.min, galley, STATION);
            occupied.push(box_rect.expand(4.));
            if click.is_some_and(|pt| pt.distance(at) < 14. || box_rect.contains(pt)) {
                app.selected = Some(i);
            }
        }
    }
    if app.details && app.catalog && app.recording == 0 {
        let at = projection.screen(app.scene.origin);
        if rect.contains(at) {
            let verts = vec![
                at + vec2(0., -6.),
                at + vec2(6., 0.),
                at + vec2(0., 6.),
                at + vec2(-6., 0.),
            ];
            p.add(Shape::closed_line(
                verts.clone(),
                Stroke::new(4.0_f32, Color32::from_rgb(246, 243, 219)),
            ));
            p.add(Shape::closed_line(verts, Stroke::new(1.8_f32, CATALOG)));
            p.circle_filled(at, 1.5, CATALOG);
            let label = format!("M{:.1} · CI/USGS", app.scene.magnitude);
            let r = halo_label(&p, at + vec2(-54., 0.), &label, 12., CATALOG, HALO);
            occupied.push(r.expand(6.));
            occupied.push(Rect::from_center_size(at, vec2(18., 18.)));
        }
    }
    for item in &app.scene.labels {
        let at = projection.screen(item.at);
        if !inset.contains(at) {
            continue;
        }
        let size = if item.water {
            17.
        } else if item.rank == 1 {
            15.
        } else {
            12.
        };
        let color = if item.water {
            Color32::from_rgb(71, 108, 122)
        } else {
            INK
        };
        let estimate = p
            .layout_no_wrap(item.name.clone(), FontId::proportional(size), color)
            .size();
        let candidate = Rect::from_center_size(at, estimate).expand2(vec2(6., 3.));
        if !reserve(candidate, &occupied, inset) {
            continue;
        }
        halo_label(
            &p,
            at,
            &item.name,
            size,
            color,
            if item.water {
                Color32::from_rgb(177, 203, 210)
            } else {
                HALO
            },
        );
        occupied.push(candidate);
    }
    if app.details {
        let x = rect.right() - 18.;
        let y = rect.bottom() - 14.;
        let length = [1., 2., 5., 10., 20.]
            .into_iter()
            .rfind(|v| v * projection.scale < 95.)
            .unwrap_or(1.);
        let a = pos2(x - length * projection.scale, y);
        p.line_segment([a, pos2(x, y)], Stroke::new(1.4_f32, INK));
        p.line_segment([a, a - vec2(0., 4.)], Stroke::new(1.4_f32, INK));
        p.line_segment([pos2(x, y), pos2(x, y - 4.)], Stroke::new(1.4_f32, INK));
        p.text(
            pos2(x, y - 6.),
            Align2::RIGHT_BOTTOM,
            format!("{length} km"),
            FontId::monospace(10.),
            INK,
        );
    }
    rect
}
