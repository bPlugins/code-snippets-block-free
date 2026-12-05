<?php
/**
 * Plugin Name: Code Snippets Block free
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

if ( function_exists( 'csb_fs' ) ) {
	// Another copy of the plugin (e.g. the separate Pro plugin) is already loaded: let it take over.
	csb_fs()->set_basename( true, __FILE__ );
} else {
	// Constant
	define( 'CSBCH_PLUGIN_VERSION', defined( 'SCRIPT_DEBUG' ) && SCRIPT_DEBUG ? time() : '1.1.9' );
	define( 'CSBCH_ASSETS_DIR', plugin_dir_url( __FILE__ ) . 'assets/' );
	define( 'CSBCH_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'CSBCH_DIR_PATH', plugin_dir_path( __FILE__ ) );
	define( 'CSBCH_PLUGIN_BASENAME', plugin_basename( __FILE__ ) );
	define( 'CSBCH_HLJS_VERSION', '11.12.0' ); // assets/js/highlight.min.js + highlightgo.js

	if ( ! function_exists( 'csb_fs' ) ) {
		/**
		 * Opt-in usage-data SDK. Nothing is sent unless the site admin opts in.
		 */
		function csb_fs() {
			global $csb_fs;

			if ( ! isset( $csb_fs ) ) {
				require_once CSBCH_DIR_PATH . 'vendor/freemius-lite/start.php';

				$config = array(
					'id'                  => '24583',
					'slug'                => 'code-snippets-block',
					'premium_slug'        => 'code-snippets-block-pro',
					'type'                => 'plugin',
					'public_key'          => 'pk_31a8b989ce6605bfb035d176e63b2',
					'is_premium'          => false,
					'premium_suffix'      => 'Pro',
					'has_premium_version' => true,
					'has_addons'          => false,
					'has_paid_plans'      => true,
					'is_org_compliant'    => true,
					'menu'                => array(
						'slug'       => 'edit.php?post_type=bch_block',
						'first-path' => 'edit.php?post_type=bch_block&page=bch_Dashboard',
						'contact'    => false,
					),
				);

				$csb_fs = fs_lite_dynamic_init( $config );
			}

			return $csb_fs;
		}
		csb_fs();
		do_action( 'csb_fs_loaded' );
	}

	require_once CSBCH_DIR_PATH . 'includes/plugin.php';
}
