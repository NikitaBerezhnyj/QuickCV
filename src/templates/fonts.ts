import { Font } from "@react-pdf/renderer";

export const FONT_FAMILY = "SourceSans3";

export const registerFonts = (dir = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/fonts`) => {
  Font.register({
    family: FONT_FAMILY,
    fonts: [
      { src: `${dir}/SourceSans3_400Regular.ttf`, fontWeight: 400 },
      { src: `${dir}/SourceSans3_600SemiBold.ttf`, fontWeight: 600 },
      { src: `${dir}/SourceSans3_700Bold.ttf`, fontWeight: 700 }
    ]
  });
  Font.registerHyphenationCallback(word => [word]);
};
