import { componentDataByCssVariable } from 'virtual:astro:assets/fonts/internal';
import theme from '../styles/giscus.css?inline';
import { quoteFace } from '../styles/quotes';

// The iframe needs the same @font-face rules (including unicode-range) as Astro's <Font>.
export function GET() {
	const css = componentDataByCssVariable.get('--font-noto-serif-sc')!.css + quoteFace;
	// The local iframe uses deployed fonts. Astro dev prefixes each content hash
	// with the family, weight, style and optional subset; builds omit that prefix.
	const fonts = import.meta.env.DEV
		? css.replace(/\/_astro\/fonts\/font-noto-serif-sc-[^/"]+-([\da-f]+\.woff2)/g, '/_astro/fonts/$1')
		: css;
	return new Response(fonts + theme, {
		headers: { 'Content-Type': 'text/css; charset=utf-8' },
	});
}
