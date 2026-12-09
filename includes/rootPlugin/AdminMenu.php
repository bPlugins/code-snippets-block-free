<?php
namespace CSBCH;

if ( ! defined( 'ABSPATH' ) ) exit;

class AdminMenu {
	function __construct() {
		add_action( 'admin_menu', [ $this, 'adminMenu' ] );
	}

	public function adminMenu() {
		add_submenu_page(
			'edit.php?post_type=bch_block',
			__( 'Demo & Help', 'code-snippets-block' ),
			__( 'Demo & Help', 'code-snippets-block' ),
			'manage_options',
			'bch_Dashboard',
			[ $this, 'renderDashboardPage' ]
		);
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
