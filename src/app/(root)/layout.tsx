import Header from "@/components/Header";
import React from "react";

interface Props {
  children: React.ReactNode;
}

const Layout: React.FC<Props> = (props) => {
  return (
    <main className="min-h-screen text-gray-400">
      <Header />
      <div className="container py-10">{props.children}</div>
    </main>
  );
};

export default Layout;
