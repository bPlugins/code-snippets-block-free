<?php
/**
 * Runs when the plugin is deleted from the Plugins screen.
 *
 * Removes only the "Load Google Fonts" setting. Code snippets and the blocks
 * in posts are content and stay.
 *
 * @package CodeSnippetsBlock
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

delete_option( 'csbch_google_fonts' );
