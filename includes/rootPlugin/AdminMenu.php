<?php
namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class AdminMenu {
	/** Page slug of Code Snippets → Demo & Help. */
	const SLUG = 'csbch_dashboard';

	/** The slug up to 1.1.8; old bookmarks and links are sent to the new one. */
	const OLD_SLUG = 'bch_Dashboard';

	function __construct() {
		add_action( 'admin_menu', [ $this, 'adminMenu' ] );
		// WordPress 7.2+ stops an unknown page in wp_admin_page_not_found, older versions in
		// admin_page_access_denied; admin_init is the fallback. Whichever runs first redirects.
		add_action( 'wp_admin_page_not_found', [ $this, 'redirect_old_slug' ] );
		add_action( 'admin_page_access_denied', [ $this, 'redirect_old_slug' ] );
		add_action( 'admin_init', [ $this, 'redirect_old_slug' ] );
	}

	public function adminMenu() {
		add_submenu_page(
			'edit.php?post_type=bch_block',
			__( 'Demo & Help', 'code-snippets-block' ),
			__( 'Demo & Help', 'code-snippets-block' ),
			'manage_options',
			self::SLUG,
			[ $this, 'renderDashboardPage' ]
		);
	}

	/**
	 * A bookmark to the old page (…&page=bch_Dashboard#/settings) would now end on a
	 * WordPress error ("The requested page does not exist." or "Sorry, you are not
	 * allowed to access this page."). Send the user to the same page under the new
	 * slug instead. The browser keeps the #/settings part, so the same tab opens.
	 *
	 * @return void
	 */
	public function redirect_old_slug() {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only redirect, no state change.
		$page = isset( $_GET['page'] ) ? sanitize_text_field( wp_unslash( $_GET['page'] ) ) : '';

		if ( self::OLD_SLUG !== $page || ! current_user_can( 'manage_options' ) ) {
			return;
		}

		wp_safe_redirect( admin_url( 'edit.php?post_type=bch_block&page=' . self::SLUG ) );
		exit;
	}

	public function renderDashboardPage() {
		?>
		<div id='bchDashboard' data-info='<?php echo esc_attr( wp_json_encode( [
			'version'  => CSBCH_PLUGIN_VERSION,
			'adminUrl' => admin_url(),
			'assetUrl' => CSBCH_DIR_URL . 'assets/',
			'settings' => Settings::dashboard_data(),
		] ) ); ?>'></div>
		<?php
	}
}
