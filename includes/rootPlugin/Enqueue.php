<?php

namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class Enqueue {
	function __construct() {
		add_action( 'enqueue_block_assets', [ $this, 'enqueueBlockAssets' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
	}

	/**
	 * Register the third-party libraries the blocks depend on (referenced as script/style
	 * dependencies in block.json). Registered here — on both editor and front-end — so the handles
	 * exist before core enqueues the block assets that depend on them.
	 */
	function enqueueBlockAssets() {
		// Prefixed handles, so a library another plugin registers as "highlight" never replaces ours.
		wp_register_script( 'csbch-highlight', CSBCH_ASSETS_DIR . 'js/highlight.min.js', [], CSBCH_HLJS_VERSION, true );
		wp_register_script( 'csbch-highlight-go', CSBCH_ASSETS_DIR . 'js/highlightgo.js', [ 'csbch-highlight' ], CSBCH_HLJS_VERSION, true );
		wp_register_script( 'csbch-highlight-line-numbers', CSBCH_ASSETS_DIR . 'js/highlightlinenumber.js', [ 'csbch-highlight' ], CSBCH_PLUGIN_VERSION, true );
	}

	function adminEnqueueScripts( $screen ) {
		global $typenow;

		// bch_block is the stored post type name: kept, see Init.php.
		if ( 'bch_block' === $typenow ) {
			// Dependencies (wp-i18n) come from the build's asset file, like the dashboard below.
			$shortcode_asset = CSBCH_DIR_PATH . 'build/shortcode.asset.php';
			$shortcode_asset = file_exists( $shortcode_asset ) ? include $shortcode_asset : [];
			$shortcode_deps  = is_array( $shortcode_asset ) && isset( $shortcode_asset['dependencies'] ) ? $shortcode_asset['dependencies'] : [ 'wp-i18n' ];
			// The build hash changes whenever the file does, so browsers never keep a stale copy.
			$shortcode_ver   = is_array( $shortcode_asset ) && ! empty( $shortcode_asset['version'] ) ? $shortcode_asset['version'] : CSBCH_PLUGIN_VERSION;

			wp_enqueue_script( 'csbch-shortcode', CSBCH_DIR_URL . 'build/shortcode.js', $shortcode_deps, $shortcode_ver, true );
			wp_set_script_translations( 'csbch-shortcode', 'code-snippets-block' );
			wp_enqueue_style( 'csbch-shortcode-style', CSBCH_DIR_URL . 'build/shortcode.css', [], $shortcode_ver );
		}

		// Demo & Help dashboard React app. The submenu lives under the `bch_block` CPT, so it can be
		// reached as either edit.php?post_type=bch_block&page=csbch_dashboard or admin.php?page=csbch_dashboard.
		// Gate on the unique page slug so the assets load regardless of the entry URL.
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only screen check, no state change.
		$page = isset( $_GET['page'] ) ? sanitize_key( wp_unslash( $_GET['page'] ) ) : '';

		if ( AdminMenu::SLUG === $page ) {
			$asset_file = CSBCH_DIR_PATH . 'build/admin-dashboard.asset.php';
			if ( ! file_exists( $asset_file ) ) {
				return;
			}
			$assets = include $asset_file;
			$deps   = is_array( $assets ) && isset( $assets['dependencies'] ) ? $assets['dependencies'] : [];
			$ver    = is_array( $assets ) && ! empty( $assets['version'] ) ? $assets['version'] : CSBCH_PLUGIN_VERSION;

			wp_enqueue_script( 'csbch-admin-script', CSBCH_DIR_URL . 'build/admin-dashboard.js', array_merge( $deps, [ 'wp-util' ] ), $ver, true );
			wp_set_script_translations( 'csbch-admin-script', 'code-snippets-block' );

			wp_enqueue_style( 'csbch-admin-style', CSBCH_DIR_URL . 'build/admin-dashboard.css', [], $ver );
		}
	}
}
