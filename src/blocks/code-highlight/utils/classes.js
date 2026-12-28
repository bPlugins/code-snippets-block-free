/**
 * Class names of the block on the page and in the editor.
 *
 * They all start with "csbch-". Up to 1.1.10 they had short or generic names (theme, code-header,
 * bchClickToCopy, csb-output …). A site that used the block before may have custom CSS for those, so
 * there the old name is printed next to the new one; sites that started with 1.1.11 get only the new
 * names. Settings::legacy_classes() in includes/rootPlugin/Settings.php decides.
 *
 * The plugin's own styles use only the new names, so the block looks the same either way.
 *
 * A page that was cached before the update has no csbchBlock data: it keeps the old names too.
 *
 * @param {string} name Class name.
 * @param {string} old  The name up to 1.1.10.
 * @return {string} One or both names.
 */
export const cls = ( name, old ) =>
	false === window.csbchBlock?.legacyClasses ? name : `${ name } ${ old }`;
