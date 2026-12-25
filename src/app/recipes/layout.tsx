import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recipes - Michael Vinh Xuan Thanh",
  description: "Recipes from Michael Vinh Xuan Thanh."
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>{children}</>
  );
}
