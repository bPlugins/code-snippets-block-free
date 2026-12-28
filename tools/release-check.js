/**
 * `npm run check`: looks for every problem a plugin review has found here before, so none comes back.
 *
 *   npm run check                 before a commit, after `npm run build`
 *   npm run check -- --release    after the tag was pushed, before the upload to WordPress.org
 *
 * It only reads files (with --release also the tags on GitHub). Each line starts with the code the
 * review reports use. Exit code 1 means something has to be fixed.
 */
const fs = require( 'fs' );
const path = require( 'path' );
const { execFileSync } = require( 'child_process' );
const postcss = require( 'postcss' );

const ROOT = path.resolve( __dirname, '..' );
const RELEASE = process.argv.includes( '--release' );

const read = ( file ) => fs.readFileSync( path.join( ROOT, file ), 'utf8' ).replace( /\r\n/g, '\n' );
const list = ( dir ) =>
	fs.readdirSync( path.join( ROOT, dir ), { withFileTypes: true } ).flatMap( ( entry ) =>
		entry.isDirectory() ? list( `${ dir }/${ entry.name }` ) : [ `${ dir }/${ entry.name }` ]
	);
const git = ( ...args ) => execFileSync( 'git', args, { cwd: ROOT, encoding: 'utf8' } ).trim();
const unique = ( items ) => [ ...new Set( items ) ];

let failed = 0;
const check = ( code, text, problems ) => {
	const found = [].concat( problems ).filter( Boolean );
	failed += found.length ? 1 : 0;
	console.log( `${ found.length ? 'FAIL' : 'ok  ' } ${ code.padEnd( 6 ) } ${ text }` );
	found.slice( 0, 10 ).forEach( ( problem ) => console.log( `            - ${ problem }` ) );
};

const BLOCK = 'src/blocks/code-highlight';
const readme = read( 'readme.txt' );
const lock = JSON.parse( read( 'package-lock.json' ) );
const version = JSON.parse( read( 'package.json' ) ).version;
const srcFiles = list( 'src' ).filter( ( file ) => file.endsWith( '.js' ) );
const phpFiles = [ 'code-snippets-block.php', 'uninstall.php', ...list( 'includes' ), ...list( 'src' ) ].filter( ( file ) => file.endsWith( '.php' ) );
const build = list( 'build' );
const buildText = build.filter( ( file ) => /\.(js|css)$/.test( file ) ).map( ( file ) => [ file, read( file ) ] );
const inBuild = ( text ) => buildText.filter( ( [ , code ] ) => code.includes( text ) ).map( ( [ file ] ) => `"${ text }" in ${ file }` );

// ---- The build ----

check( 'BUILD', 'build/ is complete and made by `npm run build`, not `npm start`', [
	...[
		...[ 'admin-dashboard', 'shortcode', 'blocks/code-highlight/index', 'blocks/code-highlight/view' ].flatMap( ( name ) => [ `${ name }.js`, `${ name }.css`, `${ name }.asset.php` ] ),
		'blocks/code-highlight/block.json',
		'blocks/code-highlight/render.php',
	]
		.filter( ( file ) => ! build.includes( `build/${ file }` ) )
		.map( ( file ) => `missing: build/${ file }` ),
	...build.filter( ( file ) => file.endsWith( '.map' ) ).map( ( file ) => `development file: ${ file }` ),
	...inBuild( 'sourceMappingURL=' ),
	build.includes( 'build/blocks/code-highlight/render.php' ) && read( 'build/blocks/code-highlight/render.php' ) !== read( `${ BLOCK }/render.php` ) && 'render.php is older than the source',
] );

// ---- Version, tag, sources ----

const versions = {
	'plugin header': read( 'code-snippets-block.php' ).match( /\* Version: (\S+)/ )?.[ 1 ],
	CSBCH_PLUGIN_VERSION: read( 'code-snippets-block.php' ).match( /'CSBCH_PLUGIN_VERSION', '([^']+)'/ )?.[ 1 ],
	'Stable tag': readme.match( /^Stable tag: (\S+)/m )?.[ 1 ],
	'block.json': JSON.parse( read( `${ BLOCK }/block.json` ) ).version,
	'package-lock.json': lock.version,
	'readme changelog': readme.match( /== Changelog ==\s+= (\S+)/ )?.[ 1 ],
	'upgrade notice': readme.match( /== Upgrade Notice ==\s+= (\S+)/ )?.[ 1 ],
	'dashboard changelog': read( 'src/Admin/utils/data.js' ).match( /version: '(\S+)/ )?.[ 1 ],
};
check( 'STD-1', `every place names version ${ version }`, Object.entries( versions ).filter( ( [ , value ] ) => value !== version ).map( ( [ place, value ] ) => `${ place }: ${ value }` ) );

const sourceTag = readme.match( /code-snippets-block-free – tag `([^`]+)`/ )?.[ 1 ];
// The release date stands in three places.
const dates = [ 'readme.txt', 'changelog.txt', 'src/Admin/utils/data.js' ].map( ( file ) => [
	file,
	read( file )
		.split( `${ version } ` )
		.slice( 1 )
		.map( ( text ) => text.match( /^[-–] (\d{1,2} [A-Z][a-z]+, \d{4})/ )?.[ 1 ] )
		.find( Boolean ),
] );
check(
	'DATE',
	`every changelog has the same date for ${ version }`,
	unique( dates.map( ( [ , date ] ) => date ) ).length > 1 || ! dates[ 0 ][ 1 ]
		? dates.map( ( [ file, date ] ) => `${ file }: ${ date || 'no date' }` )
		: []
);

// Tags are the plain version (1.1.11), without a "v", as they are on GitHub since 1.1.10.
check( 'LIC-3', `the readme names the source tag ${ version }`, sourceTag !== version && `it names ${ sourceTag }` );

const [ , bplTag ] = readme.match( /bPlugins\/bpl-tools – tag `([^`]+)`/ ) || [];
let bplProblem = '';
try {
	const bpl = path.resolve( ROOT, '../bpl-tools' );
	const state = git( '-C', bpl, 'describe', '--tags', '--always', '--dirty' );
	bplProblem = state !== bplTag && `../bpl-tools is ${ state }, the readme names ${ bplTag }`;
} catch ( error ) {
	bplProblem = '../bpl-tools is not a git checkout, so its version cannot be compared';
}
check( 'LIC-2', 'the readme names the bpl-tools version of this build, unchanged', bplProblem );

check(
	'LIB-1',
	'the library versions in the readme are the installed ones',
	[
		[ 'highlight.js', '= highlight.js (\\S+) =' ],
		[ 'highlightjs-line-numbers.js', '= highlightjs-line-numbers.js (\\S+) =' ],
		[ 'react-select', '\\* react-select (\\S+)' ],
		[ 'immer', '\\* immer (\\S+)' ],
		[ 'react-router', '\\* React Router (\\S+)' ],
	].map( ( [ name, pattern ] ) => {
		const named = readme.match( new RegExp( pattern ) )?.[ 1 ];
		const installed = lock.packages[ `node_modules/${ name }` ]?.version;
		return named !== installed && `${ name }: readme ${ named }, installed ${ installed }`;
	} )
);

// ---- Pro locks and services ----

check( 'TRL-4', 'no padlock and no Pro check', [
	...inBuild( 'M7 11V7a5' ),
	...srcFiles.filter( ( file ) => /\bisPremium\b|\bisPro\b|\bcsbIsP|\block(Icon|ed)\b/.test( read( file ).replace( /\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '' ) ) ).map( ( file ) => `Pro check or lock in ${ file }` ),
] );

// Names in error messages and XML, not addresses the plugin links to or loads from.
const NOT_CONTACTED = [ 'www.w3.org', 'localhost', 'reactrouter.com', 'bit.ly', 'github.com', 'schemas.wp.org' ];
const services = readme.split( '== External Services ==' )[ 1 ]?.split( '\n== ' )[ 0 ] || '';
check(
	'SVC-3',
	'External Services names every address in the build',
	unique( buildText.flatMap( ( [ , code ] ) => [ ...code.matchAll( /https?:\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)*)/gi ) ].map( ( match ) => match[ 1 ] ) ) )
		.filter( ( host ) => ! NOT_CONTACTED.includes( host ) && ! services.includes( `://${ host }` ) )
		.map( ( host ) => `not named: ${ host }` )
);

// ---- Security ----

const blockJson = JSON.parse( read( `${ BLOCK }/block.json` ) );
check( 'SEC-2', 'saved text does not become a class name', [
	blockJson.attributes.align && ! blockJson.attributes.align.enum && 'block.json declares "align" without an enum',
	! read( `${ BLOCK }/MainArea.js` ).includes( 'hljs.getLanguage( language )' ) && 'MainArea.js does not check the language',
] );

const render = read( `${ BLOCK }/render.php` );
const view = read( `${ BLOCK }/view.js` );
const raw = unique( [ ...read( 'src/Admin/Components/App.js' ).matchAll( /bpl-tools\/Admin\/(OurPlugins|Welcome|Demos)'/g ), ...read( 'src/Admin/Components/Welcome.js' ).matchAll( /bpl-tools\/Admin\/Welcome\/(GettingStarted)'/g ) ].map( ( match ) => match[ 1 ] ) );
check( 'SEC-3', 'code is printed as it was typed; typed copies and translations add no markup', [
	...[ 'JSON_HEX_TAG', 'JSON_HEX_AMP', 'JSON_HEX_APOS', 'JSON_HEX_QUOT', "'\\\\u005B', '\\\\u005D'", 'wp_kses_post( $csbch_output )' ].filter( ( part ) => ! render.includes( part ) ).map( ( part ) => `render.php no longer has ${ part }` ),
	...[ '{ style: false }', 'Math.random()', 'if ( ! getCodeData(' ].filter( ( part ) => ! view.includes( part ) ).map( ( part ) => `view.js no longer has ${ part }` ),
	...raw.map( ( name ) => `the dashboard uses ${ name } of bpl-tools instead of this plugin's own copy` ),
	...srcFiles.filter( ( file ) => /dangerouslySetInnerHTML|innerHTML\s*=/.test( read( file ) ) && ! file.endsWith( '/Style.js' ) ).map( ( file ) => `raw HTML in ${ file }` ),
] );

const style = read( `${ BLOCK }/Style.js` );
const settings = read( `${ BLOCK }/Settings.js` );
check( 'SEC-4', 'values are cleaned before they go into CSS or a color swatch', [
	! /! value\.includes\( '\\\\' \) &&\s+cssSafe\( value \) === value\.trim\(\)/.test( read( `${ BLOCK }/utils/functions.js` ) ) && 'isColorText() lets a color with a CSS escape through',
	! style.includes( 'cleanStyleValues( attributes )' ) && 'Style.js reads attributes that are not cleaned',
	...[ ...style.matchAll( /getTypoCSS\([^,]+, (\w+) \)/g ) ].filter( ( match ) => ! new RegExp( `const ${ match[ 1 ] } = cleanTypo\\(` ).test( style ) ).map( ( match ) => `typography ${ match[ 1 ] } without cleanTypo()` ),
	...[ ...settings.matchAll( /<ColorsControl\s+value=\{ (\w+)/g ) ].filter( ( match ) => 'safeColors' !== match[ 1 ] ).map( ( match ) => `ColorsControl gets ${ match[ 1 ] } without safeColors()` ),
] );

check( 'SEC-1', 'no PHP file runs when it is opened directly', phpFiles.filter( ( file ) => ! /defined\( '(ABSPATH|WP_UNINSTALL_PLUGIN)' \)/.test( read( file ) ) ) );

// ---- WordPress standards ----

check(
	'STD-5',
	'links to admin screens use admin_url()',
	[
		...srcFiles.filter( ( file ) => /['"`](?:\/wp-admin\/)?(?:plugins|plugin-install|edit|post|post-new|admin|options[\w-]*)\.php/.test( read( file ) ) ),
		...buildText.filter( ( [ , code ] ) => /["'`](?:plugins|plugin-install|edit|post-new)\.php/.test( code ) ).map( ( [ file ] ) => file ),
	].map( ( file ) => `relative link in ${ file }` )
);

const css = ( file ) => {
	const rules = [];
	const root = postcss.parse( read( file ) );
	root.walkRules( ( rule ) => ! /keyframes$/.test( rule.parent.name || '' ) && rules.push( ...rule.selectors ) );
	const keyframes = [];
	root.walkAtRules( /keyframes$/, ( rule ) => keyframes.push( rule.params ) );
	return { rules, keyframes };
};
const editorCss = css( 'build/blocks/code-highlight/index.css' );
const viewCss = css( 'build/blocks/code-highlight/view.css' );
check( 'STD-7', 'the block styles reach only the block and its own settings', [
	// Other bPlugins blocks print the .bPl… classes too, so those need this block's scope.
	...editorCss.rules.filter( ( rule ) => ! /^(?::where\()?\.(?:csbch|wp-block-bch-code-highlight)|^\.bPl\w+:where\(\.csbch/.test( rule ) ),
	...viewCss.rules.filter( ( rule ) => ! /^(?::where\()?\.wp-block-bch-code-highlight/.test( rule ) ),
	...[ ...editorCss.keyframes, ...viewCss.keyframes ].filter( ( name ) => ! name.startsWith( 'csbch' ) ).map( ( name ) => `@keyframes ${ name }` ),
	...inBuild( 'bpl_theme_picker' ),
	...inBuild( 'contentClassName:"bPlDropdownPopover"' ),
	...inBuild( '.{0}{border-collapse' ),
	...inBuild( '.{0} td{padding' ),
] );

const OWN = /^(?:csbch|hljs|language-|bPl|components-|dashicon)/;
check(
	'STD-8',
	'class names in the block start with csbch',
	[ ...list( BLOCK ), ...list( 'src/Components' ), ...list( 'src/shortcode' ) ].filter( ( file ) => file.endsWith( '.js' ) ).flatMap( ( file ) =>
		[ ...read( file ).matchAll( /className=(?:"([^"]*)"|\{\s*`([^`$]*)|\{\s*cls\(\s*'([^']+)')/g ) ]
			.flatMap( ( match ) => ( match[ 1 ] ?? match[ 2 ] ?? match[ 3 ] ).split( /\s+/ ) )
			.filter( ( name ) => name && ! OWN.test( name ) )
			.map( ( name ) => `.${ name } in ${ file }` )
	)
);

check(
	'STD-9',
	'labels of the block settings can be translated',
	list( BLOCK ).filter( ( file ) => file.endsWith( '.js' ) ).flatMap( ( file ) => {
		const code = read( file ).replace( /^\s*\/\/.*$/gm, '' );
		return [ ...code.matchAll( /\b(?:label|title|placeholder|help)(?:=|: )(['"])([^'"]*[A-Za-z][^'"]*)\1|^\s*([A-Z][a-z]+(?: [A-Z][a-z]+)*)$/gm ) ].map( ( match ) => `"${ match[ 2 ] || match[ 3 ] }" in ${ file }` );
	} )
);

// ---- Unused code ----

// WordPress, highlight.js and state classes are added while the page runs.
const RUNTIME = /^(?:components-|hljs|dashicon|wp-block-|is-|has-|(?:class|function|constant|inherited|language|variable)_+$)/;
const COMPUTED = /^(?:csbch-theme-\w+|status-(?:installed|activated)|variant-primary|fcPlan(?:Free|Pro))$/;
check( 'LIB-4', 'no unused code or styles of bpl-tools in the build', [
	...[ 'SVGSanitizer', 'sanitizeFile', 'unless you renew', 'prorate', 'youtube.com', 'Save %d%%', 'fcCycle', '.dashicons{font-family', 'hljs-atrule', 'hljs-meta-keyword', '.diff ' ].flatMap( inBuild ),
	...[ 'admin-dashboard', 'shortcode', 'blocks/code-highlight/index', 'blocks/code-highlight/view' ].flatMap( ( name ) => {
		const code = read( `build/${ name }.js` ) + phpFiles.map( read ).join( '' );
		return unique( css( `build/${ name }.css` ).rules.flatMap( ( rule ) => [ ...rule.matchAll( /\.(-?[_a-z][\w-]*)/gi ) ].map( ( match ) => match[ 1 ] ) ) )
			.filter( ( token ) => ! RUNTIME.test( token ) && ! COMPUTED.test( token ) && ! code.includes( token ) )
			.map( ( token ) => `.${ token } in ${ name }.css` );
	} ),
] );

// ---- Rules that passed, so a later change cannot break them unnoticed ----

const header = ( name ) => read( 'code-snippets-block.php' ).match( new RegExp( `\\* ${ name }: (.+)` ) )?.[ 1 ].trim();
const field = ( name ) => readme.match( new RegExp( `^${ name }: (.+)`, 'm' ) )?.[ 1 ].trim();
const php = phpFiles.map( ( file ) => [ file, read( file ) ] );
const inPhp = ( pattern, what ) => php.filter( ( [ , code ] ) => pattern.test( code ) ).map( ( [ file ] ) => `${ what } in ${ file }` );

check( 'STD-3', 'the plugin header and the readme ask for the same versions and licence', [ 'Requires at least', 'Requires PHP', 'License', 'License URI' ].filter( ( name ) => ! header( name ) || header( name ) !== field( name ) ).map( ( name ) => `${ name }: ${ header( name ) } / ${ field( name ) }` ) );

check( 'RDM-6', 'the readme fits the limits of WordPress.org', [
	readme.split( '\n\n' )[ 1 ].trim().length > 150 && 'the short description is longer than 150 characters',
	( field( 'Tags' ) || '' ).split( ',' ).length > 5 && 'more than 5 tags',
	...unique( [ ...readme.split( '== Changelog ==' )[ 0 ].matchAll( /^= (.+) =$/gm ) ].map( ( match ) => match[ 1 ] ).filter( ( title, index, all ) => all.indexOf( title ) !== index ) ).map( ( title ) => `twice: ${ title }` ),
] );

check( 'REM', 'nothing is embedded or loaded from another server', [
	...inBuild( '<iframe' ),
	...inBuild( 'createElement("iframe"' ),
	...[ 'cdnjs.', 'jsdelivr', 'unpkg.com', 'ajax.googleapis', 'api.bplugins.com', 'api.wordpress.org' ].flatMap( inBuild ),
	...buildText.filter( ( [ file, code ] ) => file.endsWith( '.css' ) && /(?:url\(\s*["']?|@import\s+["']?)(?:https?:)?\/\//.test( code ) ).map( ( [ file ] ) => `remote file in ${ file }` ),
	...inPhp( /wp_remote_|curl_init|https?:\/\/(?!www\.gnu\.org|bplugins\.com)/, 'remote address' ),
] );

check( 'PHP', 'no SDK, redirect on activation, update code, heredoc or risky function', [
	...inPhp( /fs_dynamic_init|fs_lite_dynamic_init/, 'Freemius SDK' ),
	...inPhp( /<<<|\beval\s*\(|base64_decode|gzinflate|\bini_set|set_time_limit|error_reporting|\bob_start/, 'risky code' ),
	...inPhp( /activated_plugin|pre_set_site_transient_update_plugins|plugins_api|WP_Upgrader|remove_all_actions/, 'redirect, update or notice code' ),
	...inPhp( /wp_ajax_nopriv_|register_rest_route|call_user_func/, 'public entry point' ),
] );

check( 'BLOCK', 'small problems of the block stay fixed', [
	/useEffect/.test( settings ) && 'Settings.js puts code back into the code field',
	! read( `${ BLOCK }/Edit.js` ).includes( 'if ( isNew && ! code )' ) && 'Edit.js changes saved blocks when a post is opened',
	! style.includes( 'getBoxValue( padding || {} )' ) && 'Style.js stops on a block without attributes',
	! /\.then\( showCopied, \(\) => copyWithSelection/.test( read( `${ BLOCK }/MainArea.js` ) ) && 'MainArea.js does nothing when the clipboard is refused',
	! read( `${ BLOCK }/utils/panel/ThemeSwitcher.js` ).includes( '<ToolbarItem' ) && 'ThemeSwitcher.js uses buttons WordPress warns about',
	! /'rewrite'\s+=> false/.test( read( 'includes/rootPlugin/Init.php' ) ) && 'the post type adds permalink rules',
] );

// ---- After the tag was pushed ----

if ( RELEASE ) {
	const tagged = ( url, tag ) => {
		const lines = git( 'ls-remote', '--tags', url, tag, `${ tag }^{}` ).split( '\n' );
		return ( lines.find( ( line ) => line.endsWith( '^{}' ) ) || lines[ 0 ] ).split( '\t' )[ 0 ];
	};
	const commit = tagged( 'https://github.com/bPlugins/code-snippets-block-free.git', sourceTag );
	check( 'LIC-3', `${ sourceTag } is on GitHub and is this commit`, [
		! commit && `${ sourceTag } is not on GitHub`,
		commit && commit !== git( 'rev-parse', 'HEAD' ) && `${ sourceTag } is ${ commit.slice( 0, 7 ) }, this folder is ${ git( 'rev-parse', '--short', 'HEAD' ) }`,
		git( 'status', '--porcelain' ) && 'there are changes that are not committed',
	] );
	check( 'LIC-2', `bpl-tools ${ bplTag } is on GitHub`, tagged( 'https://github.com/bPlugins/bpl-tools.git', bplTag ) !== git( '-C', path.resolve( ROOT, '../bpl-tools' ), 'rev-parse', 'HEAD' ) && 'it is missing there, or not the commit in ../bpl-tools' );
}

console.log( failed ? `\n${ failed } check(s) failed.` : '\nAll checks passed.' );
process.exitCode = failed ? 1 : 0;
