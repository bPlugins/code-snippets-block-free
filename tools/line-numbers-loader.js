/**
 * Webpack loader for this plugin's build only (see webpack.config.js).
 *
 * When highlightjs-line-numbers.js loads, it adds a <style> for ".hljs-ln" to the page, which also
 * restyled the numbered code of a theme or another plugin. With this loader it marks the tables it makes
 * with the class "csbch-ln", and its <style> reaches only those.
 *
 * Existing users: the rules, their place on the page and their specificity stay the same, so numbered code
 * looks as before. The tables keep "hljs-ln" too, for custom CSS. A custom script that numbers other code
 * with this block's window.hljs still gets its numbers, because those tables have the class as well.
 *
 * The package in node_modules is not changed. When an update of it no longer has these lines, the build
 * stops with a message.
 */
const CHANGES = [
	[ "'<table class=\"{0}\">{1}</table>'", "'<table class=\"{0} csbch-ln\">{1}</table>'" ],
	[ "'.{0}{border-collapse:collapse}'", "'.csbch-ln{border-collapse:collapse}'" ],
	[ "'.{0} td{padding:0}'", "'.csbch-ln td{padding:0}'" ],
	[ "'.{1}:before{content:attr({2})}'", "':where(.csbch-ln) .{1}:before{content:attr({2})}'" ],
];

module.exports = ( source ) =>
	CHANGES.reduce( ( code, [ from, to ] ) => {
		const parts = code.split( from );
		if ( 2 !== parts.length ) {
			throw new Error( `tools/line-numbers-loader.js no longer matches highlightjs-line-numbers.js: ${ from }` );
		}
		return parts.join( to );
	}, source );
