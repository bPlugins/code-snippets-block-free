/**
 * Makes the built JavaScript readable for `wp i18n make-pot`.
 *
 * WP-CLI parses JavaScript as a module, and its parser (Peast) then rejects the
 * lone brackets browsers accept in regular expressions (Annex B): an unescaped
 * "]" outside a character class, or a "{" / "}" that is not a quantifier, for
 * example /]]/ (CMake) and /~\w?{/ (Erlang) in highlight.js' grammars. It then
 * skips the whole file, so none of the block's strings reach the POT file and
 * translate.wordpress.org cannot translate the editor.
 *
 * This plugin runs on the finished bundles and writes such a character with a
 * backslash ("\]", "\{", "\}"). Both forms match exactly the same text, so
 * behaviour does not change. Only
 * regular expression literals are touched; acorn (which webpack already uses)
 * finds them, so strings and comments that look like regexes are left alone.
 */
const acorn = require( 'acorn' );
const walk = require( 'acorn-walk' );

/**
 * Escapes every lone "]", "{" and "}" outside a character class.
 *
 * Regexes with the u or v flag are returned unchanged: there a lone bracket is
 * already a syntax error, so they never contain one, and "\p{…}" must stay as is.
 *
 * @param {string} pattern Regex source, without the slashes.
 * @param {string} flags   Regex flags.
 * @return {string} The same pattern, safe for Peast.
 */
function escapeBrackets( pattern, flags = '' ) {
	if ( /[uv]/.test( flags ) ) {
		return pattern;
	}
	let out = '';
	let inClass = false;
	for ( let i = 0; i < pattern.length; i++ ) {
		const c = pattern[ i ];
		if ( c === '\\' ) {
			// Copy the escape whole; \p{…}, \P{…} and \u{…} keep their braces.
			const braced = pattern.slice( i ).match( /^\\[pPu]\{[^}]*\}/ );
			const escape = braced ? braced[ 0 ] : c + ( pattern[ i + 1 ] ?? '' );
			out += escape;
			i += escape.length - 1;
			continue;
		}
		if ( inClass ) {
			if ( c === ']' ) inClass = false;
			out += c;
			continue;
		}
		if ( c === '[' ) {
			// In JavaScript the next unescaped "]" closes the class, even right after "[" or "[^".
			inClass = true;
			out += c;
			continue;
		}
		if ( c === '{' ) {
			// A real quantifier ({3}, {1,}, {1,3}) stays; a lone "{" is a literal brace.
			const quantifier = pattern.slice( i ).match( /^\{\d+(?:,\d*)?\}/ );
			if ( quantifier ) {
				out += quantifier[ 0 ];
				i += quantifier[ 0 ].length - 1;
			} else {
				out += '\\{';
			}
			continue;
		}
		out += c === ']' || c === '}' ? '\\' + c : c;
	}
	return out;
}

class RegexBracketEscapePlugin {
	apply( compiler ) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap( 'RegexBracketEscapePlugin', ( compilation ) => {
			compilation.hooks.processAssets.tap(
				{
					name: 'RegexBracketEscapePlugin',
					// After minification, so the change survives into the shipped file.
					stage: Compilation.PROCESS_ASSETS_STAGE_DEV_TOOLING,
				},
				( assets ) => {
					Object.keys( assets )
						.filter( ( file ) => file.endsWith( '.js' ) )
						.forEach( ( file ) => {
							const code = assets[ file ].source().toString();
							if ( ! /[\]{}]/.test( code ) ) return;

							let ast;
							try {
								ast = acorn.parse( code, { ecmaVersion: 'latest', sourceType: 'script', allowHashBang: true } );
							} catch ( e ) {
								compilation.warnings.push( new Error( `RegexBracketEscapePlugin: could not parse ${ file }: ${ e.message }` ) );
								return;
							}

							const edits = [];
							walk.simple( ast, {
								Literal( node ) {
									if ( ! node.regex ) return;
									const { pattern, flags } = node.regex;
									const fixed = escapeBrackets( pattern, flags );
									if ( fixed === pattern ) return;
									try {
										new RegExp( fixed, flags ); // eslint-disable-line no-new
									} catch ( e ) {
										return; // Never ship a regex the browser would reject: keep the original.
									}
									edits.push( { start: node.start, end: node.end, text: `/${ fixed }/${ flags }` } );
								},
							} );
							if ( ! edits.length ) return;

							let result = code;
							edits.sort( ( a, b ) => b.start - a.start ).forEach( ( e ) => {
								result = result.slice( 0, e.start ) + e.text + result.slice( e.end );
							} );

							// Last check: the new file must still be valid JavaScript, or the original ships.
							try {
								acorn.parse( result, { ecmaVersion: 'latest', sourceType: 'script', allowHashBang: true } );
							} catch ( e ) {
								compilation.warnings.push( new Error( `RegexBracketEscapePlugin: left ${ file } unchanged: ${ e.message }` ) );
								return;
							}
							compilation.updateAsset( file, new sources.RawSource( result ) );
						} );
				}
			);
		} );
	}
}

module.exports = RegexBracketEscapePlugin;
module.exports.escapeBrackets = escapeBrackets;
