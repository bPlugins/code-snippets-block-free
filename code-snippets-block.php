<?php
/**
 * Plugin Name: Code Block – share beautiful code snippets readers can copy
 * Description: The Code Snippets block plugin lets you easily copy, style, and view beautifully highlighted code.
 * Version: 1.1.9
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: code-snippets-block
 */

// ABS PATH
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Is the separate Pro plugin (folder code-snippets-block-pro) active on this site?
 * Both plugins use the same constants and classes, so only one of them may load.
 */
if ( ! function_exists( 'csbch_is_pro_plugin_active' ) ) {
	function csbch_is_pro_plugin_active() {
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
	}
} 

// When the Pro plugin is active (or already loaded) it contains everything this plugin does,
// so this copy stays inactive and lets Pro run: nothing below is loaded.
if ( ! defined( 'CSBCH_DIR_PATH' ) && ! function_exists( 'csb_fs' ) && ! csbch_is_pro_plugin_active() ) {
	// Constant
	define( 'CSBCH_PLUGIN_VERSION', defined( 'SCRIPT_DEBUG' ) && SCRIPT_DEBUG ? time() : '1.1.9' );
	define( 'CSBCH_ASSETS_DIR', plugin_dir_url( __FILE__ ) . 'assets/' );
	define( 'CSBCH_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'CSBCH_DIR_PATH', plugin_dir_path( __FILE__ ) );
	define( 'CSBCH_PLUGIN_BASENAME', plugin_basename( __FILE__ ) );
	define( 'CSBCH_HLJS_VERSION', '11.12.0' ); // assets/js/highlight.min.js + highlightgo.js

	require_once CSBCH_DIR_PATH . 'includes/plugin.php';
}
