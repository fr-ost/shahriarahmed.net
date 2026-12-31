import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { person, site } from "@/data/portfolio";
import { INK, markLetter, SUN } from "@/lib/brand";

/**
 * Shared renderer for the Open Graph and Twitter/X share images: the first
 * screen of the home page. The picture (portrait, disc and wells) is ready-made
 * by `npm run images`; the words are set here, from the site's data.
 */

const asset = (path: string) => readFile(join(process.cwd(), "assets", path));

const [text, display, picture] = await Promise.all([
  asset("fonts/AnekLatin-Medium.woff"),
  asset("fonts/AnekLatin-Display.woff"),
  asset("og/picture.jpg"),
]);

const pictureSrc = `data:image/jpeg;base64,${picture.toString("base64")}`;
const markSrc = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="${SUN}"/><path d="${markLetter}" fill="${INK}"/></svg>`,
).toString("base64")}`;

export function renderSocialImage(size: { width: number; height: number }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "0 0 0 64px",
        background: "#ffffff",
        color: INK,
        fontFamily: "Anek",
        fontSize: 34,
        fontWeight: 500,
        letterSpacing: -0.4,
        lineHeight: 1.32,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
      <img
        src={pictureSrc}
        width={size.width}
        height={size.height}
        alt=""
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: 82,
          fontFamily: "Anek Display",
          fontSize: 148,
          fontWeight: 700,
          letterSpacing: -7.4,
          lineHeight: 0.86,
        }}
      >
        <span>{person.givenName}</span>
        <span>{person.familyName}</span>
      </div>
      <div style={{ display: "flex", width: 540, marginTop: 30 }}>
        {`${person.field} researcher, and ${person.jobTitle} of ${person.company}`}
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          bottom: 52,
          display: "flex",
          alignItems: "center",
          fontSize: 30,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
        <img src={markSrc} width={46} height={46} alt="" style={{ marginRight: 16 }} />
        {site.domain}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Anek", data: text, weight: 500, style: "normal" },
        { name: "Anek Display", data: display, weight: 700, style: "normal" },
      ],
    },
  );
}
