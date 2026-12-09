import { registerBlockType } from '@wordpress/blocks';
import { setGoogleFonts } from '../../../../bpl-tools/utils/googleFonts';

import metadata from './block.json';
import Edit from './Edit';
import './editor.scss';
import { blockIcon } from './utils/icons';

// Google Fonts load only while "Load Google Fonts" is on (Code Snippets > Demo & Help >
// Settings). The value is printed by includes/rootPlugin/Settings.php.
const { enabled = false, settingsUrl = '' } = window.csbchGoogleFonts || {};
setGoogleFonts( { enabled: true === enabled, settingsUrl } );

registerBlockType( metadata, {
	icon: blockIcon,

	// Build in Functions
	edit: Edit,

	save: () => null,
} );
