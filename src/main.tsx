import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { Preloader } from "./components/Preloader";
import { EnquiryPopup } from "./components/EnquiryPopup";
import { GalleryPage } from "./components/GalleryPage";
import { MediaPage } from "./components/MediaPage";
import { MediaNavLink } from "./components/MediaNavLink";
import { Testimonials } from "./components/Testimonials";
import { VideoGallery } from "./components/VideoGallery";
import "./index.css";

const path = window.location.pathname.replace(/\/$/, "");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Preloader />
    {path === "/gallery" ? (
      <GalleryPage />
    ) : path === "/media" ? (
      <MediaPage />
    ) : (
      <>
        <App />
        <EnquiryPopup />
        <Testimonials />
        <VideoGallery />
      </>
    )}
    <MediaNavLink />
  </StrictMode>
);