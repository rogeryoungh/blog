/// <reference path="../.astro/types.d.ts" />

declare module 'virtual:astro:assets/fonts/internal' {
	export const componentDataByCssVariable: ReadonlyMap<import('astro:assets').CssVariable, { css: string }>;
}
