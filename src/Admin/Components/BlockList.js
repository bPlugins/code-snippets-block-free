import { useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { Link } from 'react-router-dom';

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
 * First the block of this plugin. Then, as a separate section, the blocks of
 * the separate Code Snippets Block Pro plugin for information: a name, an icon
 * and a demo link, with no switch, lock or badge, and one link to Pricing.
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
	const ownBlocks = found.filter( ( b ) => ! b.pro );
	const proBlocks = found.filter( ( b ) => b.pro );

	return (
		<>
			<div className="bPlDashboardBlocks">
				<div className="blocksTop">
					<h2>{ __( 'All Blocks', 'code-snippets-block' ) }</h2>

					<div className="blocksSearch">
						{ searchIcon }

						<input
							type="text"
							placeholder={ __(
								'Search…',
								'code-snippets-block'
							) }
							aria-label={ __(
								'Search blocks',
								'code-snippets-block'
							) }
							value={ searchTerm }
							onChange={ ( e ) =>
								setSearchTerm( e.target.value )
							}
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

				{ ownBlocks.length > 0 && (
					<div className="blocksContent">
						<div className="dashboardBlocks">
							{ ownBlocks.map( ( block ) => (
								<BlockItem key={ block.name } block={ block } />
							) ) }
						</div>
					</div>
				) }
			</div>

			{ proBlocks.length > 0 && (
				<section
					className="bPlDashboardBlocks csbchProBlocks"
					aria-labelledby="csbchProBlocksTitle"
				>
					<div className="csbchProBlocksHead">
						<h2 id="csbchProBlocksTitle">
							{ __(
								'Blocks in Code Snippets Block Pro',
								'code-snippets-block'
							) }
						</h2>

						<p>
							{ __(
								'Code Snippets Block Pro is a separate plugin. These blocks come with it and are not part of this plugin.',
								'code-snippets-block'
							) }
						</p>
					</div>

					<div className="dashboardBlocks">
						{ proBlocks.map( ( block ) => (
							<BlockItem key={ block.name } block={ block } />
						) ) }
					</div>

					<p className="csbchProBlocksFoot">
						<Link to="/pricing">
							{ __( 'See Pricing', 'code-snippets-block' ) }
						</Link>
					</p>
				</section>
			) }
		</>
	);
};
