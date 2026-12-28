/**
 * Babel step for this plugin's build only (see babel.config.js).
 *
 * bpl-tools keeps its icons in two files, one `export const xIcon = <svg …>` per
 * icon. The WordPress preset turns each into a createElement() call, and the
 * minifier keeps such a call even when nothing uses the icon, because it cannot
 * know the call has no side effects. So icons this plugin never shows (a
 * padlock, a crown, …) were in its build. Marking the calls as pure lets the
 * minifier drop the unused ones; icons that are used stay exactly the same.
 *
 * The same goes for this dashboard's own icons (src/Admin/utils/icons.js), which
 * keep those of the Pro blocks for later.
 *
 * bpl-tools itself is not changed, and other files are left alone.
 */
const ICON_FILES = /[\\/](?:bpl-tools[\\/](?:Admin[\\/])?|src[\\/]Admin[\\/])utils[\\/]icons\.js$/;

module.exports = ( { types: t } ) => {
	const markPure = ( node ) => {
		if ( ! t.isCallExpression( node ) || ! t.isIdentifier( node.callee, { name: 'createElement' } ) ) {
			return;
		}
		t.addComment( node, 'leading', '#__PURE__' );
		node.arguments.forEach( markPure );
	};

	return {
		name: 'csb-pure-icons',
		visitor: {
			Program: {
				// On exit, when the preset has turned the JSX into calls.
				exit( path, state ) {
					if ( ! ICON_FILES.test( state.filename || '' ) ) {
						return;
					}
					path.node.body.forEach( ( node ) => {
						const declaration = t.isExportNamedDeclaration( node ) ? node.declaration : node;
						if ( t.isVariableDeclaration( declaration, { kind: 'const' } ) ) {
							declaration.declarations.forEach( ( d ) => markPure( d.init ) );
						}
					} );
				},
			},
		},
	};
};
