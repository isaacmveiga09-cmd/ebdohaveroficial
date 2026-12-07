import brasaoAsset from "@/assets/brasao_exercito.png.asset.json";

export function Brasao({ className }: { className?: string }) {
  return (
    <img
      src={brasaoAsset.url}
      alt="Brasão do Exército Brasileiro"
      className={className}
      draggable={false}
    />
  );
}
