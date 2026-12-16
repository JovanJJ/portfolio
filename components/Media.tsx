import Image from "next/image";
import type { Asset } from "../content/images";

export function Media({ asset, label, kind, sizes }: {
  asset: Asset | null;
  label: string;
  kind: "portrait" | "project";
  sizes: string;
}) {
  return (
    <div className={`media media-${kind}`}>
      {asset ? (
        <Image
          src={asset.src}
          alt={asset.temporary ? "" : asset.alt ?? ""}
          fill
          sizes={sizes}
          preload={kind === "portrait"}
          style={{ objectPosition: asset.position }}
        />
      ) : <span aria-hidden="true">{label}</span>}
    </div>
  );
}
