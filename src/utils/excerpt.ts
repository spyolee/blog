// Plain-text preview of the start of a post, for link previews, search
// snippets and RSS. Takes the raw Markdown/MDX body.
export function excerpt(body: string | undefined, maxLength = 150): string {
	const text = (body ?? '')
		// Hide escaped characters (\~, \*) so the steps below leave them alone.
		.replace(/\\(.)/g, (_, c: string) => `\uE000${c.charCodeAt(0)}\uE001`)
		.replace(/^(import|export)\s.*$/gm, '') // MDX imports/exports
		.replace(/```[\s\S]*?```/g, '') // code blocks
		.replace(/<[^>]+>/g, '') // HTML/JSX tags
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links: keep the text
		.replace(/^\s{0,3}#{1,6}\s.*$/gm, '') // headings: drop the whole line
		.replace(/^\s{0,3}>\s?/gm, '') // quotes
		.replace(/^\s*([*+-]|\d+\.)\s+/gm, '') // list markers
		.replace(/[*_`~]+(?=\S)|(?<=\S)[*_`~]+/g, '') // emphasis, code, strike
		.replace(/\uE000(\d+)\uE001/g, (_, code: string) => String.fromCharCode(Number(code)))
		.replace(/\s+/g, ' ')
		.trim();

	if (text.length <= maxLength) return text;
	const cut = text.slice(0, maxLength);
	const lastSpace = cut.lastIndexOf(' ');
	return `${(lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}
