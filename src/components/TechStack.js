"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useMotionValue, useTransform } from "framer-motion";
import styles from "./styles/TechStack.module.css";


/* Inline SVG icons for each technology */
function JavaIcon() {
  return (
    <svg viewBox="0 0 128 128">
      <path fill="#0074BD" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zM44.629 84.455s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z"/>
      <path fill="#EA2D2E" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z"/>
      <path fill="#0074BD" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zM90.609 93.041c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z"/>
      <path fill="#EA2D2E" d="M76.491 1.587S89.459 14.563 64.188 33.188c-20.389 15.021-4.453 23.573.001 33.362-11.907-10.738-20.666-20.18-14.752-28.975C58.147 24.053 81.1 18.477 76.491 1.587z"/>
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg viewBox="0 0 128 128">
      <g fill="#61DAFB">
        <circle cx="64" cy="64" r="11.4"/>
        <path d="M107.3 45.2c-2.2-.8-4.5-1.6-6.9-2.3.6-2.4 1.1-4.8 1.5-7.1 2.1-13.2-.2-22.5-6.6-26.1-1.9-1.1-4-1.6-6.4-1.6-7 0-15.9 5.2-24.9 13.9-9-8.7-17.9-13.9-24.9-13.9-2.4 0-4.5.5-6.4 1.6-6.4 3.7-8.7 13-6.6 26.1.4 2.3.9 4.7 1.5 7.1-2.4.7-4.7 1.4-6.9 2.3C8.2 50 1.4 56.6 1.4 64s6.9 14 19.3 18.8c2.2.8 4.5 1.6 6.9 2.3-.6 2.4-1.1 4.8-1.5 7.1-2.1 13.2.2 22.5 6.6 26.1 1.9 1.1 4 1.6 6.4 1.6 7.1 0 16-5.2 24.9-13.9 9 8.7 17.9 13.9 24.9 13.9 2.4 0 4.5-.5 6.4-1.6 6.4-3.7 8.7-13 6.6-26.1-.4-2.3-.9-4.7-1.5-7.1 2.4-.7 4.7-1.4 6.9-2.3 12.5-4.8 19.3-11.4 19.3-18.8s-6.8-14-19.3-18.8zM92.5 14.7c4.1 2.4 5.5 9.8 3.8 20.3-.3 2.1-.8 4.3-1.4 6.6-5.2-1.2-10.7-2-16.5-2.5-3.4-4.8-6.9-9.1-10.4-13 7.4-7.3 14.9-12.3 21-12.3 1.3 0 2.5.3 3.5.9zM81.3 74c-1.8 3.2-3.9 6.4-6.1 9.6-3.7.3-7.4.4-11.2.4-3.9 0-7.6-.1-11.2-.4-2.2-3.2-4.2-6.4-6-9.6-1.9-3.3-3.7-6.7-5.3-10 1.6-3.3 3.4-6.7 5.3-10 1.8-3.2 3.9-6.4 6.1-9.6 3.7-.3 7.4-.4 11.2-.4 3.9 0 7.6.1 11.2.4 2.2 3.2 4.2 6.4 6 9.6 1.9 3.3 3.7 6.7 5.3 10-1.7 3.3-3.4 6.6-5.3 10zm8.3-3.3c1.5 3.5 2.7 6.9 3.8 10.3-3.4.8-7 1.4-10.8 1.9 1.2-1.9 2.5-3.9 3.6-6 1.2-2.1 2.3-4.2 3.4-6.2zM64 97.8c-2.4-2.6-4.7-5.4-6.9-8.3 2.3.1 4.6.2 6.9.2s4.6-.1 6.9-.2c-2.2 2.9-4.5 5.7-6.9 8.3zm-18.6-15c-3.8-.5-7.4-1.1-10.8-1.9 1.1-3.3 2.3-6.8 3.8-10.3 1.1 2 2.2 4.1 3.4 6.1 1.2 2.2 2.4 4.1 3.6 6.1zm-7-25.5c-1.5-3.5-2.7-6.9-3.8-10.3 3.4-.8 7-1.4 10.8-1.9-1.2 1.9-2.5 3.9-3.6 6-1.2 2.1-2.3 4.2-3.4 6.2zM64 30.2c2.4 2.6 4.7 5.4 6.9 8.3-2.3-.1-4.6-.2-6.9-.2s-4.6.1-6.9.2c2.2-2.9 4.5-5.7 6.9-8.3zm22.2 21l-3.6-6c3.8.5 7.4 1.1 10.8 1.9-1.1 3.3-2.3 6.8-3.8 10.3-1.1-2.1-2.2-4.2-3.4-6.2zM31.7 35c-1.7-10.5-.3-17.9 3.8-20.3 1-.6 2.2-.9 3.5-.9 6 0 13.5 4.9 21 12.3-3.5 3.8-7 8.2-10.4 13-5.8.5-11.3 1.4-16.5 2.5-.6-2.3-1-4.5-1.4-6.6zM7 64c0-4.7 5.7-9.7 15.7-13.4 2-.8 4.2-1.5 6.4-2.1 1.6 5 3.6 10.3 6 15.6-2.4 5.3-4.5 10.5-6 15.5C15.3 75.6 7 69.6 7 64zm28.5 49.3c-4.1-2.4-5.5-9.8-3.8-20.3.3-2.1.8-4.3 1.4-6.6 5.2 1.2 10.7 2 16.5 2.5 3.4 4.8 6.9 9.1 10.4 13-7.4 7.3-14.9 12.3-21 12.3-1.3 0-2.5-.3-3.5-.9zM96.3 93c1.7 10.5.3 17.9-3.8 20.3-1 .6-2.2.9-3.5.9-6 0-13.5-4.9-21-12.3 3.5-3.8 7-8.2 10.4-13 5.8-.5 11.3-1.4 16.5-2.5.6 2.3 1 4.5 1.4 6.6zm9-15.6c-2 .8-4.2 1.5-6.4 2.1-1.6-5-3.6-10.3-6-15.6 2.4-5.3 4.5-10.5 6-15.5 13.8 4 22.1 10 22.1 15.6 0 4.7-5.8 9.7-15.7 13.4z"/>
      </g>
    </svg>
  );
}

function NodeIcon() {
  return (
    <svg viewBox="0 0 128 128">
      <path fill="#83CD29" d="M112.771 30.334L68.674 4.729c-2.781-1.584-6.402-1.584-9.205 0L14.901 30.334C12.031 31.985 10 35.088 10 38.407v51.142c0 3.319 2.084 6.423 4.954 8.083l11.775 6.688c5.628 2.772 7.617 2.772 10.178 2.772 8.333 0 13.093-5.039 13.093-13.828v-50.49c0-.713-.371-1.774-1.071-1.774h-5.623c-.712 0-2.306 1.061-2.306 1.773v50.49c0 3.896-3.524 7.773-10.11 4.48L18.723 91.73c-.424-.23-.723-.693-.723-1.181V38.407c0-.482.555-.966.982-1.213l44.424-25.561c.415-.235 1.025-.235 1.439 0l43.882 25.555c.42.253.272.722.272 1.219v51.142c0 .488.183.963-.232 1.198l-44.086 25.576c-.378.227-.847.227-1.261 0l-11.307-6.749c-.341-.198-.746-.269-1.073-.086-3.146 1.783-3.726 2.02-6.677 3.043-.726.253-1.797.692.41 1.929l14.798 8.754a9.294 9.294 0 004.647 1.246c1.642 0 3.25-.426 4.667-1.246l43.885-25.582c2.87-1.672 4.23-4.764 4.23-8.083V38.407c0-3.319-1.36-6.414-4.229-8.073zM77.91 81.445c-11.726 0-14.309-3.235-15.17-9.066-.1-.628-.633-1.379-1.272-1.379h-5.731c-.71 0-1.279.86-1.279 1.566 0 7.466 4.059 16.512 23.453 16.512 14.039 0 22.088-5.455 22.088-15.109 0-9.572-6.467-12.084-20.082-13.886-13.762-1.819-15.16-2.738-15.16-5.962 0-2.658 1.184-6.203 11.374-6.203 9.105 0 12.461 1.954 13.842 8.091.118.577.645 1.006 1.235 1.006h5.78c.378 0 .647-.207.895-.473.249-.285.295-.637.246-1.019-1.176-9.263-8.281-14.739-21.996-14.739-12.588 0-20.101 5.334-20.101 14.271 0 9.698 7.506 12.378 19.622 13.577 14.505 1.422 15.633 3.542 15.633 6.395 0 4.955-3.978 7.065-13.309 7.065z"/>
    </svg>
  );
}

function ExpressIcon() {
  return (
    <svg viewBox="0 0 128 128">
      <path fill="#a0a0a0" d="M126.67 98.44c-4.56 1.16-7.38.05-9.91-3.75-5.68-8.51-11.95-16.63-18-24.9-.78-1.07-1.59-2.12-2.6-3.45C89.33 76 82.74 85.6 76.17 95.15c-2.23 3.24-4.85 4.77-8.92 3.57l24.39-32.7-22.34-30.18c4.58-.68 7.44.64 10.15 4.18 5.3 6.93 11.08 13.51 17.13 20.86 6.15-7.53 11.98-14.6 17.36-21.13 2.21-2.68 4.55-4.16 8.29-3.25L101.54 62l25.13 36.44zM1.33 61.74c.72-3.61 1.2-7.29 2.2-10.83 6-21.43 30.6-30.34 47.5-17.06C60.93 41.64 63.39 52.62 62.9 65H7.1c-.84 22.21 15.15 35.62 35.53 28.78 7.15-2.4 11.36-8 13.47-15 1.07-3.51 2.84-4.06 6.14-3.06-1.69 8.76-5.52 16.08-13.52 20.66-12 6.86-29.13 5.24-38.59-4.14C2.95 85.29.75 76.79.6 67.49c-.01-.66 0-1.33 0-2v-3.75zM7.2 60.25h50.38c-.34-15.72-10.86-26.89-25-26.89-14.64 0-24.66 11.15-25.38 26.89z"/>
    </svg>
  );
}

function MongoIcon() {
  return (
    <svg viewBox="0 0 128 128">
      <path fill="#439934" fillRule="evenodd" d="M90.491 57.282c-.37-4.79-1.86-9.12-3.89-12.14-3.19-5.16-7.1-9.59-11.19-13.39-2.92-2.97-6.22-5.69-8.65-9.05C64.731 19.702 63.09 16.562 61.63 13c-.09-.22-.21-.32-.22-.32s-.13.1-.22.32c-1.46 3.56-3.1 6.702-5.1 9.702-2.43 3.36-5.73 6.08-8.65 9.05-4.1 3.8-8.01 8.23-11.19 13.39-2.03 3.02-3.52 7.35-3.89 12.14-.55 7.11.78 13.49 3.49 18.57 2.75 5.36 6.47 9.47 10.42 13.5 2.49 2.27 4.88 4.64 7.22 7.14 1.58 1.51 2.67 2.78 3.68 4.38.91 1.21 1.65 2.56 2.36 3.94.52 1.27.87 2.55 1.23 3.86l.17.52c.67-.82 1.05-1.98 1.42-3.2.36-1.31.71-2.59 1.23-3.86.71-1.38 1.45-2.73 2.36-3.94 1.01-1.6 2.1-2.87 3.68-4.38 2.34-2.5 4.73-4.87 7.22-7.14 3.95-4.03 7.67-8.14 10.42-13.5 2.71-5.08 4.04-11.46 3.49-18.57zM64.09 85.91c-.42 0-.76-.31-.83-.73l-1.3-12.04c-.07-.35.14-.72.49-.84.35-.12.76-.02.97.29l5.94 8.87c.21.3.16.72-.11.96a.818.818 0 01-.42.16L64.09 85.91z"/>
    </svg>
  );
}

function MySQLIcon() {
  return (
    <svg viewBox="0 0 128 128">
      <path fill="#00618A" d="M2.001 90.458h4.108V74.235l6.36 13.426c.628 1.352 1.463 1.837 3.123 1.837 1.66 0 2.462-.485 3.089-1.837l6.36-13.426v16.223h4.108V72.071c0-1.54-.99-2.31-2.266-2.31h-2.266c-1.155 0-1.859.397-2.354 1.485l-6.337 13.778-6.337-13.778c-.495-1.088-1.199-1.485-2.354-1.485H3.97c-1.276 0-2.266.77-2.266 2.31v18.387zM32.488 75.471h-4.39v-3.96c0-1.21-.879-2.134-2.084-2.134h-.308c-1.205 0-2.084.924-2.084 2.134v3.96h-1.452c-.44 0-.88.22-.88.66v2.134c0 .44.44.66.88.66h1.452v6.336c0 3.234 2.334 5.197 5.568 5.197h3.298c.44 0 .88-.22.88-.66V87.55c0-.44-.44-.66-.88-.66h-2.288c-1.205 0-2.192-.979-2.192-2.134v-6.336h4.39c.44 0 .88-.22.88-.66v-2.134c.11-.44-.33-.66-.77-.66z"/>
      <path fill="#E48E00" d="M47.703 89.186c2.112-.594 3.65-2.508 3.65-5.192 0-4.136-2.772-6.413-7.128-6.413H39.38c-1.276 0-2.266.77-2.266 2.31v10.567c0 1.54.99 2.31 2.266 2.31h5.085c4.576 0 7.568-2.277 7.568-6.809 0-3.124-1.826-4.999-4.33-5.544v2.771zm-6.215-8.144h3.828c1.848 0 3.298.968 3.298 2.937 0 2.024-1.45 2.937-3.298 2.937h-3.828v-5.874zm4.048 12.956h-4.048v-3.718c0-1.21.879-2.156 2.112-2.156h1.936c1.936 0 3.408.924 3.408 2.937s-1.472 2.937-3.408 2.937zM57.688 90.722c4.686 0 7.611-3.168 7.611-7.304s-2.925-7.304-7.611-7.304c-4.686 0-7.612 3.168-7.612 7.304s2.926 7.304 7.612 7.304zm0-3.454c-2.222 0-3.386-1.826-3.386-3.85 0-2.024 1.164-3.85 3.386-3.85 2.222 0 3.386 1.826 3.386 3.85 0 2.024-1.164 3.85-3.386 3.85z"/>
    </svg>
  );
}

function RestApiIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16M4 12h16M4 18h8"/>
      <circle cx="19" cy="18" r="3"/>
      <path d="M19 15v-2"/>
    </svg>
  );
}

function DockerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.185m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185h-2.119a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.185m2.93 2.715h2.118a.187.187 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.187.187 0 00.184-.185V9.006a.186.186 0 00-.185-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.186.186 0 00.185-.185V9.006a.185.185 0 00-.185-.186h-2.119a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.186.186 0 00-.185-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0-2.716h2.119a.187.187 0 00.185-.186V6.29a.186.186 0 00-.185-.185h-2.119a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.185m9.9 5.236c-.065-.005-.13-.01-.192-.016h-11.23a.186.186 0 00-.185.185c-.015.46-.032 1.488.163 2.502.375 1.94 1.572 3.67 3.518 4.706a9.55 9.55 0 004.996 1.144 9.176 9.176 0 005.474-1.802 8.784 8.784 0 002.824-4.57 6.47 6.47 0 00.272-1.954.188.188 0 00-.13-.178 8.077 8.077 0 01-1.748-.823c-.347-.216-.62-.486-.816-.8a1.693 1.693 0 01-.228-.696c-.02-.27-.08-.507-.15-.718a3.298 3.298 0 00-.918-1.393 2.122 2.122 0 00-1.63-.591M4.773 14.868a1.182 1.182 0 11.002-2.364 1.182 1.182 0 01-.002 2.364"/>
    </svg>
  );
}

function NextjsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.986 24C5.367 24 0 18.633 0 12S5.367 0 11.986 0s11.986 5.367 11.986 12-5.367 12-11.986 12zm0-23.04c-6.096 0-11.04 4.944-11.04 11.04s4.944 11.04 11.04 11.04 11.04-4.944 11.04-11.04-4.944-11.04-11.04-11.04zm4.07 16.584l-5.63-8.815H8.384v8.816h2.04v-6.315l4.898 7.747c.22-.1.442-.204.665-.32l-1.93-3.113zm1.618-8.816h2.04v8.816h-2.04z" />
    </svg>
  );
}

function SpringBootIcon() {
  return (
    <svg viewBox="0 0 128 128">
      <path fill="#6DB33F" d="M125.132 50.81c-6.853-33.824-39.736-55.704-73.56-48.85C17.747 8.812-4.133 41.696 2.72 75.52c6.853 33.824 39.736 55.704 73.56 48.85 33.824-6.853 55.704-39.736 48.85-73.56zm-17.777 5.101l-10.74 3.79c1.942 9.096-1.572 18.575-8.498 24.382-7.531 6.315-18.179 7.785-27.166 3.754l-5.69 11.238c14.282 6.421 31.258 4.148 43.155-5.836 10.963-9.199 16.599-24.321 13.435-39.068l-4.496 1.74zm-22.186 20.312c5.086-4.267 7.625-11.222 6.182-17.925-1.921-8.917-10.771-14.568-19.689-12.647-8.918 1.921-14.568 10.77-12.647 19.689 1.442 6.702 7.026 11.536 13.682 12.332l-1.099 2.169-23.77-5.118c-.895-4.156-.372-8.583 1.83-12.392 3.655-6.331 10.598-9.845 17.808-9.35l5.228-10.32c-11.455-.788-22.482 4.793-28.324 14.908-3.522 6.1-4.32 13.161-2.738 19.789l-5.602-1.206c.036-.312.062-.627.062-.949 0-7.794-6.321-14.116-14.115-14.116-7.795 0-14.116 6.321-14.116 14.116 0 7.794 6.321 14.115 14.116 14.115 2.188 0 4.262-.497 6.126-1.385l23.109 4.975c-.352 1.353-.615 2.766-.757 4.238-1.077 11.246 6.071 21.611 16.91 24.524l5.127-10.123c-6.732-1.808-11.168-8.232-10.5-15.342.361-3.766 2.05-7.142 4.678-9.56l19.539 4.207c1.393.3 2.825.325 4.22.067l4.786-9.45c-2.89.54-5.917.433-8.847-.197l-15.011-3.232zm-67.653 14.777c-3.146 0-5.696-2.55-5.696-5.696s2.55-5.696 5.696-5.696 5.696 2.55 5.696 5.696-2.55 5.696-5.696 5.696z"/>
    </svg>
  );
}

const techItems = [
  { name: "Java", category: "Language", Icon: JavaIcon, bg: "rgba(0, 116, 189, 0.1)", color: "#3b82f6" },
  { name: "Spring Boot", category: "Backend", Icon: SpringBootIcon, bg: "rgba(109, 179, 63, 0.1)", color: "#22c55e" },
  { name: "React.js", category: "Frontend", Icon: ReactIcon, bg: "rgba(97, 218, 251, 0.1)", color: "#06b6d4" },
  { name: "Next.js", category: "Full-Stack", Icon: NextjsIcon, bg: "rgba(255, 255, 255, 0.1)", color: "#f4f4f5" },
  { name: "Node.js", category: "Runtime", Icon: NodeIcon, bg: "rgba(131, 205, 41, 0.1)", color: "#4ade80" },
  { name: "Express.js", category: "Backend", Icon: ExpressIcon, bg: "rgba(160, 160, 160, 0.1)", color: "#a1a1aa" },
  { name: "MongoDB", category: "Database", Icon: MongoIcon, bg: "rgba(67, 153, 52, 0.1)", color: "#10b981" },
  { name: "MySQL", category: "Database", Icon: MySQLIcon, bg: "rgba(0, 97, 138, 0.1)", color: "#0284c7" },
  { name: "Docker", category: "DevOps", Icon: DockerIcon, bg: "rgba(36, 150, 237, 0.1)", color: "#3b82f6" },
  { name: "REST APIs", category: "Protocol", Icon: RestApiIcon, bg: "rgba(56, 189, 248, 0.1)", color: "#38bdf8" }
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function TechStack() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-80px" });
  
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handleMediaChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  // Physics Simulation
  useEffect(() => {
    if (reducedMotion || !mounted || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = 0;
    let height = 0;

    // Mouse coordinates tracker
    const mouse = { x: -1000, y: -1000, active: false };

    // Setup dimensions and support retina displays (High DPI)
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize bubbles with spacing to prevent immediate cluster overlap
    const radius = 64; // Bubble radius
    const bubbles = techItems.map((item, idx) => {
      // Grid positioning layout for initial scatter
      const cols = 5;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const startX = width * 0.15 + col * (width * 0.17);
      const startY = height * 0.25 + row * (height * 0.35);

      return {
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius,
        name: item.name,
        category: item.category,
        color: item.color,
        mass: 1
      };
    });

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.active = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Simulation loop
    const updatePhysics = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw dynamic connection web
      for (let i = 0; i < bubbles.length; i++) {
        for (let j = i + 1; j < bubbles.length; j++) {
          const b1 = bubbles[i];
          const b2 = bubbles[j];
          const dx = b2.x - b1.x;
          const dy = b2.y - b1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 190) {
            ctx.strokeStyle = `rgba(129, 140, 248, ${0.12 * (1 - dist / 190)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(b1.x, b1.y);
            ctx.lineTo(b2.x, b2.y);
            ctx.stroke();
          }
        }
      }

      // 2. Update physics parameters
      bubbles.forEach((bubble) => {
        // Apply velocity
        bubble.x += bubble.vx;
        bubble.y += bubble.vy;

        // Bounce off walls with margin
        if (bubble.x - bubble.radius < 0) {
          bubble.x = bubble.radius;
          bubble.vx *= -1;
        } else if (bubble.x + bubble.radius > width) {
          bubble.x = width - bubble.radius;
          bubble.vx *= -1;
        }

        if (bubble.y - bubble.radius < 0) {
          bubble.y = bubble.radius;
          bubble.vy *= -1;
        } else if (bubble.y + bubble.radius > height) {
          bubble.y = height - bubble.radius;
          bubble.vy *= -1;
        }

        // Cursor interaction (repulsion)
        if (mouse.active) {
          const dx = bubble.x - mouse.x;
          const dy = bubble.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const forceRadius = 160;

          if (dist < forceRadius) {
            const force = (forceRadius - dist) / forceRadius;
            const angle = Math.atan2(dy, dx);
            const pushX = Math.cos(angle) * 7.5 * force;
            const pushY = Math.sin(angle) * 7.5 * force;
            // Lerp velocity to scatter
            bubble.vx += (pushX - bubble.vx) * 0.15;
            bubble.vy += (pushY - bubble.vy) * 0.15;
          }
        }

        // Apply friction to prevent infinite velocity compounding
        const speed = Math.sqrt(bubble.vx * bubble.vx + bubble.vy * bubble.vy);
        const maxSpeed = 2.2;
        if (speed > maxSpeed) {
          bubble.vx *= 0.97;
          bubble.vy *= 0.97;
        }

        // General ambient floating force
        if (speed < 0.25) {
          bubble.vx += (Math.random() - 0.5) * 0.08;
          bubble.vy += (Math.random() - 0.5) * 0.08;
        }

        // 3. Draw bubble
        ctx.save();
        
        // Draw shadow glow matching color accent
        ctx.shadowColor = bubble.color;
        ctx.shadowBlur = 14;
        
        // Circular borders
        ctx.strokeStyle = `rgba(${bubble.color === "#f4f4f5" ? "255, 255, 255" : hexToRgb(bubble.color)}, 0.45)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.shadowBlur = 0; // Reset shadow for inner elements

        // Fill glass background
        ctx.fillStyle = "rgba(18, 18, 20, 0.88)";
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius - 1, 0, Math.PI * 2);
        ctx.fill();

        // Accent glowing core dot
        ctx.fillStyle = bubble.color;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y - 20, 5, 0, Math.PI * 2);
        ctx.fill();

        // Draw texts
        ctx.font = "bold 13.5px 'Space Grotesk', sans-serif";
        ctx.fillStyle = "#fafafa";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(bubble.name, bubble.x, bubble.y + 5);

        ctx.font = "600 8.5px 'Inter', sans-serif";
        ctx.fillStyle = "#a1a1aa";
        ctx.fillText(bubble.category.toUpperCase(), bubble.x, bubble.y + 24);

        ctx.restore();
      });

      // 4. Resolve Bubble-to-Bubble collisions (Elastic collision physics)
      for (let i = 0; i < bubbles.length; i++) {
        for (let j = i + 1; j < bubbles.length; j++) {
          const b1 = bubbles[i];
          const b2 = bubbles[j];
          const dx = b2.x - b1.x;
          const dy = b2.y - b1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = b1.radius + b2.radius;

          if (dist < minDist) {
            // Correct position overlap instantly to prevent bubbles gluing together
            const overlap = minDist - dist;
            const nx = dx / dist;
            const ny = dy / dist;

            b1.x -= nx * overlap * 0.5;
            b1.y -= ny * overlap * 0.5;
            b2.x += nx * overlap * 0.5;
            b2.y += ny * overlap * 0.5;

            // Compute standard 1D elastic collision impulses along collision normal
            const kx = b1.vx - b2.vx;
            const ky = b1.vy - b2.vy;
            const impulse = 2 * (nx * kx + ny * ky) / (b1.mass + b2.mass);

            b1.vx -= impulse * nx * b2.mass;
            b1.vy -= impulse * ny * b2.mass;
            b2.vx += impulse * nx * b1.mass;
            b2.vy += impulse * ny * b1.mass;
          }
        }
      }

      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    updatePhysics();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [reducedMotion, mounted]);

  // Utility to convert hex colors to rgb for custom opacity border glow
  const hexToRgb = (hex) => {
    const bigint = parseInt(hex.replace("#", ""), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `${r}, ${g}, ${b}`;
  };

  return (
    <section id="tech" className={styles.techSection} ref={containerRef}>
      <div className={styles.header}>
        <motion.div className={styles.label} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          Tech Stack
        </motion.div>
        <motion.h2 className={styles.title} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
          Tools I work with.
        </motion.h2>
        <motion.p className={styles.subtitle} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }}>
          Languages, frameworks, and databases I use to build reliable, performant applications.
        </motion.p>
      </div>

      {reducedMotion ? (
        // Standard Accessible Layout Fallback
        <div className={styles.grid}>
          {techItems.map((item, i) => (
            <TechCard key={item.name} item={item} index={i} isInView={isInView} />
          ))}
        </div>
      ) : (
        // Premium Physics Canvas Simulation
        <motion.div 
          className={styles.canvasContainer}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <canvas ref={canvasRef} className={styles.canvas} />
          <div className={styles.instructions}>Move cursor near to scatter bubbles</div>
        </motion.div>
      )}
    </section>
  );
}

function TechCard({ item, index, isInView }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useTransform(y, [0, 1], [15, -15]);
  const rotateY = useTransform(x, [0, 1], [-15, 15]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      className={styles.card}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={index}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.05 }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
    >
      <div className={styles.iconWrap} style={{ background: item.bg }}>
        <item.Icon />
      </div>
      <div>
        <div className={styles.cardName}>{item.name}</div>
        <div className={styles.cardCategory}>{item.category}</div>
      </div>
    </motion.div>
  );
}

