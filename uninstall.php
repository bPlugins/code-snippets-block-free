<?php
/**
 * Runs when the plugin is deleted from the Plugins screen.
 *
 * Always removes what the old versions left that nothing uses any more: the
 * options of the removed Freemius Lite SDK, the daily event of the removed
 * analytics and the "sale banner dismissed" user meta. Code snippets (the
 * bch_block post type), the settings and the analytics data stored up to
 * version 1.1.8 are deleted only when an
 * administrator turned on "Delete plugin data on uninstall" on the dashboard's
 * Settings page (off by default), so by default reinstalling the plugin brings
 * every snippet back. On multisite each site follows its own setting.
 *
 * @package CodeSnippetsBlock
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

/*
 * Code Snippets Block Pro uses the same post type, analytics table, options
 * and user meta. So while another copy of the plugin is installed (Pro, whatever
 * its folder is called) none of them is touched. Pro has the same text domain.
 */
if ( ! function_exists( 'get_plugins' ) ) {
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
}

$csbch_pro_installed = false;
foreach ( get_plugins() as $csbch_plugin_file => $csbch_plugin_data ) {
	if ( WP_UNINSTALL_PLUGIN === $csbch_plugin_file ) {
		continue;
	}
	if ( 0 === strpos( $csbch_plugin_file, 'code-snippets-block-pro/' ) || 'code-snippets-block' === $csbch_plugin_data['TextDomain'] ) {
		$csbch_pro_installed = true;
		break;
	}
}

if ( $csbch_pro_installed ) {
	return;
}

/**
 * Clean up the current site. A closure, so no global function is declared and
 * a second load of this file in one request cannot clash with the first.
 *
 * @return void
 */
$csbch_uninstall_site = function () {
	global $wpdb;

	// Left behind by the removed Freemius Lite SDK (versions up to 1.1.8).
	foreach ( [ 'code-snippets-block-opt_in', 'code-snippets-block-info-check', 'code-snippets-block-marketing-allowed', 'code-snippets-block-redirect' ] as $csbch_option ) {
		delete_option( $csbch_option );
	}

	/*
	 * The SDK kept one option for all bPlugins plugins, with an entry per plugin. Only this plugin's
	 * entries go, so the choices of the others stay. The option itself goes when no plugin is left in it.
	 */
	$csbch_accounts = get_option( 'fs_lite_accounts' );
	if ( is_array( $csbch_accounts ) ) {
		$csbch_changed = false;
		$csbch_in_use  = false;
		foreach ( $csbch_accounts as $csbch_key => $csbch_entries ) {
			// "users" is keyed by user ID and shared by the plugins.
			if ( 'users' === $csbch_key || ! is_array( $csbch_entries ) ) {
				continue;
			}
			if ( array_key_exists( 'code-snippets-block', $csbch_entries ) ) {
				unset( $csbch_accounts[ $csbch_key ]['code-snippets-block'] );
				$csbch_changed = true;
			}
			$csbch_in_use = $csbch_in_use || ! empty( $csbch_accounts[ $csbch_key ] );
		}
		if ( $csbch_changed && $csbch_in_use ) {
			update_option( 'fs_lite_accounts', $csbch_accounts );
		} elseif ( $csbch_changed ) {
			delete_option( 'fs_lite_accounts' );
		}
	}

	// The daily event of the removed analytics. An active plugin clears it itself (includes/plugin.php).
	wp_clear_scheduled_hook( 'csb_insights_prune' );

	if ( '1' !== (string) get_option( 'csbch_delete_data', '0' ) ) {
		return;
	}

	// Every status, trash and auto-drafts included.
	$csbch_posts = get_posts(
		[
			'post_type'   => 'bch_block',
			'post_status' => array_keys( get_post_stati() ),
			'numberposts' => -1,
			'fields'      => 'ids',
		]
	);
	foreach ( $csbch_posts as $csbch_post_id ) {
		// Revisions and post meta go with the post.
		wp_delete_post( $csbch_post_id, true );
	}

	// Settings.
	delete_option( 'csbch_google_fonts' );
	delete_option( 'csbch_legacy_classes' );
	delete_option( 'csbDisabledBlocks' );

	// Code Analytics data stored by versions up to 1.1.8.
	delete_option( 'csb_insights' );
	delete_option( 'csb_insights_db' );
	delete_transient( 'csb_insights_usage' );
	// phpcs:ignore WordPress.DB.DirectDatabaseQuery.SchemaChange, WordPress.DB.DirectDatabaseQuery.NoCaching, WordPress.DB.DirectDatabaseQuery.DirectQuery -- Removing the plugin's own table on uninstall.
	$wpdb->query( $wpdb->prepare( 'DROP TABLE IF EXISTS %i', $wpdb->prefix . 'csb_insights' ) );

	delete_option( 'csbch_delete_data' );
};

if ( is_multisite() ) {
	foreach ( get_sites( [ 'fields' => 'ids', 'number' => 0 ] ) as $csbch_site_id ) {
		switch_to_blog( $csbch_site_id );
		$csbch_uninstall_site();
		restore_current_blog();
	}
} else {
	$csbch_uninstall_site();
}

// User meta is shared by every site of a network: the sale banner (1.1.7 and 1.1.8) is gone.
delete_metadata( 'user', 0, 'csb_promo_banner_dismissed_permanent', '', true );
