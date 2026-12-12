<?php
/**
 * Plugin Name: Code Block – share beautiful code snippets readers can copy
 * Description: The Code Snippets block plugin lets you easily copy, style, and view beautifully highlighted code.
 * Version: 1.1.9
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: code-snippets-block
 */

// ABS PATH
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
 
/**
 * Is the separate Pro plugin (folder code-snippets-block-pro) active on this site?
 * Both plugins use the same constants and classes, so only one of them may load.
 *
 * Closures, not global functions: the Pro plugin loads before this one, so a
 * function with the same name in Pro can never collide with this file.
 */
$csbch_is_pro_plugin_active = static function () {
	$plugins = (array) get_option( 'active_plugins', [] );
	if ( is_multisite() ) {
		$plugins = array_merge( $plugins, array_keys( (array) get_site_option( 'active_sitewide_plugins', [] ) ) );
	}
	foreach ( $plugins as $plugin ) {
		if ( 0 === strpos( (string) $plugin, 'code-snippets-block-pro/' ) ) {
			return true;
		}
	}
	return false;
};

/**
 * Is this request activating the separate Pro plugin?
 *
 * WordPress loads this plugin first and only then includes Pro's main file to
 * activate it. Both plugins use the same constants and classes, so Pro's file
 * would fail ("Plugin could not be activated because it triggered a fatal
 * error"). In that one request this plugin therefore does not load; from the
 * next request on Pro is active and the check above keeps this
 * plugin inactive. Only reads the request: WordPress itself checks the nonce
 * and the capability before it activates anything.
 *
 * @return bool
 */
$csbch_is_pro_being_activated = static function () {
	$pro = 'code-snippets-block-pro/';

	// WP-CLI: wp plugin activate code-snippets-block-pro.
	if ( defined( 'WP_CLI' ) && WP_CLI ) {
		$args = isset( $GLOBALS['argv'] ) ? (array) $GLOBALS['argv'] : [];
		if ( in_array( 'activate', $args, true ) ) {
			foreach ( $args as $arg ) {
				if ( 0 === strpos( (string) $arg, 'code-snippets-block-pro' ) ) {
					return true;
				}
			}
		}
		return false;
	}

	// REST API: PUT/POST /wp/v2/plugins/code-snippets-block-pro/...
	$uri = isset( $_SERVER['REQUEST_URI'] ) ? rawurldecode( sanitize_text_field( wp_unslash( $_SERVER['REQUEST_URI'] ) ) ) : '';
	if ( false !== strpos( $uri, 'wp/v2/plugins/' . $pro ) ) {
		return true;
	}

	// Plugins screen: Activate, Network Activate, bulk Activate and the error check.
	if ( ! isset( $GLOBALS['pagenow'] ) || 'plugins.php' !== $GLOBALS['pagenow'] ) {
		return false;
	}

	// phpcs:disable WordPress.Security.NonceVerification -- read-only check, see above.
	$actions = [
		isset( $_REQUEST['action'] ) ? sanitize_key( wp_unslash( $_REQUEST['action'] ) ) : '',
		isset( $_REQUEST['action2'] ) ? sanitize_key( wp_unslash( $_REQUEST['action2'] ) ) : '',
	];
	if ( ! array_intersect( $actions, [ 'activate', 'activate-selected', 'error_scrape' ] ) ) {
		return false;
	}

	$plugins = isset( $_REQUEST['checked'] ) ? array_map( 'sanitize_text_field', (array) wp_unslash( $_REQUEST['checked'] ) ) : [];
	if ( isset( $_REQUEST['plugin'] ) ) {
		$plugins[] = sanitize_text_field( wp_unslash( $_REQUEST['plugin'] ) );
	}
	// phpcs:enable WordPress.Security.NonceVerification

	foreach ( $plugins as $plugin ) {
		if ( 0 === strpos( (string) $plugin, $pro ) ) {
			return true;
		}
	}
	return false;
};

// When the Pro plugin is active (or already loaded, or being activated in this
// request) it contains everything this plugin does, so this copy stays inactive
// and lets Pro run: nothing below is loaded.
$csbch_load = ! defined( 'CSBCH_DIR_PATH' ) && ! function_exists( 'csb_fs' ) && ! $csbch_is_pro_plugin_active() && ! $csbch_is_pro_being_activated();
unset( $csbch_is_pro_plugin_active, $csbch_is_pro_being_activated );

if ( $csbch_load ) {
	// Constant
	define( 'CSBCH_PLUGIN_VERSION', '1.1.9' );
	define( 'CSBCH_ASSETS_DIR', plugin_dir_url( __FILE__ ) . 'assets/' );
	define( 'CSBCH_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'CSBCH_DIR_PATH', plugin_dir_path( __FILE__ ) );
	define( 'CSBCH_PLUGIN_BASENAME', plugin_basename( __FILE__ ) );
	define( 'CSBCH_HLJS_VERSION', '11.12.0' ); // assets/js/highlight.min.js + highlightgo.js

	require_once CSBCH_DIR_PATH . 'includes/plugin.php';
}
unset( $csbch_load );
