// v8.5.0: Lightweight isometric sub-grid A* pathfinding + building ground-footprint colliders
// Ensures player, NPCs (Erik), and pets (tabby cat) walk smoothly AROUND buildings, farmhouse, and stream
// instead of clipping through sprites.

import type { FarmTerrain, PlacedObject, Vec2 } from "./types";
import { FARM_GRID, isTileBuildable, tileToWorld } from "./sliceData";

// Subdivide each 12x12 farm tile into 2x2 nav cells -> 24x24 smooth isometric nav grid
const SUB = 2;
const NAV_COLS = FARM_GRID.cols * SUB;
const NAV_ROWS = FARM_GRID.rows * SUB;

interface NavCell {
  nx: number;
  ny: number;
}

export function navToWorld(nx: number, ny: number): Vec2 {
  const gx = (nx + 0.5) / SUB;
  const gy = (ny + 0.5) / SUB;
  return {
    x: FARM_GRID.origin.x + gx * FARM_GRID.stepX.x + gy * FARM_GRID.stepY.x,
    y: FARM_GRID.origin.y + gx * FARM_GRID.stepX.y + gy * FARM_GRID.stepY.y,
  };
}

export function worldToNav(wx: number, wy: number): NavCell {
  const dx = wx - FARM_GRID.origin.x;
  const dy = wy - FARM_GRID.origin.y;
  const det = FARM_GRID.stepX.x * FARM_GRID.stepY.y - FARM_GRID.stepX.y * FARM_GRID.stepY.x;
  if (Math.abs(det) < 1e-6) return { nx: 0, ny: 0 };
  const fx = (dx * FARM_GRID.stepY.y - dy * FARM_GRID.stepY.x) / det;
  const fy = (FARM_GRID.stepX.x * dy - FARM_GRID.stepX.y * dx) / det;
  const nx = Math.max(0, Math.min(NAV_COLS - 1, Math.floor(fx * SUB)));
  const ny = Math.max(0, Math.min(NAV_ROWS - 1, Math.floor(fy * SUB)));
  return { nx, ny };
}

/**
 * Ground-level footprint radii (in sub-grid cells) per building id.
 * Larger structures (chickens, shed, well) occupy their full tile; compact props (generator, bed) occupy center.
 */
function objectBlockedCells(obj: PlacedObject): NavCell[] {
  const baseNx = obj.gx * SUB;
  const baseNy = obj.gy * SUB;
  // All 4 sub-cells of the object's tile are blocked by default
  const cells: NavCell[] = [
    { nx: baseNx, ny: baseNy },
    { nx: baseNx + 1, ny: baseNy },
    { nx: baseNx, ny: baseNy + 1 },
    { nx: baseNx + 1, ny: baseNy + 1 },
  ];
  // Chickens yard is generous (scale 0.56) -> add slight padding on the SE/SW fence edge
  if (obj.id === "chickens") {
    cells.push(
      { nx: baseNx + 1, ny: baseNy - 1 },
      { nx: baseNx - 1, ny: baseNy + 1 },
    );
  }
  return cells;
}

function buildBlockedGrid(
  objects: PlacedObject[],
  terrain: FarmTerrain,
  ignoreObjectId?: string
): Uint8Array {
  const blocked = new Uint8Array(NAV_COLS * NAV_ROWS);
  // 1. Tile-level terrain & farmhouse obstacles
  for (let ny = 0; ny < NAV_ROWS; ny++) {
    const gy = Math.floor(ny / SUB);
    for (let nx = 0; nx < NAV_COLS; nx++) {
      const gx = Math.floor(nx / SUB);
      if (!isTileBuildable(gx, gy, terrain)) {
        blocked[ny * NAV_COLS + nx] = 1;
      }
    }
  }
  // 2. Building ground-footprint colliders
  for (const obj of objects) {
    if (obj.id === ignoreObjectId) continue;
    for (const c of objectBlockedCells(obj)) {
      if (c.nx >= 0 && c.nx < NAV_COLS && c.ny >= 0 && c.ny < NAV_ROWS) {
        blocked[c.ny * NAV_COLS + c.nx] = 1;
      }
    }
  }
  return blocked;
}

function nearestWalkable(cell: NavCell, blocked: Uint8Array): NavCell {
  const idx = cell.ny * NAV_COLS + cell.nx;
  if (!blocked[idx]) return cell;
  for (let r = 1; r <= 4; r++) {
    let best: NavCell | null = null;
    let bestD = Infinity;
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
        const nx = cell.nx + dx;
        const ny = cell.ny + dy;
        if (nx < 0 || nx >= NAV_COLS || ny < 0 || ny >= NAV_ROWS) continue;
        if (!blocked[ny * NAV_COLS + nx]) {
          const d = dx * dx + dy * dy;
          if (d < bestD) {
            bestD = d;
            best = { nx, ny };
          }
        }
      }
    }
    if (best) return best;
  }
  return cell;
}

function hasLineOfSight(a: NavCell, b: NavCell, blocked: Uint8Array): boolean {
  const steps = Math.max(Math.abs(b.nx - a.nx), Math.abs(b.ny - a.ny)) * 2;
  if (steps === 0) return true;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const nx = Math.round(a.nx + (b.nx - a.nx) * t);
    const ny = Math.round(a.ny + (b.ny - a.ny) * t);
    if (nx < 0 || nx >= NAV_COLS || ny < 0 || ny >= NAV_ROWS) return false;
    if (blocked[ny * NAV_COLS + nx]) return false;
  }
  return true;
}

/**
 * Finds a smooth, obstacle-free polyline of world waypoints from `start` to `goal`.
 * Uses 8-directional A* with diagonal corner-cutting prevention + LOS string-pulling.
 */
export function findWorldPath(
  start: Vec2,
  goal: Vec2,
  objects: PlacedObject[],
  terrain: FarmTerrain,
  ignoreObjectId?: string
): Vec2[] {
  const blocked = buildBlockedGrid(objects, terrain, ignoreObjectId);
  const s = nearestWalkable(worldToNav(start.x, start.y), blocked);
  const g = nearestWalkable(worldToNav(goal.x, goal.y), blocked);

  if (s.nx === g.nx && s.ny === g.ny) {
    return [goal];
  }
  if (hasLineOfSight(s, g, blocked)) {
    return [goal];
  }

  const total = NAV_COLS * NAV_ROWS;
  const gScore = new Float32Array(total).fill(Infinity);
  const fScore = new Float32Array(total).fill(Infinity);
  const cameFrom = new Int32Array(total).fill(-1);
  const closed = new Uint8Array(total);
  const inOpen = new Uint8Array(total);
  const open: number[] = [];

  const startIdx = s.ny * NAV_COLS + s.nx;
  const goalIdx = g.ny * NAV_COLS + g.nx;

  const h = (nx: number, ny: number) => Math.hypot(g.nx - nx, g.ny - ny);
  gScore[startIdx] = 0;
  fScore[startIdx] = h(s.nx, s.ny);
  open.push(startIdx);
  inOpen[startIdx] = 1;

  const dirs: [number, number, number][] = [
    [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
    [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414],
  ];

  let found = false;
  while (open.length > 0) {
    let bestPos = 0;
    let cur = open[0];
    let bestF = fScore[cur];
    for (let i = 1; i < open.length; i++) {
      const idx = open[i];
      if (fScore[idx] < bestF) {
        bestF = fScore[idx];
        cur = idx;
        bestPos = i;
      }
    }
    if (cur === goalIdx) {
      found = true;
      break;
    }
    open.splice(bestPos, 1);
    inOpen[cur] = 0;
    closed[cur] = 1;

    const cx = cur % NAV_COLS;
    const cy = Math.floor(cur / NAV_COLS);

    for (const [dx, dy, cost] of dirs) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx < 0 || nx >= NAV_COLS || ny < 0 || ny >= NAV_ROWS) continue;
      const nIdx = ny * NAV_COLS + nx;
      if (closed[nIdx] || blocked[nIdx]) continue;
      // Prevent corner clipping through diagonal building edges
      if (dx !== 0 && dy !== 0) {
        if (blocked[cy * NAV_COLS + nx] || blocked[ny * NAV_COLS + cx]) continue;
      }
      const tentative = gScore[cur] + cost;
      if (tentative < gScore[nIdx]) {
        cameFrom[nIdx] = cur;
        gScore[nIdx] = tentative;
        fScore[nIdx] = tentative + h(nx, ny);
        if (!inOpen[nIdx]) {
          open.push(nIdx);
          inOpen[nIdx] = 1;
        }
      }
    }
  }

  if (!found) {
    return [goal];
  }

  // Reconstruct cell path
  const cells: NavCell[] = [];
  let cur = goalIdx;
  while (cur !== -1 && cur !== startIdx) {
    cells.push({ nx: cur % NAV_COLS, ny: Math.floor(cur / NAV_COLS) });
    cur = cameFrom[cur];
  }
  cells.push(s);
  cells.reverse();

  // String-pull (remove redundant collinear / LOS waypoints)
  const smooth: NavCell[] = [cells[0]];
  let anchor = 0;
  while (anchor < cells.length - 1) {
    let farthest = anchor + 1;
    for (let i = cells.length - 1; i > anchor + 1; i--) {
      if (hasLineOfSight(cells[anchor], cells[i], blocked)) {
        farthest = i;
        break;
      }
    }
    smooth.push(cells[farthest]);
    anchor = farthest;
  }

  // Convert intermediate cells to world points and end cleanly on exact `goal`
  const pts: Vec2[] = [];
  for (let i = 1; i < smooth.length - 1; i++) {
    pts.push(navToWorld(smooth[i].nx, smooth[i].ny));
  }
  pts.push(goal);
  return pts;
}

/**
 * Picks a charming "right in the way" cat sitting spot just beside a station's entry
 * (never inside the building collider, always on a walkable spot near the worker's feet).
 */
export function findCatInTheWaySpot(
  station: PlacedObject,
  objects: PlacedObject[],
  terrain: FarmTerrain
): Vec2 {
  const base = tileToWorld(station.gx, station.gy);
  const blocked = buildBlockedGrid(objects, terrain);
  // Preferred offsets in front/beside the station entry
  const candidates: Vec2[] = [
    { x: base.x + 28, y: base.y + 52 },
    { x: base.x - 32, y: base.y + 48 },
    { x: base.x + 56, y: base.y + 24 },
    { x: base.x - 54, y: base.y + 22 },
  ];
  for (const c of candidates) {
    const cell = worldToNav(c.x, c.y);
    if (!blocked[cell.ny * NAV_COLS + cell.nx]) {
      return c;
    }
  }
  const fallback = nearestWalkable(worldToNav(base.x + 24, base.y + 56), blocked);
  return navToWorld(fallback.nx, fallback.ny);
}
