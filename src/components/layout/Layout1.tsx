import React from "react";
import Header from "./Header.main";
import Footer from "./Footer.main";
import Heading from "../common/Heading";
import SmartsuppChat from "../features/SmartsuppChat";
import { DEFAULT_META_DESCRIPTION, DEFAULT_META_KEYWORDS, SITE_NAME } from "@/lib/site-content";

type Props = {
  children: React.ReactNode;
};

const Layout1: React.FC<Props> = ({ children }) => {
  return (
    <div className="site-shell">
      <Heading
        title={`${SITE_NAME} | International freight & cargo logistics`}
        description={DEFAULT_META_DESCRIPTION}
        keywords={DEFAULT_META_KEYWORDS}
      />
      <Header />
      <main className="w-full max-w-full overflow-x-hidden">{children}</main>
      <Footer />
      <SmartsuppChat />
    </div>
  );
};

export default Layout1;
