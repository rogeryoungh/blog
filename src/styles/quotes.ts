import { fontData } from 'astro:assets';

// U+2019 is also the English apostrophe. Use proportional single quotes even
// in Chinese prose, without changing the spacing of other CJK punctuation.
const latin = fontData['--font-noto-serif-sc'].find(face => face.subset === 'latin')!;
export const quoteFace = `@font-face {
	font-family: 'Noto Serif SC Quotes';
	src: url("${latin.src[0].url}");
	font-weight: ${latin.weight};
	font-display: swap;
	unicode-range: U+2018-2019;
	font-feature-settings: 'palt';
}`;
