<?php
/**
 * The settings on Code Snippets → Demo & Help → Settings:
 * "Load Google Fonts" and "Delete plugin data on uninstall".
 *
 * Load Google Fonts:
 * The Code block can load a font chosen in its Typography settings from
 * Google Fonts. That request comes from every visitor's browser, so it is
 * made only while this setting is on.
 *
 * Off on every site, new or updated, until an administrator turns it on.
 * While it is off, the font names are still written as font-family, so a font
 * shows only if the theme or the visitor's device has it; otherwise the text
 * uses the theme's font. No saved block or setting is changed.
 *
 * Delete plugin data on uninstall: off by default, so deleting the plugin keeps
 * every snippet and setting. uninstall.php reads it.
 *
 * Old class names (no control on the page): see legacy_classes().
 *
 * @package CodeSnippetsBlock
 */

namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class Settings {

	const OPTION      = 'csbch_google_fonts';
	const AJAX_ACTION = 'csbch_save_google_fonts';
	const NONCE       = 'csbch_google_fonts';
	const BLOCK       = 'bch/code-highlight';

	const DELETE_OPTION    = 'csbch_delete_data';
	const UNINSTALL_ACTION = 'csbch_save_uninstall_option';
	const UNINSTALL_NONCE  = 'csbch_delete_data';

	const LEGACY_OPTION = 'csbch_legacy_classes';

	function __construct() {
		add_action( 'wp_ajax_' . self::AJAX_ACTION, [ $this, 'save' ] );
		add_action( 'wp_ajax_' . self::UNINSTALL_ACTION, [ $this, 'save_uninstall' ] );
		add_action( 'enqueue_block_editor_assets', [ $this, 'editor_data' ] );
		add_action( 'wp_enqueue_scripts', [ $this, 'view_data' ] );
	}

	/**
	 * Whether Google Fonts may be loaded.
	 *
	 * @return bool
	 */
	public static function google_fonts() {
		return '1' === (string) get_option( self::OPTION, '0' );
	}

	/**
	 * Whether the block also prints its class names of 1.1.10 and older (theme, code-header,
	 * bchClickToCopy, csb-output …) next to the csbch- ones.
	 *
	 * On for every site that already had the plugin, because its custom CSS may use them. Only a site
	 * that starts with 1.1.11 or newer stores "0", see on_activate(). To decide yourself:
	 * add_filter( 'csbch_legacy_classes', '__return_false' ); // or '__return_true'
	 *
	 * @return bool
	 */
	public static function legacy_classes() {
		return (bool) apply_filters( 'csbch_legacy_classes', '0' !== (string) get_option( self::LEGACY_OPTION, '1' ) );
	}

	/**
	 * Activation: a site without any Code Snippets content is new, so it gets the new class names only.
	 * An update does not run this, and a site with content is left alone: both keep the old names.
	 *
	 * @return void
	 */
	public static function on_activate() {
		if ( false === get_option( self::LEGACY_OPTION ) && ! self::has_content() ) {
			add_option( self::LEGACY_OPTION, '0' );
		}
	}

	/**
	 * Whether this site has a saved snippet, or the block in a post, template or widget.
	 *
	 * @return bool
	 */
	private static function has_content() {
		global $wpdb;

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- one read when the plugin is activated; no API searches every post type and status.
		$found = $wpdb->get_var(
			$wpdb->prepare(
				"SELECT ID FROM {$wpdb->posts} WHERE post_type = 'bch_block' OR post_content LIKE %s LIMIT 1",
				'%' . $wpdb->esc_like( '<!-- wp:' . self::BLOCK ) . '%'
			)
		);

		return $found || false !== strpos( (string) wp_json_encode( get_option( 'widget_block', [] ), JSON_UNESCAPED_SLASHES ), 'wp:' . self::BLOCK );
	}

	/**
	 * window.csbchBlock for the block's scripts (utils/classes.js).
	 *
	 * @return string
	 */
	private static function block_data() {
		return 'window.csbchBlock = ' . wp_json_encode( [ 'legacyClasses' => self::legacy_classes() ] ) . ';';
	}

	/**
	 * Where the setting is, for the note the Typography control shows while
	 * Google Fonts are off. Empty for users who cannot change it.
	 *
	 * @return string
	 */
	public static function settings_url() {
		return current_user_can( 'manage_options' )
			? admin_url( 'edit.php?post_type=bch_block&page=csbch_dashboard#/settings' )
			: '';
	}

	/**
	 * Data for the Settings page of the dashboard.
	 *
	 * @return array
	 */
	public static function dashboard_data() {
		return [
			'googleFonts'     => self::google_fonts(),
			'nonce'           => wp_create_nonce( self::NONCE ),
			'ajaxAction'      => self::AJAX_ACTION,
			'deleteData'      => '1' === (string) get_option( self::DELETE_OPTION, '0' ),
			'uninstallAction' => self::UNINSTALL_ACTION,
			'uninstallNonce'  => wp_create_nonce( self::UNINSTALL_NONCE ),
		];
	}

	/**
	 * AJAX: save the setting. Administrators only.
	 *
	 * @return void
	 */
	public function save() {
		check_ajax_referer( self::NONCE, 'nonce' );

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( [ 'message' => __( 'You are not allowed to change this setting.', 'code-snippets-block' ) ], 403 );
		}

		$enabled = isset( $_POST['enabled'] ) && '1' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );

		update_option( self::OPTION, $enabled ? '1' : '0', true );

		wp_send_json_success( [ 'enabled' => $enabled ] );
	}

	/**
	 * AJAX: turn "Delete plugin data on uninstall" on or off. Administrators
	 * only. The dashboard posts `enabled` as "true" or "false".
	 *
	 * @return void
	 */
	public function save_uninstall() {
		check_ajax_referer( self::UNINSTALL_NONCE, 'nonce' );

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( [ 'message' => __( 'You are not allowed to change this setting.', 'code-snippets-block' ) ], 403 );
		}

		$enabled = isset( $_POST['enabled'] ) && 'true' === sanitize_text_field( wp_unslash( $_POST['enabled'] ) );

		update_option( self::DELETE_OPTION, $enabled ? '1' : '0', false );

		wp_send_json_success(
			[
				'enabled' => $enabled,
				'message' => $enabled
					? __( 'Data deletion enabled. Your code snippets and settings will be deleted when the plugin is deleted.', 'code-snippets-block' )
					: __( 'Your code snippets and settings will be kept when the plugin is deleted.', 'code-snippets-block' ),
			]
		);
	}

	/**
	 * The block's editor script reads the setting from window.csbchGoogleFonts.
	 *
	 * @return void
	 */
	public function editor_data() {
		$on = self::google_fonts();

		wp_add_inline_script(
			generate_block_asset_handle( self::BLOCK, 'editorScript' ),
			'window.csbchGoogleFonts = ' . wp_json_encode( [
				'enabled'     => $on,
				'settingsUrl' => $on ? '' : self::settings_url(),
			] ) . ';' . self::block_data(),
			'before'
		);
	}

	/**
	 * The block's front-end script gets the flags only.
	 *
	 * @return void
	 */
	public function view_data() {
		wp_add_inline_script(
			generate_block_asset_handle( self::BLOCK, 'viewScript' ),
			'window.csbchGoogleFonts = ' . wp_json_encode( [ 'enabled' => self::google_fonts() ] ) . ';' . self::block_data(),
			'before'
		);
	}
}
