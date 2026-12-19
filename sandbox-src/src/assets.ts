import type { ManifestBuilding, ManifestData } from "./types";

class AssetStore {
  public manifest: ManifestData | null = null;
  public buildingMap = new Map<string, ManifestBuilding>();
  private images = new Map<string, HTMLImageElement>();
  private loading = new Map<string, Promise<HTMLImageElement | null>>();
  private listeners = new Set<() => void>();

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify() {
    for (const fn of this.listeners) fn();
  }

  public async loadManifest(): Promise<ManifestData> {
    if (this.manifest) return this.manifest;
    const res = await fetch("./assets/manifest.json");
    if (!res.ok) throw new Error("Kunde inte ladda manifest.json");
    const data = (await res.json()) as ManifestData;
    this.manifest = data;
    this.buildingMap.clear();
    for (const b of data.buildings) {
      this.buildingMap.set(b.id, b);
    }
    this.notify();
    return data;
  }

  public getBuildingMeta(id: string): ManifestBuilding | undefined {
    return this.buildingMap.get(id);
  }

  public getImage(relPath: string): HTMLImageElement | null {
    const existing = this.images.get(relPath);
    if (existing && existing.complete && existing.naturalWidth > 0) {
      return existing;
    }
    if (!this.loading.has(relPath)) {
      const url = relPath.startsWith("./") ? relPath : `./${relPath}`;
      const p = new Promise<HTMLImageElement | null>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          this.images.set(relPath, img);
          this.loading.delete(relPath);
          this.notify();
          resolve(img);
        };
        img.onerror = () => {
          this.loading.delete(relPath);
          resolve(null);
        };
        img.src = url;
      });
      this.loading.set(relPath, p);
    }
    return null;
  }

  public preload(paths: string[]): Promise<void> {
    return Promise.all(
      paths.map((p) => {
        if (this.images.has(p)) return Promise.resolve();
        this.getImage(p);
        return this.loading.get(p)?.then(() => {}) ?? Promise.resolve();
      })
    ).then(() => {});
  }
}

export const assets = new AssetStore();
