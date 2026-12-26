/**
 * Webpack loader for this plugin's build only (see webpack.config.js).
 *
 * Git on Windows can check SVG files out with CRLF line endings. They are inlined
 * into the CSS and JavaScript, so a build made on Windows differed from one made on
 * Linux or macOS. This turns them into LF first; the picture is the same.
 * .gitattributes does it for this repository, this also covers ../bpl-tools.
 */
module.exports = ( source ) => source.replace( /\r\n/g, '\n' );
