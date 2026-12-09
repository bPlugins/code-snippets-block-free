<?php

if ( ! defined( 'ABSPATH' ) ) exit;

if ( ! class_exists( 'CSBPlugin' ) ) {
	class CSBPlugin {
		function __construct() {
			$this->loaded_classes();
		}

		function loaded_classes() {
			require_once CSBCH_DIR_PATH . 'includes/rootPlugin/Init.php';
			require_once CSBCH_DIR_PATH . 'includes/rootPlugin/Enqueue.php';
			require_once CSBCH_DIR_PATH . 'includes/rootPlugin/AdminMenu.php';
			require_once CSBCH_DIR_PATH . 'includes/rootPlugin/ShortCode.php';
			require_once CSBCH_DIR_PATH . 'includes/rootPlugin/CustomColumn.php';
			require_once CSBCH_DIR_PATH . 'includes/rootPlugin/BlockCategory.php';
			require_once CSBCH_DIR_PATH . 'includes/rootPlugin/Duplicate.php';
			require_once CSBCH_DIR_PATH . 'includes/rootPlugin/Settings.php';

			new CSBCH\Init();
			new CSBCH\Enqueue();
			new CSBCH\AdminMenu();
			new CSBCH\Shortcode();
			new CSBCH\CustomColumn();
			new CSBCH\BlockCategory();
			new CSBCH\Duplicate();
			new CSBCH\Settings();

			add_action( 'admin_init', [ $this, 'clean_legacy_cron' ] );
		}

		/**
		 * Versions up to 1.1.8 scheduled a daily analytics prune. That module is no longer part of
		 * this plugin, so remove the orphaned event once. The stored totals are left untouched.
		 */
		function clean_legacy_cron() {
			if ( wp_next_scheduled( 'csb_insights_prune' ) ) {
				wp_clear_scheduled_hook( 'csb_insights_prune' );
			}
		}
	}

	new CSBPlugin();
}
