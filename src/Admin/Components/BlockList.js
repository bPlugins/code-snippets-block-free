import { useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';

// Only the stylesheet of bpl-tools' Blocks page is reused, so the list looks
// the same. Its component is not: it draws an on/off switch on every block, and
// this plugin has one block, which is always on, so there is nothing to switch.
import '../../../../bpl-tools/Admin/Blocks/style.scss';
import {
	closeIcon,
	demoIcon,
	searchIcon,
} from '../../../../bpl-tools/utils/icons';

const BlockItem = ( { block } ) => {
	const { title, icon, demo, required } = block;

	return (
		<div className="block">
			<div className="icon">{ icon }</div>

			<div className="name">
				<p className="blockTitle">{ title }</p>
			</div>

			{ demo && (
				<a
					className="actionBtn"
					href={ demo }
					target="_blank"
					rel="noopener noreferrer"
					aria-label={ sprintf(
						/* translators: %s: Block name. */
						__(
							'%s: live demo (opens in a new tab)',
							'code-snippets-block'
						),
						title
					) }
				>
					{ demoIcon }
				</a>
			) }

			{ required && (
				<p className="blockBadge blockRequiredBadge">
					{ __( 'Included', 'code-snippets-block' ) }
				</p>
			) }
		</div>
	);
};

/**
 * The Blocks page.
 *
 * Lists the block of this plugin: a name, an icon and a demo link, with no switch.
 *
 * @param {Object}   props
 * @param {Object[]} props.allBlocks utils/blocks.js.
 */
export const BlocksPage = ( { allBlocks = [] } ) => {
	const [ searchTerm, setSearchTerm ] = useState( '' );

	const term = searchTerm.trim().toLowerCase();
	const found = allBlocks.filter( ( b ) =>
		b.title.toLowerCase().includes( term )
	);

	return (
		<div className="bPlDashboardBlocks">
			<div className="blocksTop">
				<h2>{ __( 'All Blocks', 'code-snippets-block' ) }</h2>

				<div className="blocksSearch">
					{ searchIcon }

					<input
						type="text"
						placeholder={ __( 'Search…', 'code-snippets-block' ) }
						aria-label={ __(
							'Search blocks',
							'code-snippets-block'
						) }
						value={ searchTerm }
						onChange={ ( e ) => setSearchTerm( e.target.value ) }
						className="search-input"
					/>

					{ searchTerm && (
						<span
							role="button"
							tabIndex={ 0 }
							aria-label={ __(
								'Clear search',
								'code-snippets-block'
							) }
							onClick={ () => setSearchTerm( '' ) }
							onKeyDown={ ( e ) =>
								( 'Enter' === e.key || ' ' === e.key ) &&
								setSearchTerm( '' )
							}
						>
							{ closeIcon }
						</span>
					) }
				</div>
			</div>

			{ ! found.length && (
				<h3 className="noBlocksFound">
					{ __(
						'No blocks found matching your search.',
						'code-snippets-block'
					) }
				</h3>
			) }

			{ found.length > 0 && (
				<div className="blocksContent">
					<div className="dashboardBlocks">
						{ found.map( ( block ) => (
							<BlockItem key={ block.name } block={ block } />
						) ) }
					</div>
				</div>
			) }
		</div>
	);
};
