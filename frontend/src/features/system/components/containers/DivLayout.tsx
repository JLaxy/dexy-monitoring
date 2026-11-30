import type { CSSProperties, ReactNode } from "react";

export default function DivLayout({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`w-full p-4 sm:p-6 md:p-8 lg:p-12 ${className} flex //flex-1`} style={style}>
      {children}
    </div>
  );
}
