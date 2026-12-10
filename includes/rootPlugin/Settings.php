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
 * - New sites: off until an administrator turns it on.
 * - Sites that already have Code blocks: on, the first time this is read,
 *   because those blocks loaded their fonts from Google before this setting
 *   existed and would otherwise change their look after the update.
 *
 * Delete plugin data on uninstall: off by default, so deleting the plugin keeps
 * every snippet and setting. uninstall.php reads it.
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
		$value = get_option( self::OPTION, null );

		if ( null === $value || false === $value ) {
			$value = self::site_has_code_blocks() ? '1' : '0';
			update_option( self::OPTION, $value, true );
		}

		return '1' === (string) $value;
	}

	/**
	 * Does any post (snippets included) already contain the Code block?
	 * Runs once per site, the first time the setting is read.
	 *
	 * @return bool
	 */
	private static function site_has_code_blocks() {
		global $wpdb;

		$like = '%' . $wpdb->esc_like( '<!-- wp:' . self::BLOCK ) . '%';

		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- one-time check, the result is stored in the option.
		$found = $wpdb->get_var( $wpdb->prepare( "SELECT ID FROM {$wpdb->posts} WHERE post_content LIKE %s LIMIT 1", $like ) );

		return ! empty( $found );
	}

	/**
	 * Where the setting is, for the note the Typography control shows while
	 * Google Fonts are off. Empty for users who cannot change it.
	 *
	 * @return string
	 */
	public static function settings_url() {
		return current_user_can( 'manage_options' )
			? admin_url( 'edit.php?post_type=bch_block&page=bch_Dashboard#/settings' )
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
		check_ajax_referer( self::NONCE, 'nonce' );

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
			] ) . ';',
			'before'
		);
	}

	/**
	 * The block's front-end script gets the flag only.
	 *
	 * @return void
	 */
	public function view_data() {
		wp_add_inline_script(
			generate_block_asset_handle( self::BLOCK, 'viewScript' ),
			'window.csbchGoogleFonts = ' . wp_json_encode( [ 'enabled' => self::google_fonts() ] ) . ';',
			'before'
		);
	}
}
