<?php

namespace CSB;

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
		wp_register_style( 'codeMirror', CSBCH_ASSETS_DIR . 'css/codeMirror.min.css', [], CSBCH_PLUGIN_VERSION );

		wp_register_script( 'highlight', CSBCH_ASSETS_DIR . 'js/highlight.min.js', [], CSBCH_HLJS_VERSION, true );
		wp_register_script( 'highlightgo', CSBCH_ASSETS_DIR . 'js/highlightgo.js', [ 'highlight' ], CSBCH_HLJS_VERSION, true );
		wp_register_script( 'highlightlinenumber', CSBCH_ASSETS_DIR . 'js/highlightlinenumber.js', [ 'highlight' ], CSBCH_PLUGIN_VERSION, true );
		wp_register_script( 'codeMirror', CSBCH_ASSETS_DIR . 'js/csb-codemirror.min.js', [], CSBCH_PLUGIN_VERSION, true );
	}

	function adminEnqueueScripts( $screen ) {
		global $typenow;

		if ( 'bch_block' === $typenow ) {
			wp_enqueue_script( 'shortcode-js', CSBCH_DIR_URL . 'build/shortcode.js', [], CSBCH_PLUGIN_VERSION, true );
			wp_enqueue_style( 'shortcode-css', CSBCH_DIR_URL . 'build/shortcode.css', [], CSBCH_PLUGIN_VERSION );
		}

		// Demo & Help dashboard React app. The submenu lives under the `bch_block` CPT, so it can be
		// reached as either edit.php?post_type=bch_block&page=bch_Dashboard or admin.php?page=bch_Dashboard.
		// Gate on the unique page slug so the assets load regardless of the entry URL.
		// Use sanitize_text_field (not sanitize_key) to preserve the slug's uppercase `D`.
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only screen check, no state change.
		$page = isset( $_GET['page'] ) ? sanitize_text_field( wp_unslash( $_GET['page'] ) ) : '';

		if ( 'bch_Dashboard' === $page ) {
			$asset_file = CSBCH_DIR_PATH . 'build/admin-dashboard.asset.php';
			if ( ! file_exists( $asset_file ) ) {
				return;
			}
			$assets = include $asset_file;
			$deps   = is_array( $assets ) && isset( $assets['dependencies'] ) ? $assets['dependencies'] : [];

			wp_enqueue_script( 'bch-admin-script', CSBCH_DIR_URL . 'build/admin-dashboard.js', array_merge( $deps, [ 'wp-util' ] ), CSBCH_PLUGIN_VERSION, true );

			wp_enqueue_style( 'bch-admin-style', CSBCH_DIR_URL . 'build/admin-dashboard.css', [], CSBCH_PLUGIN_VERSION );
		}
	}
}
